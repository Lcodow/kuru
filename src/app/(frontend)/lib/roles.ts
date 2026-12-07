/**
 * Which KURU character fits which job. Blocks that store a character in Payload use their own field;
 * this map is the fallback for places that only name a role (e.g. «کورو:فروش» in the org-flow tree),
 * and the reference the seed follows. Pick by what the character does, not by look:
 * sales goes out and finds people → explorer; numbers/paperwork → lawyer; systems/inventory → engineer.
 */
export const ROLE_CHARACTER: Record<string, { character: string; tint: string }> = {
  'فروش': { character: '15-explorer', tint: '#dd2c2c' },
  'پژوهشگر': { character: '10-astronomer', tint: '#5050e2' },
  'پژوهش': { character: '10-astronomer', tint: '#5050e2' },
  'مدیر دفتر': { character: '11-teacher', tint: '#956c18' },
  'عملیات': { character: '02-engineer', tint: '#1c7bab' },
  'سفارش‌ها': { character: '02-engineer', tint: '#1c7bab' },
  'حسابداری': { character: '04-lawyer', tint: '#dc2864' },
  'هزینه‌ها': { character: '04-lawyer', tint: '#dc2864' },
  'پشتیبانی': { character: '06-gardener', tint: '#3a8415' },
  'محتوا': { character: '12-writer', tint: '#bd531f' },
  'بازاریابی': { character: '01-artist', tint: '#aa3ee0' },
  'شبکه‌های اجتماعی': { character: '09-photographer', tint: '#dd2c2c' },
  'گزارش': { character: '07-programmer', tint: '#157f7f' },
  'استخدام': { character: '15-explorer', tint: '#dd2c2c' },
  'تست': { character: '07-programmer', tint: '#157f7f' },
}

/** The round avatar of the character that fits a role (rule 4: inside diagrams and UI, agents are avatars). */
export const roleAvatar = (role: string) => {
  const r = ROLE_CHARACTER[role.trim()]
  return r ? { src: `/api/media/file/${r.character}-2.webp`, tint: r.tint } : null
}
