import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  /** Pen note shown under the title in the left column (stacks above content on mobile). */
  note?: React.ReactNode;
  inverted?: boolean;
  children: React.ReactNode;
}

/**
 * A magazine "department": a ruled section with its name and an optional
 * margin note in a narrow left column and the content on the right.
 */
export const Section: React.FC<SectionProps> = ({ id, title, note, inverted, children }) => (
  <section
    id={id}
    className={
      inverted
        ? 'on-ink bg-ink text-paper'
        : 'border-t border-rule'
    }
  >
    <div className="mx-auto max-w-[1180px] px-5 sm:px-8 py-16 lg:py-24 grid gap-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
      <header className="lg:pt-1">
        <h2 className="ui text-[0.95rem] font-semibold tracking-normal">{title}</h2>
        {note && <p className="note mt-4 max-w-[20rem] lg:max-w-none">{note}</p>}
      </header>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);
