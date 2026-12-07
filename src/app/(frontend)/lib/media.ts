/** Media relation -> public URL (Payload serves uploads under /api/media/file). Safe in client components. */
export const src = (m: unknown): string => (m && typeof m === 'object' && 'url' in m ? String((m as { url: string }).url) : '')
