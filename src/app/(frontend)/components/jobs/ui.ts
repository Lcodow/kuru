/** The jobs section's texts from its block, with fallbacks. Plain module: callable from server and client. */
export type UI = Record<'heading' | 'text' | 'ctaPrefix' | 'ctaHref' | 'listTitle' | 'placeholder' | 'computerLabel' | 'approveLabel' | 'editLabel' | 'editMessage' | 'editReply' | 'reply', string>

export const jobsUi = (block: Record<string, unknown>): UI => {
  const s = (k: string, d = '') => String(block[k] || d)
  return {
    heading: s('heading'), text: s('text'), ctaPrefix: s('ctaPrefix', 'ساختن هم‌تیمی'), ctaHref: s('ctaHref', 'https://app.kuru-bot.com'),
    listTitle: s('listTitle', 'هم‌تیمی‌ها'), placeholder: s('placeholder', 'پیام به {name}'), computerLabel: s('computerLabel', 'در حال کار روی کامپیوتر…'),
    approveLabel: s('approveLabel', 'تأیید'), editLabel: s('editLabel', 'تغییر'), editMessage: s('editMessage', 'یک لحظه، این را عوض کن'), editReply: s('editReply', 'حتماً، بگو چه تغییری بدهم.'), reply: s('reply', 'گرفتم؛ {name} رویش کار می‌کند.'),
  }
}
