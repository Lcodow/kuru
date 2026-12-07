import type { MetadataRoute } from 'next'
import { url } from './(frontend)/lib/seo'

/** Open to search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini); the admin, API and raw phone routes stay out. */
export default function robots(): MetadataRoute.Robots {
  const disallow = ['/admin', '/api/', '/m/', '/m$']
  const ai = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended']
  return {
    rules: [{ userAgent: '*', allow: '/', disallow }, { userAgent: ai, allow: '/', disallow }],
    sitemap: url('/sitemap.xml'),
    host: url('/'),
  }
}
