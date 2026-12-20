import React from 'react';
import { Section } from './Section';
import { CONSULTING_SERVICES, PERSONAL_INFO } from '../data/siteData';

export const Calls: React.FC = () => (
  <Section
    id="calls"
    title="Calls"
    inverted
    note="Not sure which? The 25 minute call is enough for APS and shortlist questions."
  >
    <div id="consulting">
      <h3 className="display text-[clamp(2.2rem,5vw,3.6rem)] max-w-[30rem]">Talk it through with someone who has done it</h3>
      <p className="mt-4 max-w-[34rem] text-paper/80">
        Booking runs through Topmate, so you pick a time and pay there.
      </p>

      <ul className="mt-12 border-t border-paper/40">
        {CONSULTING_SERVICES.map((s) => (
          <li
            key={s.id}
            className="grid gap-5 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_auto] md:gap-10 py-8 border-b border-paper/40"
          >
            <div>
              <h4 className="ui font-semibold text-[1.05rem]">{s.title}</h4>
              <p className="ui text-[0.92rem] text-paper/70 mt-1">
                {s.duration}
                {s.limit ? `, ${s.limit.toLowerCase().replace('max', 'up to')}` : ''}
              </p>
            </div>

            <div>
              <p className="max-w-[34rem]">{s.description}</p>
              <ul className="mt-4 ui text-[0.93rem] text-paper/80 space-y-1.5 max-w-[34rem]">
                {s.deliverables.map((d) => (
                  <li key={d} className="pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-2 before:h-px before:bg-paper/60">
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:text-right">
              <p className="display text-[2.8rem]">{s.price}</p>
              <a
                href={PERSONAL_INFO.socials.topmate}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block ui font-medium bg-paper text-ink px-5 py-2.5 hover:bg-marker"
              >
                Book on Topmate
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);
