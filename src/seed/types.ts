import type { Payload } from 'payload'

/** Helpers every section seed receives. */
export type SeedCtx = {
  payload: Payload
  /** Upload a file from /seed-assets (path relative to it) once; returns the media id. */
  media: (file: string, alt?: string) => Promise<string>
  /** Lexical rich-text value from plain paragraphs (RTL). */
  rich: (...paragraphs: string[]) => unknown
}

/**
 * A section seed: create any collection docs the section owns, update any global it owns,
 * and return the page-layout block for the home page (or null if it is not a page block, e.g. the footer).
 */
export type SectionSeed = (ctx: SeedCtx) => Promise<Record<string, unknown> | null>
