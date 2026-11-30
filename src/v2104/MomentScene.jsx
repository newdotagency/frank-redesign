// MomentScene (from the Figma frame "Ecommerce — Key Customer Moments"): one customer's photo on the forest-green stage with
// soft edges (fades left, right, top, bottom) and a floating glass card: what the customer said and Frank's follow-up.
// It is drawn on the Figma stage (520 × 578) and scaled to the card it sits in, so every position is the design's.
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const W = 520, H = 578, G = '#0f2e27';
const EASE = [0.23, 1, 0.32, 1];

// photo: [x, y] of its 480 × 596 box; fades: [left, top, width, height] of the top and bottom fades (the design's);
// card: [x, y] of the 216px-wide glass card.
export const MOMENTS = {
  'cart-abandonment': { photo: [50, 30], card: [32, 396], q: '“Shipping cost showed up too late.”', f: 'What would have felt fair?' },
  'post-purchase-experience': { photo: [50, 30], card: [25, 256], q: '“The box arrived fine, but no tracking updates.”', f: 'What would you have wanted to know?' },
  'returns-and-refunds': { photo: [50, 30], card: [44, 116], q: '“It looked different from the photos.”', f: 'What did you expect instead?' },
  'subscription-and-churn': { photo: [40, -9], top: [-10, -9, 520, 95.3], bottom: [-10, 379, 540, 199], card: [22, 253], q: '“I forgot I was even subscribed.”', f: 'What would have kept you?' },
  'product-research': { photo: [50, 30], card: [44, 242], q: '“Something simpler for daily use.”', f: 'Tell me more about daily use.' },
};

const px = (x, y, w, h) => ({ left: x, top: y, width: w, height: h });

export default function MomentScene({ id, src, alt, active, reduce }) {
  const m = MOMENTS[id];
  const box = useRef(null);
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setK(el.clientWidth / W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const [x, y] = m.photo;
  const top = m.top || [0, y, 520, 95.3], bottom = m.bottom || [0, 418, 520, 160];
  const on = active || reduce;
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden" style={{ background: G }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${k})` }}>
        <div className="absolute" style={{ ...px(0, 0, W, H), background: 'radial-gradient(ellipse 208px 346.8px at 312px 242.76px, rgba(209,248,153,0.16), rgba(209,248,153,0) 70%)' }} />
        <img src={src} alt={alt} loading="lazy" draggable={false} className="absolute object-cover" style={px(x, y, 480, 595.86)} />
        <div className="absolute" style={{ ...px(x, y, 115.2, 595.86), background: `linear-gradient(to right, ${G} 0%, ${G} 8.3%, rgba(15,46,39,0))` }} />
        <div className="absolute" style={{ ...px(x + 412.8, y, 67.2, 595.86), background: `linear-gradient(to right, rgba(15,46,39,0), ${G})` }} />
        <div className="absolute" style={{ ...px(...top), background: `linear-gradient(to bottom, ${G}, rgba(15,46,39,0))` }} />
        <div className="absolute" style={{ ...px(...bottom), background: `linear-gradient(to bottom, rgba(15,46,39,0), ${G} 94%, ${G})` }} />
        <motion.div className="absolute flex w-[216px] flex-col gap-[10px] rounded-[18px] border border-solid border-white/[0.14] p-[14px] backdrop-blur-[6px]"
          style={{ left: m.card[0], top: m.card[1], background: 'rgba(20,58,50,0.8)', filter: 'drop-shadow(0 18px 20px rgba(0,0,0,0.6))' }}
          initial={false}
          animate={on ? { opacity: 1, transform: 'translateY(0px)' } : { opacity: 0, transform: 'translateY(14px)' }}
          transition={{ duration: reduce ? 0 : 0.6, ease: EASE, delay: active && !reduce ? 0.25 : 0 }}>
          <p className="m-0 font-sans text-[13.5px] leading-[1.4] text-white">{m.q}</p>
          <div className="flex items-start gap-[10px] rounded-[12px] bg-white/[0.08] p-[10px]">
            <span className="grid size-[28px] shrink-0 place-items-center rounded-full bg-[#d1f899]"><img src="/industries/glasses.svg" alt="" className="h-[9px] w-[20px]" /></span>
            <p className="m-0 min-w-px flex-1 font-sans text-[12.5px] leading-[1.35] text-white/85">{m.f}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
