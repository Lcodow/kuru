/** KURU character poses (512px WebP, transparent) under /public/poses/<character>/<pose>.webp. */
export const POSES = ['prepare', 'work', 'adjust', 'inspect', 'present', 'idle-standing', 'idle-relaxed', 'idle-resting'] as const
export type Pose = (typeof POSES)[number]

export const CHARACTERS = [
  '01-artist', '02-engineer', '03-musician', '04-lawyer', '05-chef', '06-gardener', '07-programmer',
  '09-photographer', '10-astronomer', '11-teacher', '12-writer', '13-fitness-coach', '14-gamer', '15-explorer',
] as const

export const poseUrl = (character: string | null | undefined, pose: Pose) => (character ? `/poses/${character}/${pose}.webp` : '')

/** Character key from a media URL such as /api/media/file/05-chef-1.webp → 05-chef. */
export function characterOf(url: string | null | undefined): string {
  const m = /(\d\d-[a-z]+(?:-[a-z]+)*?)(?:-\d+)?\.[a-z]+(?:\?.*)?$/i.exec(url || '')
  const k = m?.[1] || ''
  return (CHARACTERS as readonly string[]).includes(k) ? k : ''
}
