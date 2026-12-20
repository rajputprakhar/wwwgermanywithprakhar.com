import React from 'react';
import { PERSONAL_INFO } from '../data/siteData';

export const Hero: React.FC = () => (
  <section id="top" className="mx-auto max-w-[1180px] px-5 sm:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 items-start">
      <div className="lg:col-span-8">
        <h1 className="display text-[clamp(2.7rem,6.4vw,5.4rem)]">
          The paperwork, the money, the first winter. What I wish someone had told me before Bremen.
        </h1>

        <p className="mt-9 max-w-[34rem] text-[1.2rem] text-ink-soft">
          I&rsquo;m Prakhar, a Computer Science student at the University of Bremen. This is the guide I would give a
          friend who asks how to get into Germany, and how to live there once they have.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 ui">
          <a
            href={PERSONAL_INFO.socials.topmate}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-ink text-paper px-6 py-3 font-medium hover:bg-pen"
          >
            Book a call from €10
          </a>
          <a href="#tools" className="font-medium underline underline-offset-4 decoration-1 hover:text-pen">
            Try the cost calculator
          </a>
        </div>

      </div>

      <figure className="lg:col-span-4">
        <img
          src="/prakhar-travel.jpg"
          alt="Prakhar Rajput sitting on a bench above a harbour town in Spain"
          width={1080}
          height={1440}
          className="w-full aspect-[3/4] object-cover border border-ink"
          fetchPriority="high"
        />
        <figcaption className="ui text-[0.85rem] text-muted mt-3 leading-snug">
          On a student budget in Spain. The trip is a video on the channel.
        </figcaption>
      </figure>
    </div>
  </section>
);
