import { motion } from 'motion/react';
import { TECH_STACK } from '../data/ecoData';

export function TechMethodologySection() {
  return (
    <section
      id="tecnologia"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-18 lg:py-26"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-semibold text-[var(--accent-highlight)]">
              Arquitetura de Software &amp; Engenharia
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Tecnologia e Metodologia
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-5"
          >
            Stack modular orientada à privacidade local, consultas geoespaciais de baixa latência e
            desenvolvimento iterativo guiado por Scrum.
          </motion.p>
        </div>

        {/* Asymmetric Editorial Bento Specification Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {TECH_STACK.map((item, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-4';

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 ${spanClass}`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-xs font-semibold text-[var(--accent-highlight)]">
                      {item.layer}
                    </p>
                    <span className="font-mono text-xs font-semibold text-[var(--accent-warm)] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--border-subtle)] pt-3">
                  <p className="font-mono text-xs text-[var(--text-muted)]">{item.specs}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
