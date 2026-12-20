import React from 'react';
import { Section } from './Section';
import { CORE_JOURNEY_FAQS, type FaqCategory } from '../data/faqData';

const ORDER: FaqCategory[] = [
  'Admissions & Visas',
  'The Journey & Background',
  'Tech & University of Bremen',
  'Travel & Europe Life',
];

export const Faq: React.FC = () => (
  <Section id="faq" title="Questions" note="Short answers. For your own situation, a call is faster than a page.">
    <div className="space-y-14">
      {ORDER.map((cat) => {
        const items = CORE_JOURNEY_FAQS.filter((f) => f.category === cat);
        if (items.length === 0) return null;
        return (
          <div key={cat}>
            <h3 className="display text-[1.9rem]">{cat}</h3>
            <div className="mt-4 border-t border-ink">
              {items.map((f) => (
                <details key={f.id} className="group border-b border-rule">
                  <summary className="cursor-pointer py-4 pr-8 relative text-[1.08rem] leading-snug hover:text-pen focus-visible:outline-pen">
                    {f.question}
                    <span
                      aria-hidden="true"
                      className="ui absolute right-0 top-4 text-[1.2rem] leading-none group-open:rotate-45 transition-transform"
                    >
                      +
                    </span>
                  </summary>
                  <div className="pb-6 max-w-[38rem]">
                    <p className="whitespace-pre-line text-ink-soft">{f.answer}</p>
                    {f.keyTakeaway && (
                      <p className="mt-3">
                        <span className="marker">{f.keyTakeaway}</span>
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  </Section>
);
