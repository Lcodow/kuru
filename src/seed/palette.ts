// One colour per character, taken from its own body colour and darkened until white text passes 4.5:1.
// Every place that shows a character (theme primary, teammates, guides, demos) uses this colour.
export const CHAR: Record<string, { name: string; color: string }> = {
  '01-artist': { name: 'هنرمند', color: '#aa3ee0' },
  '02-engineer': { name: 'مهندس', color: '#1c7bab' },
  '03-musician': { name: 'موسیقی‌دان', color: '#158415' },
  '04-lawyer': { name: 'وکیل', color: '#dc2864' },
  '05-chef': { name: 'آشپز', color: '#956c18' },
  '06-gardener': { name: 'باغبان', color: '#3a8415' },
  '07-programmer': { name: 'برنامه‌نویس', color: '#157f7f' },
  '09-photographer': { name: 'عکاس', color: '#dd2c2c' },
  '10-astronomer': { name: 'ستاره‌شناس', color: '#5050e2' },
  '11-teacher': { name: 'معلم', color: '#956c18' },
  '12-writer': { name: 'نویسنده', color: '#bd531f' },
  '13-fitness-coach': { name: 'مربی', color: '#bd531f' },
  '14-gamer': { name: 'گیمر', color: '#5050e2' },
  '15-explorer': { name: 'کاشف', color: '#dd2c2c' },
}
export const colorOf = (file: string) => CHAR[file.replace(/^.*\//, '').replace(/\.webp$/, '')]?.color

/** Every sign-up, log-in and "start" button points to the web app. */
export const APP_URL = 'https://app.kuru-bot.com'
