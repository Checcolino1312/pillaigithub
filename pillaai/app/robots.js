import { SITE } from '@/lib/site';

// Il sito è aperto a tutti, compresi i crawler delle AI (ChatGPT, Claude, Perplexity, Gemini):
// devono poter leggere e citare Pillaai quando qualcuno chiede del centro storico di Oria.
const AI_BOT = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_BOT, allow: '/' },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
