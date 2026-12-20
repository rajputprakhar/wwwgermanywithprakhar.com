import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/siteData';

const LINKS = [
  { href: '#guides', label: 'Guides' },
  { href: '#tools', label: 'Tools' },
  { href: '#calls', label: 'Calls' },
  { href: '#videos', label: 'Videos' },
  { href: '#faq', label: 'Questions' },
];

export const Masthead: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b border-rule">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 h-14 flex items-center justify-between gap-6">
        <a href="#top" className="ui font-semibold text-[1.02rem] tracking-tight" aria-label="germanywithprakhar, back to top">
          germanywithprakhar
        </a>

        <nav className="hidden md:flex items-center gap-7 ui text-[0.92rem]" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-ink-soft hover:text-pen underline-offset-4 hover:underline">
              {l.label}
            </a>
          ))}
          <a
            href={PERSONAL_INFO.socials.topmate}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 bg-ink text-paper px-4 py-1.5 font-medium hover:bg-pen"
          >
            Book a call
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden ui text-[0.92rem] font-medium border border-ink px-3 py-1"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="md:hidden border-t border-rule bg-paper ui" aria-label="Sections">
          <ul className="mx-auto max-w-[1180px] px-5 py-3">
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-rule last:border-0">
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-[1.02rem]">
                  {l.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <a
                href={PERSONAL_INFO.socials.topmate}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-ink text-paper px-4 py-2 font-medium"
              >
                Book a call
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
