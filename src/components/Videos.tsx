import React from 'react';
import { Section } from './Section';
import { PERSONAL_INFO, YOUTUBE_FEATURED, YOUTUBE_RECENT_VIDEOS } from '../data/siteData';

export const Videos: React.FC = () => {
  const others = YOUTUBE_RECENT_VIDEOS.filter((v) => v.youtubeId !== YOUTUBE_FEATURED.embedId);

  return (
    <Section
      id="videos"
      title="Videos"
      note="If you would rather watch than read, start with the first one."
    >
      <a
        href={`https://www.youtube.com/watch?v=${YOUTUBE_FEATURED.embedId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-start"
      >
        <img
          src={YOUTUBE_FEATURED.thumbnail}
          alt=""
          loading="lazy"
          width={1280}
          height={720}
          className="w-full aspect-video object-cover border border-ink bg-paper-deep"
        />
        <div>
          <h3 className="display text-[clamp(1.8rem,3.4vw,2.5rem)] group-hover:text-pen">{YOUTUBE_FEATURED.videoTitle}</h3>
          <p className="mt-3 text-ink-soft">{YOUTUBE_FEATURED.description}</p>
          <p className="mt-4 ui font-medium underline underline-offset-4 decoration-1">Watch on YouTube</p>
        </div>
      </a>

      <ul className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 border-t border-ink pt-8">
        {others.map((v) => (
          <li key={v.id}>
            <a href={v.url} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[7.5rem_1fr] gap-4 items-start">
              <img src={v.thumbnail} alt="" loading="lazy" width={640} height={360} className="w-full aspect-video object-cover border border-rule bg-paper-deep" />
              <span>
                <span className="block ui text-[0.82rem] text-muted">{v.category}</span>
                <span className="block text-[1.02rem] leading-snug mt-0.5 group-hover:text-pen group-hover:underline underline-offset-4">{v.title}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-10 ui">
        <a
          href={PERSONAL_INFO.socials.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium underline underline-offset-4 decoration-1 hover:text-pen"
        >
          All videos on the channel
        </a>
      </p>
    </Section>
  );
};
