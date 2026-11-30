import { motion } from 'motion/react';
import { TECH_STACK } from '../data/ecoData';

export function TechMethodologySection() {
  return (
    <section
      id="tecnologia"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold text-[var(--accent-highlight)]">
            Arquitetura de Software &amp; Engenharia
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Tecnologia e Metodologia
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Construído com arquitetura modular orientada à privacidade, consultas espaciais de baixa
            latência e desenvolvimento iterativo guiado pela metodologia ágil Scrum.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {TECH_STACK.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 ${
                idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
            >
              <div>
                <p className="text-xs font-semibold text-[var(--accent-highlight)]">
                  {item.layer}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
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
          ))}
        </div>
      </div>
    </section>
  );
}
