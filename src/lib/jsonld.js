// JSON-LD blocks (readiness doc, M5). They must say the same as the visible page: change them with src/lib/facts.js.
const ORG_ID = 'https://www.hifrank.ai/#org';

export const HOME_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': ORG_ID, name: 'Frank AI Researcher', alternateName: 'Frank',
      url: 'https://www.hifrank.ai/', logo: 'https://www.hifrank.ai/frank-logo.png', email: 'support@hifrank.ai',
      parentOrganization: { '@type': 'Organization', name: 'Prelaunch.com', url: 'https://prelaunch.com/' },
    },
    {
      '@type': 'SoftwareApplication', '@id': 'https://www.hifrank.ai/#app', name: 'Frank AI Researcher', alternateName: 'Frank',
      description: 'Frank is an AI user researcher that runs short voice interviews.', url: 'https://www.hifrank.ai/',
      applicationCategory: 'BusinessApplication', operatingSystem: 'Web', publisher: { '@id': ORG_ID },
      featureList: [
        'AI-moderated voice interviews with your own customers', '50+ interview languages', 'Sentiment and thematic analysis',
        'Transcripts and highlight clips', 'MCP connector on every plan, including Free', 'SOC 2 and GDPR compliant',
      ],
      offers: { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD',
        description: 'Free plan: 60 voice minutes (600 credits) a month, including the 225 signup credits. No card required.', url: 'https://www.hifrank.ai/pricing' },
    },
  ],
};

export { PRICING_LD, PRICING_FAQ_LD } from './pricing.js';

export const MCP_LD = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Frank AI Researcher MCP connector',
  url: 'https://www.hifrank.ai/mcp', applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
  description: 'Connect Frank AI Researcher to ChatGPT, Claude, Grok and Muse to create studies, run voice interviews and read transcripts from your AI chat.',
  publisher: { '@id': ORG_ID },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'MCP is included on every plan, including Free.' },
};
