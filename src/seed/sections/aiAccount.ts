import type { SectionSeed } from '../types'

// order like AppuBot; logo file under seed-assets/ai, mono = white single-colour artwork
// the models KURU serves; logo file under seed-assets/ai, mono = white single-colour artwork
const providers: { name: string; logo?: string; mono?: boolean }[] = [
  { name: 'Claude', logo: 'claude-code.svg' },
  { name: 'GPT', logo: 'codex.svg' },
  { name: 'Gemini', logo: 'gemini.svg' },
  { name: 'Grok', logo: 'grok.svg', mono: true },
  { name: 'DeepSeek' },
  { name: 'Qwen', logo: 'qwen.svg' },
  { name: 'Kimi', logo: 'kimi.svg' },
  { name: 'Mistral', logo: 'mistral.svg' },
  { name: 'Llama', logo: 'ollama.svg' },
  { name: 'GLM' },
  { name: 'MiniMax' },
  { name: 'Gemma' },
]

const seed: SectionSeed = async ({ payload, media }) => {
  for (const [i, p] of providers.entries()) {
    await payload.create({
      collection: 'ai-providers',
      data: {
        name: p.name,
        logo: p.logo ? await media(`ai/${p.logo}`, p.name) : undefined,
        mono: Boolean(p.mono),
        order: i + 1,
      } as { name: string },
    })
  }
  return {
    blockType: 'aiAccount',
    heading: 'همه‌ی مدل‌های هوش مصنوعی، یک جا',
    mobileHeading: 'همه‌ی مدل‌ها، یک جا.', mobileText: '**بهترین مدل برای هر کار.** از Claude و GPT تا Gemini و DeepSeek؛ بدون کلید API و بدون اشتراک جداگانه.',
    columns: [
      { text: 'کورو مدل اختصاصی ندارد؛ بهترین مدل‌های دنیا را برایت سرو می‌کند، از Claude و GPT تا Gemini و DeepSeek.' },
      { text: 'برای هر هم‌تیمی مدل جدا انتخاب کن: یکی سریع و ارزان برای کار روزمره، یکی قوی برای تحلیل‌های سنگین.' },
      { text: 'مدل‌های تازه به‌محض انتشار اضافه می‌شوند. حساب خارجی، کلید API یا اشتراک جدا لازم نیست.' },
    ],
  }
}
export default seed
