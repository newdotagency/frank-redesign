// The one source of truth for the pricing page: plans, top-up packs, the comparison matrix and the questions. The plan
// cards, the calculator, the plain-text facts, the server-rendered HTML (FactsStatic.astro) and the JSON-LD
// (jsonld.js) are all built from this file. Change a price or a rule here and nowhere else.
import { MCP_URL, MCP_DOCS, MCP_DOCS_PATH, CHATGPT_APP, TERMS_PATH } from './links.js';

// monthly: price when billed monthly. yearly: price paid upfront for the year. perMonthYearly: that, divided by 12.
// rateMonthly / rateYearly: effective $ per voice minute at full utilization (not the price of additional minutes).
export const PLANS = [
  { id: 'free', name: 'Free', blurb: 'Try AI interviews with basic features. No credit card required.', free: true,
    minutes: 60, credits: 600, maxLen: 10, monthly: 0, yearly: 0, cta: 'Get started free',
    example: '~6 interviews (10 min each)', analytics: 'Sentiment & thematic analysis',
    items: ['60 voice minutes (600 credits) / month, including the 225 signup credits', '~6 interviews (10 min each)', '10-minute max interview length', 'Sentiment & thematic analysis', 'Interview highlight reels (clips from completed interviews)', 'Unlimited anonymous viewers', 'MCP included'] },
  { id: 'starter', name: 'Starter', blurb: 'For solo innovators & DTC brands starting out.',
    minutes: 120, credits: 1200, maxLen: 20, monthly: 59, yearly: 590, perMonthYearly: '49.17', rateMonthly: '0.49', rateYearly: '0.41', cta: 'Get started',
    example: '~8 interviews (15 min each)', analytics: 'Full analytics suite',
    items: ['120 voice minutes / month', '~8 interviews (15 min each)', '20-minute max interview length', 'Full analytics suite', 'Top-up packs available', 'MCP included'] },
  { id: 'growth', name: 'Growth', blurb: 'For product teams and startups scaling their customer insights.', popular: true,
    minutes: 450, credits: 4500, maxLen: 20, monthly: 199, yearly: 1990, perMonthYearly: '165.83', rateMonthly: '0.44', rateYearly: '0.37', cta: 'Get started',
    example: '~30 interviews (15 min each)', analytics: 'Full analytics suite',
    items: ['450 voice minutes / month', '~30 interviews (15 min each)', '20-minute max interview length', 'Top-up packs available', 'MCP included'] },
  { id: 'business', name: 'Business', blurb: 'Advanced tools for established teams.',
    minutes: 950, credits: 9500, maxLen: 30, monthly: 375, yearly: 3750, perMonthYearly: '312.50', rateMonthly: '0.39', rateYearly: '0.33', cta: 'Get started',
    example: '~63 interviews (15 min each)', analytics: 'Full analytics suite',
    items: ['950 voice minutes / month', '~63 interviews (15 min each)', '30-minute max interview length', 'Everything in Growth', 'Top-up packs available', 'MCP included'] },
];
export const PAID = PLANS.filter(p => !p.free);

// Top-up packs (paid plans only).
export const PACKS = [
  { price: 100, minutes: 140 }, { price: 250, minutes: 350 }, { price: 500, minutes: 710 }, { price: 1000, minutes: 1420 },
];
export const usd = v => '$' + Number(v).toLocaleString('en-US', Number.isInteger(+v) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const RATE_NOTE = 'Effective rate at full utilization of the plan’s included minutes. It is not the price of additional minutes.';
export const TOPUP_NOTE = 'Top-up packs are for paid plans only. Free plan users must upgrade to purchase additional minutes. Purchased credits roll over on paid plans. Pay-as-you-go is unavailable after downgrading to Free.';
export const RESET_NOTE = 'Subscription minutes reset monthly.';
export const STOP_NOTE = 'Interviews stop when your available credit balance reaches zero. Purchase additional minutes before starting a study if needed. There is no automatic overage billing.';
export const COST_NOTE = 'Taxes, participant recruitment and optional participant incentives are not included in these prices.';

// The plan comparison: the same rows for every plan.
export const MATRIX = {
  head: ['', ...PLANS.map(p => p.name)],
  rows: [
    ['Voice minutes per month', ...PLANS.map(p => String(p.minutes))],
    ['Credits per month', ...PLANS.map(p => p.credits.toLocaleString('en-US'))],
    ['Max interview length', ...PLANS.map(p => p.maxLen + ' minutes')],
    ['Price, billed monthly', ...PLANS.map(p => p.free ? 'Free' : usd(p.monthly) + '/mo')],
    ['Price, billed yearly (paid upfront)', ...PLANS.map(p => p.free ? 'Free' : usd(p.yearly) + '/year (' + usd(p.perMonthYearly) + '/mo)')],
    ['Effective rate per minute, monthly billing', ...PLANS.map(p => p.free ? '—' : usd(p.rateMonthly))],
    ['Effective rate per minute, yearly billing', ...PLANS.map(p => p.free ? '—' : usd(p.rateYearly))],
    ['Analytics', ...PLANS.map(p => p.analytics)],
    ['MCP (ChatGPT, Claude, Grok, Muse)', ...PLANS.map(() => 'Included')],
    ['Top-up packs', ...PLANS.map(p => p.free ? 'Upgrade to buy' : 'Available')],
    ['Subscription minutes', ...PLANS.map(() => 'Reset monthly')],
    ['Purchased credits', ...PLANS.map(p => p.free ? 'Not available' : 'Roll over')],
    ['Interview languages', ...PLANS.map(() => '50+')],
    ['Security', ...PLANS.map(() => 'GDPR compliant; private study links')],
  ],
};

// The pricing page's questions (visible, and the FAQPage JSON-LD). mark: changed in the pricing review (red outline).
export const PRICING_FAQS = [
  { q: 'What is a credit?', a: ['10 credits equals roughly 1 minute of voice interview.'] },
  { mark: true, q: 'What does the Free plan include?', a: ['Free includes 60 voice minutes (600 credits) per month, including the 225 signup credits, with a 10-minute maximum per interview. No credit card required. MCP is included. To purchase additional minutes you need to upgrade to a paid plan.'] },
  { mark: true, q: 'Can I buy more minutes?', a: ['Yes, on paid plans. Top-up packs: ' + PACKS.map(k => usd(k.price) + ' = ' + k.minutes + ' minutes').join('; ') + '. Free plan users must upgrade to purchase additional minutes. Purchased credits roll over on paid plans. Pay-as-you-go is unavailable after downgrading to Free.'] },
  { mark: true, q: 'What happens when my minutes run out?', a: ['Interviews stop when your available credit balance reaches zero. Purchase additional minutes before starting a study if needed. There is no automatic overage billing.'] },
  { mark: true, q: 'Do unused minutes roll over?', a: ['Subscription minutes reset monthly. Purchased credits roll over on paid plans.'] },
  { q: 'Can I switch plans anytime?', a: ['Yes. You can upgrade or downgrade at any time. When upgrading, you get immediate access to new plan features. Downgrades take effect at the next billing cycle.'] },
  { q: 'Can I cancel anytime?', a: ['Cancel anytime. Your plan stays active until the end of the period you’ve paid for, and there’s no refund for the unused time. See the Terms of Service (hifrank.ai' + TERMS_PATH + ') for the full policy.'] },
  { mark: true, q: 'Is there a free trial?', a: ['There is no free trial on paid plans. The Free plan is the way to try Frank.'] },
  { mark: true, q: 'Are taxes, recruitment and participant incentives included?', a: ['No. ' + COST_NOTE + ' Interviewing your own customers uses only your plan’s minutes.'] },
  { mark: true, q: 'What interview formats are supported?', a: ['Frank runs voice interviews. Participants can optionally turn on their camera during a voice interview, where available. Interview highlight reels are clips from completed interviews, not a video-interview format.'] },
  { mark: true, q: 'Is MCP included on every plan?', a: ['Yes. MCP is included on every plan, even Free. Connect Frank to ChatGPT, Claude, Grok and Muse. Setup guide: hifrank.ai' + MCP_DOCS_PATH + '.'] },
];

// ——— The calculator: the cheapest eligible plan plus the exact top-up packs.
// Packs may be bought in any combination (multi-pack rules still to be confirmed). Free cannot buy packs.
const UNIT = 10; // every pack is a multiple of 10 minutes
export function bestPacks(short) {
  if (short <= 0) return { packs: [], cost: 0, minutes: 0 };
  const need = Math.ceil(short / UNIT);
  const size = PACKS.map(k => k.minutes / UNIT);
  const dp = new Array(need + 1).fill(Infinity), pick = new Array(need + 1).fill(-1);
  dp[0] = 0;
  for (let i = 1; i <= need; i++) {
    [...PACKS.keys()].reverse().forEach(j => {
      const k = PACKS[j];
      const c = dp[Math.max(0, i - size[j])] + k.price;
      if (c < dp[i]) { dp[i] = c; pick[i] = j; }
    });
  }
  const count = PACKS.map(() => 0);
  for (let i = need; i > 0; i -= size[pick[i]]) count[pick[i]]++;
  const packs = PACKS.map((k, j) => ({ ...k, count: count[j] })).filter(k => k.count).reverse();
  return { packs, cost: dp[need], minutes: packs.reduce((s, k) => s + k.minutes * k.count, 0) };
}

export const MAX_MINUTES = 500000;
export function calc(interviews, length, yearly) {
  const n = Math.max(0, Math.floor(+interviews || 0)), len = Math.max(0, +length || 0);
  const minutes = Math.round(n * len * 100) / 100;
  const rows = PLANS.map(p => {
    const lengthOk = len <= p.maxLen;
    const short = Math.max(0, Math.round((minutes - p.minutes) * 100) / 100);
    const top = short > 0 && !p.free && minutes <= MAX_MINUTES ? bestPacks(short) : null;
    const eligible = lengthOk && (short === 0 || !!top);
    const base = yearly ? p.yearly : p.monthly;
    const due = eligible ? base + (top ? top.cost : 0) : null;
    return { ...p, lengthOk, short, top, eligible, base, due, available: p.minutes + (top ? top.minutes : 0) };
  });
  const rec = rows.filter(r => r.eligible).sort((a, b) => a.due - b.due || a.minutes - b.minutes)[0] || null;
  return { n, len, minutes, rows, rec, enterprise: !rec };
}
const packText = top => top.packs.map(k => (k.count > 1 ? k.count + ' × ' : 'one ') + usd(k.price) + ' pack' + (k.count > 1 ? 's' : '') + ' (' + k.minutes + ' min' + (k.count > 1 ? ' each' : '') + ')').join(' + ');
export function summary(r, yearly) {
  const head = `${r.n} interviews × ${r.len} minutes = ${r.minutes} voice minutes.`;
  if (!r.rec) return `${head} This is beyond what the self-serve plans cover (the longest interview any plan allows is 30 minutes), so it needs an Enterprise plan. Book a demo.`;
  const x = r.rec, per = yearly ? 'upfront for the year' : 'for the month';
  if (!x.top) return `${head} The cheapest option is ${x.name} (${x.minutes} minutes included): ${usd(x.base)} ${yearly ? 'per year, paid upfront' : 'per month'}${yearly && x.perMonthYearly ? ` (${usd(x.perMonthYearly)} a month)` : ''}. No top-up needed.`;
  return `${head} The cheapest option is ${x.name} (${x.minutes} minutes included, ${usd(x.base)} ${yearly ? 'per year, paid upfront' : 'per month'}) plus ${packText(x.top)} for the ${x.short} minutes it is short: ${usd(x.due)} in total ${per}, with ${x.available} minutes available.`;
}
export const CALC_EXAMPLES = [[20, 5], [100, 5], [200, 10]];
export const CALC_STATIC = CALC_EXAMPLES.map(([a, b]) => summary(calc(a, b, false), false));

// ——— Plain text (facts.js) and structured data (jsonld.js) built from the data above.
export const PRICING_FACTS = [
  { h: 'Pricing and plans', p: [
    ['Free', '60 voice minutes (600 credits) per month, including the 225 signup credits. 10-minute max per interview. No credit card required.'],
    ...PLANS.map(p => p.free
      ? ['Included in Free', p.items.join('; ') + '.']
      : [p.name + (p.popular ? ' (Most popular)' : ''), `${usd(p.perMonthYearly)}/mo billed as ${usd(p.yearly)}/year, or ${usd(p.monthly)}/mo billed monthly. Included: ${p.items.join('; ')}. Effective rate: ${usd(p.rateMonthly)}/min billed monthly, ${usd(p.rateYearly)}/min billed yearly, at full utilization.`]),
    ['Effective rates', RATE_NOTE],
    ['Yearly billing', 'Save 2 months. Yearly plans are paid upfront.'],
    ['Top-up packs', PACKS.map(k => usd(k.price) + ' = ' + k.minutes + ' minutes').join('; ') + '. ' + TOPUP_NOTE],
    ['Enterprise', 'For higher committed volumes or enterprise requirements: custom minute pools, SSO, API integration, and dedicated support. Lower rates reflect annual volume commitments, not company size. Book a demo.'],
    ['Credits', '10 credits equals roughly 1 minute of voice interview.'],
    ['Rollover', RESET_NOTE + ' Purchased credits roll over on paid plans.'],
    ['When minutes run out', STOP_NOTE],
    ['MCP', 'MCP is included on every plan, even Free. ChatGPT app: ' + CHATGPT_APP + ' Setup: ' + MCP_URL + ' ' + MCP_DOCS],
    ['Not included', COST_NOTE],
  ] },
  { h: 'Billing, cancellation and refunds', p: [
    ['Trial', 'There is no free trial on paid plans. The Free plan is the way to try Frank.'],
    ['Cancel', 'Cancel anytime. Your plan stays active until the end of the period you’ve paid for, and there’s no refund for the unused time.'],
    ['Plan changes', 'You can upgrade or downgrade at any time. When upgrading, you get immediate access to new plan features. Downgrades take effect at the next billing cycle.'],
    ['Refund', 'Fees are non-refundable except as stated in the Terms of Service: https://www.hifrank.ai' + TERMS_PATH],
  ] },
];

const ORG = 'https://www.hifrank.ai/#org';
const URL_PRICING = 'https://www.hifrank.ai/pricing';
const offer = (name, price, description, period) => ({
  '@type': 'Offer', name, price: String(price), priceCurrency: 'USD', description, url: URL_PRICING,
  ...(period ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: String(price), priceCurrency: 'USD',
    billingDuration: period === 'month' ? 'P1M' : 'P1Y', unitCode: period === 'month' ? 'MON' : 'ANN', billingIncrement: 1 } } : {}),
});
export const PRICING_LD = [{
  '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Frank AI Researcher', url: URL_PRICING,
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web', publisher: { '@id': ORG },
  offers: [
    offer('Free', '0', '60 voice minutes (600 credits) per month, including the 225 signup credits. 10-minute max per interview. No credit card required.', 'month'),
    ...PAID.flatMap(p => [
      offer(`${p.name} (billed monthly)`, p.monthly, `${p.minutes} voice minutes a month, ${p.maxLen}-minute max interview length. Subscription minutes reset monthly. Effective rate $${p.rateMonthly} per minute at full utilization.`, 'month'),
      offer(`${p.name} (billed yearly)`, p.yearly, `Billed as ${usd(p.yearly)}/year (${usd(p.perMonthYearly)}/mo). ${p.minutes} voice minutes a month. Effective rate $${p.rateYearly} per minute at full utilization.`, 'year'),
    ]),
    ...PACKS.map(k => offer(`Top-up pack: ${k.minutes} minutes`, k.price, `One-time purchase of ${k.minutes} voice minutes. Paid plans only; Free plan users must upgrade first. Purchased credits roll over on paid plans.`)),
  ],
}];
export const PRICING_FAQ_LD = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: PRICING_FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') } })),
};
