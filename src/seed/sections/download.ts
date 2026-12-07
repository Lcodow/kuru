import type { SectionSeed } from '../types'

const v = (label: string, note: string, href: string, arch: 'any' | 'arm' | 'x64' = 'any', soon = false) => ({ label, note, href, arch, soon })

const seed: SectionSeed = async () => ({
  blockType: 'download',
  heading: 'دو دقیقه تا اولین هم‌تیمی',
  text: 'کورو را دانلود کن، وارد شو و اولین کار را بسپار. روی کامپیوتر و گوشی، با همان حساب.',
  version: '۱.۰.۰',
  buttonLabel: 'دانلود کورو | نسخه‌ی {device}',
  othersLabel: 'سایر دانلودها',
  othersNote: 'ویندوز، لینوکس، آیفون و اندروید',
  modalTitle: 'همه‌ی دستگاه‌ها',
  soonLabel: 'به‌زودی',
  platforms: [
    { os: 'mac', name: 'macOS', note: 'macOS ۱۳ به بعد · حدود ۱۲۰ مگابایت', variants: [
      v('Apple Silicon', 'برای M1 به بعد', '/download/mac-arm64', 'arm'),
      v('Intel', 'برای مک‌های اینتلی', '/download/mac-x64', 'x64'),
    ] },
    { os: 'windows', name: 'Windows', note: 'ویندوز ۱۰ و ۱۱ · حدود ۱۱۰ مگابایت', variants: [
      v('x64', 'بیشتر کامپیوترها', '/download/win-x64', 'x64'),
      v('Arm', 'Surface و لپ‌تاپ‌های Arm', '/download/win-arm64', 'arm'),
    ] },
    { os: 'linux', name: 'Linux', note: 'اوبونتو، فدورا و بقیه', variants: [
      v('AppImage', 'روی بیشتر توزیع‌ها', '/download/linux-appimage'),
      v('deb', 'اوبونتو و دبیان', '/download/linux-deb'),
      v('rpm', 'فدورا و رد‌هت', '/download/linux-rpm'),
    ] },
    { os: 'ios', name: 'iPhone و iPad', note: 'App Store', variants: [
      v('App Store', 'iOS ۱۷ به بعد', '/download/ios'),
    ] },
    { os: 'android', name: 'Android', note: 'Google Play و APK', variants: [
      v('Google Play', 'اندروید ۱۰ به بعد', '/download/android'),
      v('APK', 'نصب مستقیم', '/download/android-apk'),
    ] },
  ],
})
export default seed
