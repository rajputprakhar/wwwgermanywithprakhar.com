import React, { useEffect, useState } from 'react';
import { Section } from './Section';
import { BLOG_POSTS } from '../data/siteData';

export const Guides: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  // Deep links from the sitemap: /?post=bremen-5-things
  useEffect(() => {
    try {
      const id = new URLSearchParams(window.location.search).get('post') || new URLSearchParams(window.location.search).get('article');
      if (id && BLOG_POSTS.some((p) => p.id === id)) {
        setOpenId(id);
        setTimeout(() => document.getElementById(`guide-${id}`)?.scrollIntoView(), 150);
      }
    } catch {
      /* no window */
    }
  }, []);

  return (
    <Section
      id="guides"
      title="Guides"
      note="Written in Bremen, so the details lean towards Bremen. The rules for visas and the blocked account are the same everywhere."
    >
      <ul>
        {BLOG_POSTS.map((post) => {
          const open = openId === post.id;
          return (
            <li key={post.id} id={`guide-${post.id}`} className="border-t border-ink first:border-t-0 py-8 first:pt-0">
              <p className="ui text-[0.88rem] text-muted">
                {post.category}, {post.readTime}, {post.date}
              </p>
              <h3 className="display text-[clamp(1.8rem,3.6vw,2.6rem)] mt-2 max-w-[34rem]">{post.title}</h3>
              <p className="mt-3 max-w-[36rem] text-ink-soft">{post.excerpt}</p>

              <button
                type="button"
                className="mt-4 ui font-medium underline underline-offset-4 decoration-1 hover:text-pen"
                aria-expanded={open}
                aria-controls={`guide-body-${post.id}`}
                onClick={() => setOpenId(open ? null : post.id)}
              >
                {open ? 'Close this guide' : 'Read this guide'}
              </button>

              {open && (
                <div id={`guide-body-${post.id}`} className="prose-guide mt-8 max-w-[38rem] border-l-2 border-pen pl-6">
                  {post.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
};
