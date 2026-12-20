import React from 'react';
import { PERSONAL_INFO } from '../data/siteData';

const LINKS: Array<[string, string]> = [
  ['YouTube', PERSONAL_INFO.socials.youtube],
  ['Instagram, student guides', PERSONAL_INFO.socials.brandInstagram],
  ['Instagram, personal', PERSONAL_INFO.socials.personalInstagram],
  ['LinkedIn', PERSONAL_INFO.socials.linkedin],
  ['Telegram community', PERSONAL_INFO.socials.telegram],
  ['Topmate', PERSONAL_INFO.socials.topmate],
];

export const Footer: React.FC = () => (
  <footer className="border-t border-ink">
    <div className="mx-auto max-w-[1180px] px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
      <div className="max-w-[30rem]">
        <p className="ui font-semibold">germanywithprakhar</p>
        <p className="mt-3 text-ink-soft">
          A student guide to Germany by Prakhar Rajput, Computer Science at the University of Bremen.
        </p>
        <p className="mt-5 ui text-[0.85rem] text-muted leading-snug">
          This is advice from experience, not legal or immigration advice. Visa, blocked account and admission rules
          change, so check them with the official source before you act. Some links are referral links.
        </p>
        <p className="mt-5 ui text-[0.85rem] text-muted">&copy; {new Date().getFullYear()} Prakhar Rajput</p>
      </div>

      <nav aria-label="Find me elsewhere">
        <ul className="ui text-[0.95rem] space-y-2">
          {LINKS.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-1 hover:text-pen">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </footer>
);
