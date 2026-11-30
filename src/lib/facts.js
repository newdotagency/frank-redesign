// Plain-text facts for AI agents and for people who want the numbers in full sentences. They are the wording of the
// readiness doc (website-agent-readiness-nov27, items M1 and M2) and are used twice: as a visible section on the page
// and as a server-rendered copy in the page's HTML (the pages are React islands, so their own text is not in the HTML).
// Keep both pages' JSON-LD (src/lib/jsonld.js) and llms files (public/llms*.txt) in step with this file.

export { MCP_URL, MCP_DOCS, CHATGPT_APP, CLIENT_LINE } from './links.js';
import { MCP_URL, MCP_DOCS, CHATGPT_APP, CLIENT_LINE } from './links.js';
export { PRICING_FACTS } from './pricing.js';

// Each block: h = heading, p = paragraphs (a string, or [label, text] shown as "label: text"), code = a code line.
export const MCP_FACTS = [
  { h: 'Connect Frank in 2 minutes', p: [
    'Frank AI Researcher runs short AI voice interviews with your own customers. Connect it once, then draft studies, read transcripts and, only when you approve, publish a study, without leaving your chat. MCP is included on every plan, including Free. You approve access once in the browser. There is no API key to paste.',
    CLIENT_LINE,
    ['Server URL', MCP_URL],
    ['In Claude (claude.ai or Claude Desktop)', '1. Open Customize > Connectors. Click + Add, then Add custom connector. 2. Name it Frank AI Researcher, paste ' + MCP_URL + ' and click Continue. 3. Sign in to your Frank account in the browser and allow access. Then, in a chat, ask: “List my Frank studies.”'],
    ['In Claude Code', 'claude mcp add --transport http frank ' + MCP_URL],
    ['In ChatGPT', 'Frank is available as an app in ChatGPT: ' + CHATGPT_APP],
  ] },
];

// Project-cost calculator, as plain text (readiness doc addendum, item 2). The worked examples come from calc.js.
import { CALC_STATIC } from './calc.js';
export const CALC_FACTS = [
  { h: 'What will my project cost?', p: [
    'Interviews × average interview length = voice minutes needed. Compare that with the minutes each plan includes (Free 60, Starter 120, Growth 450, Business 950). The calculator picks the cheapest plan that allows your interview length, plus the exact top-up packs for any minutes it is short (packs: $100 = 140 minutes, $250 = 350, $500 = 710, $1,000 = 1,420; paid plans only; assumes packs can be bought in any combination). For interviews longer than 30 minutes, use an Enterprise plan.',
    ...CALC_STATIC.map((t, i) => ['Example ' + (i + 1), t]),
    'Yearly plans are paid upfront for the year. Taxes, participant recruitment and optional participant incentives are not included.',
  ] },
];
