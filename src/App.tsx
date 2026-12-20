/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Masthead } from './components/Masthead';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Guides } from './components/Guides';
import { Tools } from './components/Tools';
import { Calls } from './components/Calls';
import { Videos } from './components/Videos';
import { Toolkit } from './components/Toolkit';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';

// Old sitemap links use ?section=... and ?tool=...; keep them working.
const SECTION_ALIASES: Record<string, string> = {
  consulting: 'calls',
  stories: 'videos',
  faq: 'faq',
  toolkit: 'toolkit',
};

export default function App() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const section = params.get('section');
      const tool = params.get('tool');
      const target = tool ? 'tools' : section ? SECTION_ALIASES[section] ?? section : null;
      if (target) {
        setTimeout(() => document.getElementById(target)?.scrollIntoView(), 150);
      }
    } catch {
      /* no window */
    }
  }, []);

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:text-paper focus:px-3 focus:py-2 ui"
      >
        Skip to content
      </a>
      <Masthead />
      <main>
        <Hero />
        <About />
        <Guides />
        <Tools />
        <Calls />
        <Videos />
        <Toolkit />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
