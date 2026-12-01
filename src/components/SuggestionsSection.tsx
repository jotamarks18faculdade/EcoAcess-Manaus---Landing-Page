import { CheckCircle2, ClipboardCheck, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { FUTURE_RECOMMENDATIONS, PARTICIPANT_SUGGESTIONS } from '../data/ecoData';

type SuggestionFilter = 'all' | 'implemented' | 'future';

interface ObjectiveQuestion {
  id: string;
  number: string;
  prompt: string;
  options: string[];
}

const OBJECTIVE_QUESTIONS: ObjectiveQuestion[] = [
  {
    id: 'q1',
    number: '01',
    prompt: 'Como você avalia a facilidade de uso do aplicativo?',
    options: ['Excelente', 'Boa', 'Regular', 'Ruim', 'Muito ruim'],
  },
  {
    id: 'q2',
    number: '02',
    prompt: 'As informações apresentadas no aplicativo são claras e compreensíveis?',
    options: ['Sempre', 'Na maioria das vezes', 'Às vezes', 'Raramente', 'Nunca'],
  },
  {
    id: 'q3',
    number: '03',
    prompt: 'Você encontrou facilmente as funcionalidades que precisava utilizar?',
    options: ['Sempre', 'Na maioria das vezes', 'Às vezes', 'Raramente', 'Nunca'],
  },
  {
    id: 'q4',
    number: '04',
    prompt: 'Como você avalia a organização das informações dentro do aplicativo?',
    options: ['Excelente', 'Boa', 'Regular', 'Ruim', 'Muito ruim'],
  },
  {
    id: 'q5',
    number: '05',
    prompt: 'O aplicativo atende às suas necessidades e expectativas?',
    options: ['Totalmente', 'Parcialmente', 'Pouco', 'Não atende'],
  },
  {
    id: 'q6',
    number: '06',
    prompt:
      'Você percebe melhorias significativas no aplicativo em comparação às versões anteriores?',
    options: [
      'Sim, muitas melhorias',
      'Sim, algumas melhorias',
      'Poucas melhorias',
      'Nenhuma melhoria percebida',
      'Não utilizei versões anteriores',
    ],
  },
  {
    id: 'q7',
    number: '07',
    prompt: 'Como você avalia a velocidade e o desempenho do aplicativo?',
    options: ['Excelente', 'Bom', 'Regular', 'Ruim', 'Muito ruim'],
  },
  {
    id: 'q8',
    number: '08',
    prompt: 'As funcionalidades disponíveis contribuem para uma experiência positiva de uso?',
    options: ['Totalmente', 'Parcialmente', 'Pouco', 'Não contribuem'],
  },
];

interface EvaluationSubmission {
  id: number;
  answers: Record<string, string>;
  nps: number;
  essay: string;
  createdAt: string;
}

const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwvVlz_dLfB0xm2J8hxSGKb72XmSIxm8IFDsXZI9QuOgdNvv_lrO5dcwRu_-dep2Fog/exec';
const APPS_SCRIPT_URL_PATTERN =
  /^https:\/\/script\.google\.com\/macros\/(?:u\/\d+\/)?s\/[a-zA-Z0-9_-]+\/exec$/;

const RAW_APPS_SCRIPT_URL = (import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL ?? '').trim();
const APPS_SCRIPT_ENDPOINT = APPS_SCRIPT_URL_PATTERN.test(RAW_APPS_SCRIPT_URL)
  ? RAW_APPS_SCRIPT_URL
  : DEFAULT_APPS_SCRIPT_URL;

export function SuggestionsSection() {
  const [filter, setFilter] = useState<SuggestionFilter>('all');

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [nps, setNps] = useState<number | null>(null);
  const [essay, setEssay] = useState('');
  const [formError, setFormError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissions, setSubmissions] = useState<EvaluationSubmission[]>([]);

  const filteredSuggestions = PARTICIPANT_SUGGESTIONS.filter((item) => {
    if (filter === 'implemented') return item.status === 'Implementado no protótipo';
    if (filter === 'future') return item.status === 'Expansão futura';
    return true;
  });

  const maxMentions = 32;

  const answeredCount =
    OBJECTIVE_QUESTIONS.filter((q) => Boolean(answers[q.id])).length +
    (nps !== null ? 1 : 0) +
    (essay.trim().length >= 15 ? 1 : 0);

  const handleSelectOption = (questionId: string, option: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
    if (formError) setFormError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const missingQuestion = OBJECTIVE_QUESTIONS.find((q) => !answers[q.id]);
    if (missingQuestion) {
      setFormError(`Por favor, responda à questão ${Number(missingQuestion.number)} antes de enviar.`);
      return;
    }

    if (nps === null) {
      setFormError('Por favor, selecione uma nota de 0 a 10 na questão 9.');
      return;
    }

    const cleanEssay = essay.trim();
    if (cleanEssay.length < 15) {
      setFormError(
        'Na questão 10, descreva sua sugestão de melhoria com pelo menos 15 caracteres e exemplos de uso.'
      );
      return;
    }

    setFormError('');

    if (APPS_SCRIPT_ENDPOINT) {
      setSubmitting(true);
      try {
        const res = await fetch(APPS_SCRIPT_ENDPOINT, {
          method: 'POST',
          redirect: 'follow',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify({
            timestamp: new Date().toLocaleString('pt-BR'),
            q1: answers.q1,
            q2: answers.q2,
            q3: answers.q3,
            q4: answers.q4,
            q5: answers.q5,
            q6: answers.q6,
            q7: answers.q7,
            q8: answers.q8,
            nps,
            essay: cleanEssay,
          }),
        });

        if (!res.ok) {
          throw new Error('Falha ao gravar avaliação.');
        }
      } catch {
        setFormError(
          'Não foi possível enviar sua avaliação agora. Verifique sua conexão e tente novamente.'
        );
        setSubmitting(false);
        return;
      } finally {
        setSubmitting(false);
      }
    }

    const nowLabel = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setSubmissions((prev) => [
      {
        id: Date.now(),
        answers: { ...answers },
        nps,
        essay: cleanEssay,
        createdAt: nowLabel,
      },
      ...prev,
    ]);

    setAnswers({});
    setNps(null);
    setEssay('');
    setStatusMessage(
      'Avaliação completa enviada com sucesso. Obrigado por contribuir com o EcoAcess Manaus.'
    );
    setTimeout(() => setStatusMessage(''), 6000);
  };

  return (
    <section
      id="sugestoes"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-18 lg:py-26"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold text-[var(--accent-highlight)]">
            Escuta Social &amp; Evolução do Projeto
          </p>
          <h2
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Sugestões dos Participantes e Evolução do Projeto
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Na questão aberta do formulário aplicado em Manaus (n = 87), os moradores apontaram
            recursos essenciais que orientaram o protótipo atual e as próximas etapas de expansão do
            EcoAcess Manaus.
          </p>
        </motion.div>

        {/* Part 1: Open Question Suggestions (Tabela 4) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Recursos Mais Solicitados na Pesquisa Aberta
              </h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Categorização temática das respostas abertas (uma resposta pode conter mais de uma
                menção)
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrar sugestões dos participantes"
              className="inline-flex flex-wrap gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
            >
              {[
                { id: 'all' as const, label: 'Todas (7)' },
                { id: 'implemented' as const, label: 'No protótipo (5)' },
                { id: 'future' as const, label: 'Expansão futura (2)' },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    aria-pressed={active}
                    className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredSuggestions.map((item) => (
              <article
                key={item.category}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {item.category}
                    </h4>
                    <span className="font-mono text-sm font-semibold text-[var(--accent-highlight)] tabular-nums whitespace-nowrap shrink-0">
                      {item.mentions} menções
                    </span>
                  </div>

                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface-alt)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-primary)] transition-[width] duration-300"
                      style={{ width: `${Math.round((item.mentions / maxMentions) * 100)}%` }}
                    />
                  </div>

                  <p className="mt-3 text-sm italic leading-relaxed text-[var(--text-secondary)]">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
                  <span>{item.status}</span>
                  <span className="font-mono tabular-nums">{item.percent} dos respondentes</span>
                </div>
              </article>
            ))}
          </div>
        </motion.div>

        {/* Part 2: 7 Future Recommendations from Section 5 */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14"
        >
          <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                Recomendações e Próximas Etapas
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Diretrizes registradas nas considerações finais do artigo técnico para ampliar o
                alcance social e tecnológico da plataforma.
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              07 diretrizes evolutivas
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] md:grid-cols-2 md:divide-x md:divide-y-0">
            {FUTURE_RECOMMENDATIONS.map((rec, idx) => (
              <div
                key={rec.number}
                className={`flex items-start gap-4 py-5 md:px-6 ${
                  idx % 2 === 0 ? 'md:pl-0' : 'md:pr-0'
                } ${idx >= 2 ? 'md:border-t md:border-[var(--border-subtle)]' : ''}`}
              >
                <span className="font-mono text-sm font-semibold text-[var(--accent-warm)] tabular-nums shrink-0">
                  {rec.number}.
                </span>
                <div>
                  <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {rec.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {rec.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Part 3: Complete 10-Question Usability & Information Evaluation Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <ClipboardCheck
                  className="h-5 w-5 text-[var(--accent-highlight)]"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold text-[var(--accent-highlight)]">
                  Formulário de Avaliação e Sugestões
                </p>
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                Avalie Usabilidade, Informações e Experiência no Aplicativo
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
                Responda às 9 questões objetivas e à questão dissertativa para contribuir com a
                evolução contínua do EcoAcess Manaus.
              </p>
            </div>

            <div className="shrink-0 text-left sm:text-right">
              <p className="font-mono text-xs font-semibold text-[var(--text-primary)] tabular-nums">
                Progresso: {answeredCount} / 10 respondidas
              </p>
              <div className="mt-2 h-1.5 w-44 overflow-hidden rounded-full bg-[var(--bg-surface-alt)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-primary)] transition-[width] duration-200"
                  style={{ width: `${(answeredCount / 10) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-8" noValidate>
            {/* Questions 1 to 8 in a clean 2-column grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {OBJECTIVE_QUESTIONS.map((q) => (
                <fieldset
                  key={q.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                >
                  <legend className="float-left mb-3.5 w-full font-display text-base font-semibold leading-snug text-[var(--text-primary)]">
                    <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent-warm)] tabular-nums">
                      {Number(q.number)}.
                    </span>
                    {q.prompt}
                  </legend>

                  <div className="clear-both space-y-2">
                    {q.options.map((option) => {
                      const checked = answers[q.id] === option;
                      return (
                        <label
                          key={option}
                          className={`flex min-h-[42px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2 text-sm transition-colors ${
                            checked
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={option}
                            checked={checked}
                            onChange={() => handleSelectOption(q.id, option)}
                            className="h-4 w-4 accent-[var(--accent-primary)]"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            {/* Question 9: 0 to 10 NPS Scale */}
            <fieldset className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
              <legend className="float-left mb-2 w-full font-display text-lg font-semibold text-[var(--text-primary)]">
                <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent-warm)]">
                  9.
                </span>
                Qual a probabilidade de você recomendar o aplicativo para outra pessoa?
              </legend>

              <div className="clear-both flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                <span>Escala de 0 a 10</span>
                <span>0 = Nada provável · 10 = Extremamente provável</span>
              </div>

              <div
                role="radiogroup"
                aria-label="Probabilidade de recomendação de 0 a 10"
                className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-11"
              >
                {Array.from({ length: 11 }, (_, score) => {
                  const selected = nps === score;
                  return (
                    <button
                      key={score}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => {
                        setNps(score);
                        if (formError) setFormError('');
                      }}
                      className={`flex min-h-[44px] items-center justify-center rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                        selected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                      }`}
                    >
                      {score}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Question 10: Essay Question */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="questao-10-dissertativa"
                  className="font-display text-lg font-semibold leading-snug text-[var(--text-primary)]"
                >
                  <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent-warm)]">
                    10.
                  </span>
                  Considerando sua experiência de uso, apresente sugestões de melhoria para o
                  aplicativo. Descreva quais funcionalidades, informações ou aspectos de usabilidade
                  poderiam ser aprimorados e explique como essas mudanças poderiam tornar sua
                  experiência mais eficiente e satisfatória.
                </label>
                <span className="text-xs font-medium text-[var(--text-muted)] whitespace-nowrap shrink-0">
                  Pergunta Dissertativa
                </span>
              </div>

              <p className="mt-2 text-xs text-[var(--text-muted)]">
                Observação: Justifique sua resposta com exemplos ou situações vivenciadas durante a
                utilização do aplicativo.
              </p>

              <textarea
                id="questao-10-dissertativa"
                rows={4}
                value={essay}
                onChange={(e) => {
                  setEssay(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="Escreva aqui sua análise, exemplos de uso e sugestões práticas de melhoria..."
                className="mt-4 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-700 dark:text-red-300"
              >
                {formError}
              </p>
            )}

            {statusMessage && (
              <div
                role="status"
                className="flex items-center gap-2.5 rounded-lg border border-[var(--accent-primary)] bg-[var(--accent-soft)] px-4 py-3 text-sm font-semibold text-[var(--accent-highlight)]"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
            )}

            <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center">
              <p className="text-xs text-[var(--text-muted)]">
                Todas as 10 respostas são validadas antes do envio.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? 'Enviando...' : 'Enviar Avaliação Completa'}</span>
              </button>
            </div>
          </form>

          {/* Session Submissions Summary */}
          {submissions.length > 0 && (
            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                Avaliações enviadas nesta sessão ({submissions.length})
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {submissions.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
                      <span className="font-mono font-semibold text-[var(--accent-highlight)] tabular-nums">
                        Recomendação (NPS): {item.nps}/10
                      </span>
                      <span className="text-[var(--text-muted)]">Enviado às {item.createdAt}</span>
                    </div>
                    <p className="mt-2.5 text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">Facilidade:</strong>{' '}
                      {item.answers.q1} ·{' '}
                      <strong className="text-[var(--text-primary)]">Clareza:</strong>{' '}
                      {item.answers.q2} ·{' '}
                      <strong className="text-[var(--text-primary)]">Desempenho:</strong>{' '}
                      {item.answers.q7}
                    </p>
                    <p className="mt-2 leading-relaxed text-[var(--text-primary)]">{item.essay}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
