import React from 'react';
import { Section } from './Section';
import { PERSONAL_INFO } from '../data/siteData';

export const About: React.FC = () => (
  <Section
    id="about"
    title="About"
    note="I'm a student, not an agency. Everything here is what I did myself or watched friends do."
  >
    <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)]">
      <div className="max-w-[36rem] space-y-5">
        <p>
          I came to Bremen from India and have lived here for about four years. I study Computer Science at the
          University of Bremen, contribute to an open-source software project at the university, and make videos about the parts
          of moving abroad that nobody puts in a brochure.
        </p>
        <p>
          The <span className="marker">APS certificate, the blocked account, the visa appointment</span> and the
          search for a room all have the same problem: the information exists, but it is scattered and often written
          for someone else. I collect it in one place and tell you what mattered for me.
        </p>
        <p>
          If your question is bigger than a page can answer, you can book a call. If it is small, the questions
          section below probably has it.
        </p>
      </div>

      <dl className="ui text-[0.95rem] border-t border-ink">
        {[
          ['Studying', 'BSc Computer Science, University of Bremen'],
          ['Based in', PERSONAL_INFO.location],
          ['Languages', 'English, Hindi, German up to C1'],
          ['Channel', 'YouTube, 1.6K+ subscribers'],
        ].map(([k, v]) => (
          <div key={k} className="grid grid-cols-[6rem_1fr] gap-3 py-3 border-b border-rule">
            <dt className="text-muted">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
);
