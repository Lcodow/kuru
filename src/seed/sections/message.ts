import type { SectionSeed } from '../types'

const seed: SectionSeed = async ({ media }) => ({
  blockType: 'message',
  heading: 'مثل یک همکار، فقط پیام بده',
  text: 'کار را در اپ یا تلگرام بسپار، همان‌طور که به یک همکار می‌گویی. هم‌تیمی پروژه را تا آخر جلو می‌برد، یادش می‌ماند تو چطور کار می‌کنی و هر جا تصمیم با توست، سراغت می‌آید.',
  figure: await media('roles/07-programmer.webp', 'هم‌تیمی برنامه‌نویس کورو با لپ‌تاپ'),
  figureAlt: 'هم‌تیمی برنامه‌نویس کورو با لپ‌تاپ',
  bubble: 'سلام!',
})
export default seed
