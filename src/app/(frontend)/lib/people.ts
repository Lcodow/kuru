import { src } from './media'

/** Name → photo URL from a block's `people` field. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const photoMap = (people: any): Record<string, string> =>
  Object.fromEntries(((people || []) as { name: string; photo?: unknown }[]).map((p) => [p.name, src(p.photo)]).filter(([, u]) => u))
