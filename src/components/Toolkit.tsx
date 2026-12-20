import React from 'react';
import { Section } from './Section';
import { TOOLKIT_RESOURCES } from '../data/siteData';

export const Toolkit: React.FC = () => (
  <Section
    id="toolkit"
    title="Toolkit"
    note="I'm insured with TK myself. Links marked as referral pay me a small bonus at no cost to you."
  >
    <ul>
      {TOOLKIT_RESOURCES.map((r) => {
        const hasLink = r.affiliateUrl && r.affiliateUrl !== '#';
        const isReferral = Boolean(r.discountCode) || r.affiliateUrl.includes('?f=');
        return (
          <li key={r.id} className="grid gap-3 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] md:gap-10 py-7 border-t border-ink first:border-t-0 first:pt-0">
            <div>
              <p className="ui text-[0.88rem] text-muted">{r.category}</p>
              <h3 className="ui font-semibold text-[1.05rem] mt-1">{r.name}</h3>
            </div>
            <div className="max-w-[38rem]">
              <p>{r.description}</p>
              <p className="mt-2 text-ink-soft">{r.benefit}</p>
              {r.discountCode && (
                <p className="mt-3 ui text-[0.95rem]">
                  Code <span className="marker font-semibold">{r.discountCode}</span>
                </p>
              )}
              <p className="mt-3 ui text-[0.93rem] flex flex-wrap gap-x-5 gap-y-1">
                {hasLink ? (
                  <a
                    href={r.affiliateUrl}
                    target="_blank"
                    rel={isReferral ? 'noopener noreferrer sponsored' : 'noopener noreferrer'}
                    className="font-medium underline underline-offset-4 decoration-1 hover:text-pen"
                  >
                    Open {r.name}
                    {isReferral ? ' (referral link)' : ''}
                  </a>
                ) : (
                  <span className="text-muted">{r.badge}</span>
                )}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  </Section>
);
