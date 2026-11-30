// FAQ (V21) — after TheLevel's FAQ section (title left, questions right).
// Left, staying in view from 1024px: the label, the title and how to reach the team
// ("Email us anytime at support@hifrank.ai").
// Right: the ten questions as an accordion — hairline rows, a plus that turns to a cross when open,
// the answer opening smoothly under its question. Several can be open at once.
// Accessibility: each question is a button with aria-expanded, controlling its answer region.
// Entrance (reveal.jsx): the heading and the list rise in with the scroll.
import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { TITLE, Eyebrow, SUBTITLE } from './titles';
import { ScrubText, ScrubTitle } from './reveal';

import { HOME_FAQS as FAQS } from '../lib/faqs';

const EASE = [0.23, 1, 0.32, 1];

function Item({ f, open, onToggle, reduce }) {
  const id = useId();
  return (
    <li {...(f.mark ? { 'data-agent-change': '' } : {})} className="border-0 border-b border-solid border-[#1a1714]/[0.1]">
      <h3 className="m-0">
        <button type="button" id={id + 'q'} aria-expanded={open} aria-controls={id + 'a'} onClick={onToggle}
          className="group flex w-full cursor-pointer items-center justify-between gap-6 border-0 bg-transparent py-6 text-left font-sans text-[18px] leading-snug text-ink transition-colors duration-150 ease-out hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:py-7 sm:text-[20px]">
          {f.q}
          <span aria-hidden="true" className={'grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-200 ease-out '
            + (open ? 'rotate-45 bg-[#d1f899] text-ink' : 'bg-[#f4f2ec] text-ink-2 group-hover:bg-[#ebe8df]')}>
            <Plus className="size-[18px]" strokeWidth={1.75} />
          </span>
        </button>
      </h3>
      {/* The answer is always in the page (crawlers read it); closed, it is only collapsed and hidden (height 0, visibility hidden). */}
      <motion.div id={id + 'a'} role="region" aria-labelledby={id + 'q'} className="overflow-hidden" inert={open ? undefined : ''}
        initial={false}
        animate={open ? { height: 'auto', opacity: 1, visibility: 'visible' } : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }}
        transition={{ duration: reduce ? 0.15 : 0.32, ease: EASE }}>
        <div className="max-w-[64ch] pb-7 pr-12 font-sans text-[16px] leading-[1.6] text-ink-2 sm:text-[17px]">
          {f.a.map((p, i) => <p key={i} className={'m-0 ' + (i ? 'mt-3' : '')}>{p}</p>)}
        </div>
      </motion.div>
    </li>
  );
}

// items / label / lines / id: optional, for reuse (the pricing page's questions). Defaults: the homepage's.
// center: a single centred column (title over the questions), as on the pricing page.
export default function FAQ({ items = FAQS, label = 'FAQ', lines = ['Frequently asked', 'questions'], id = 'faq-title', contact = true, center = false }) {
  const reduce = !!useReducedMotion();
  const [open, setOpen] = useState(() => new Set());
  const toggle = i => setOpen(prev => {
    const next = new Set(prev);
    next.has(i) ? next.delete(i) : next.add(i);
    return next;
  });

  if (center) return (
    <section aria-labelledby={id} className="relative px-4 pb-[clamp(96px,11vw,160px)] sm:px-[clamp(16px,4vw,48px)]">
      <div className="mx-auto max-w-[760px]">
        <ScrubTitle reduce={reduce} id={id} className={'m-0 text-center text-[clamp(28px,3.2vw,40px)] leading-[1.1] text-ink ' + TITLE} lines={lines} />
        <ScrubText reduce={reduce} lag={0.1} className="mt-8 sm:mt-10">
          <ul className="m-0 list-none border-0 border-t border-solid border-[#1a1714]/[0.1] p-0">
            {items.map((f, i) => <Item key={f.q} f={f} open={open.has(i)} onToggle={() => toggle(i)} reduce={reduce} />)}
          </ul>
        </ScrubText>
      </div>
    </section>
  );
  return (
    <section aria-labelledby={id} className="relative px-4 pb-[clamp(128px,15vw,232px)] sm:px-[clamp(16px,4vw,48px)]">
      <div className="mx-auto grid max-w-[1312px] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {label && <ScrubText reduce={reduce}><Eyebrow align="start" className="mb-6 sm:mb-8">{label}</Eyebrow></ScrubText>}
          <ScrubTitle reduce={reduce} id={id} className={'m-0 leading-[1.04] text-ink ' + TITLE}
            lines={lines} />
          {contact && <ScrubText as="p" reduce={reduce} lag={0.15} className={'m-0 mt-6 ' + SUBTITLE}>
            Email us anytime at{' '}
            <a href="mailto:support@hifrank.ai" className="text-ink underline decoration-[#1a1714]/30 underline-offset-4 transition-colors duration-150 ease-out hover:decoration-ink">support@hifrank.ai</a>
          </ScrubText>}
        </div>

        <ScrubText reduce={reduce} lag={0.1}>
          <ul className="m-0 list-none border-0 border-t border-solid border-[#1a1714]/[0.1] p-0">
            {items.map((f, i) => <Item key={f.q} f={f} open={open.has(i)} onToggle={() => toggle(i)} reduce={reduce} />)}
          </ul>
        </ScrubText>
      </div>
    </section>
  );
}
