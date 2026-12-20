import type { Block, Field } from 'payload'
import { anchor, character, cta, heading, intro } from './shared'

/** Name → photo for people shown in demos (initials are used when a name has no photo). */
const people: Field = { name: 'people', label: 'عکس آدم‌ها (نام ← عکس)', type: 'array', fields: [{ name: 'name', label: 'نام', type: 'text', required: true }, { name: 'photo', label: 'عکس', type: 'upload', relationTo: 'media', required: true }] }


/** Hero for inner pages and landings. The agent avatar sits in the headline, as on the home hero. */
export const PageHeroBlock: Block = {
  slug: 'pageHero', labels: { singular: 'هیروی صفحه', plural: 'هیروی صفحه' },
  fields: [
    { name: 'eyebrow', label: 'برچسب بالای تیتر', type: 'text' },
    { name: 'before', label: 'تیتر، قبل از آواتار', type: 'text', required: true },
    { name: 'after', label: 'تیتر، بعد از آواتار (اختیاری)', type: 'text' },
    intro,
    cta('primary', 'دکمه‌ی اصلی'),
    cta('secondary', 'دکمه‌ی دوم'),
    { name: 'note', label: 'یادداشت زیر دکمه‌ها', type: 'text' },
    {
      name: 'visual', label: 'تصویر هیرو', type: 'select', defaultValue: 'none',
      options: [
        { label: 'بدون تصویر (صفحه‌ی متنی)', value: 'none' },
        { label: 'اپ کورو', value: 'app' },
        { label: 'ردیف هم‌تیمی‌ها', value: 'crew' },
        { label: 'تصویر دلخواه', value: 'image' },
        { label: 'گزارش صبحگاهی دستیار', value: 'brief' },
      ],
    },
    {
      name: 'brief', label: 'گزارش صبحگاهی', type: 'group', admin: { condition: (_, s) => s?.visual === 'brief' },
      fields: [
        { name: 'title', label: 'عنوان کارت', type: 'text', defaultValue: 'گزارش امروز' },
        { name: 'greeting', label: 'پیام اول دستیار', type: 'text' },
        {
          name: 'items', label: 'ردیف‌ها', type: 'array', maxRows: 6,
          fields: [
            { name: 'status', label: 'وضعیت', type: 'select', defaultValue: 'done', options: [{ label: 'انجام شد', value: 'done' }, { label: 'منتظر تأیید', value: 'wait' }, { label: 'برنامه‌ریزی‌شده', value: 'next' }] },
            { name: 'text', label: 'متن', type: 'text', required: true },
            { name: 'time', label: 'زمان', type: 'text' },
            { name: 'tool', label: 'آیکن ابزار', type: 'upload', relationTo: 'media' },
          ],
        },
        { name: 'approve', label: 'دکمه‌ی تأیید', type: 'text', defaultValue: 'بفرست' },
        { name: 'review', label: 'دکمه‌ی بررسی', type: 'text', defaultValue: 'اول ببینم' },
      ],
    },
    { name: 'image', label: 'تصویر دلخواه', type: 'upload', relationTo: 'media', admin: { condition: (_, s) => s?.visual === 'image' } },
    { name: 'updated', label: 'تاریخ به‌روزرسانی (برای صفحه‌های قانونی)', type: 'text' },
  ],
}

export const FeatureGridBlock: Block = {
  slug: 'featureGrid', labels: { singular: 'کارت‌های ویژگی', plural: 'کارت‌های ویژگی' },
  fields: [
    anchor, heading, intro,
    {
      name: 'items', label: 'کارت‌ها', type: 'array', minRows: 2,
      fields: [
        { name: 'title', label: 'عنوان', type: 'text', required: true },
        { name: 'text', label: 'متن', type: 'textarea' },
        { name: 'icon', label: 'آیکن یا آواتار', type: 'upload', relationTo: 'media' },
        character,
        { name: 'tag', label: 'برچسب کوچک', type: 'text' },
      ],
    },
  ],
}

export const StepsBlock: Block = {
  slug: 'steps', labels: { singular: 'مراحل', plural: 'مراحل' },
  fields: [
    anchor, heading, intro,
    { name: 'items', label: 'مرحله‌ها', type: 'array', minRows: 2, maxRows: 5, fields: [{ name: 'title', label: 'عنوان', type: 'text', required: true }, { name: 'text', label: 'متن', type: 'textarea' }] },
  ],
}

export const ProseBlock: Block = {
  slug: 'prose', labels: { singular: 'متن بلند', plural: 'متن بلند' },
  fields: [
    anchor, heading,
    { name: 'toc', label: 'فهرست مطالب کنار متن', type: 'checkbox', defaultValue: false },
    { name: 'summaryTitle', label: 'عنوان خلاصه', type: 'text' },
    { name: 'summary', label: 'خلاصه به زبان ساده', type: 'array', maxRows: 6, fields: [{ name: 'title', label: 'عنوان', type: 'text', required: true }, { name: 'text', label: 'متن', type: 'textarea' }] },
    { name: 'docs', label: 'سندهای مرتبط (سوییچ بالای فهرست)', type: 'array', maxRows: 4, fields: [{ name: 'label', label: 'عنوان', type: 'text', required: true }, { name: 'href', label: 'لینک', type: 'text', required: true }] },
    { name: 'help', label: 'کارت پرسش', type: 'group', fields: [{ name: 'title', label: 'عنوان', type: 'text' }, { name: 'text', label: 'متن', type: 'textarea' }, { name: 'link', label: 'لینک', type: 'group', fields: [{ name: 'label', label: 'متن', type: 'text' }, { name: 'href', label: 'آدرس', type: 'text' }] }] },
    { name: 'body', label: 'متن', type: 'richText', required: true },
  ],
}

export const ContactBlock: Block = {
  slug: 'contact', labels: { singular: 'فرم تماس', plural: 'فرم تماس' },
  fields: [
    anchor, heading, intro,
    { name: 'channels', label: 'راه‌های ارتباط', type: 'array', fields: [
      { name: 'icon', label: 'آیکن', type: 'select', defaultValue: 'mail', options: [{ label: 'پشتیبانی', value: 'support' }, { label: 'فروش', value: 'sales' }, { label: 'حقوقی', value: 'legal' }, { label: 'ایمیل', value: 'mail' }, { label: 'تلفن', value: 'phone' }, { label: 'پیام‌رسان', value: 'chat' }] },
      { name: 'label', label: 'عنوان', type: 'text', required: true },
      { name: 'value', label: 'مقدار', type: 'text', required: true },
      { name: 'href', label: 'لینک', type: 'text' },
      { name: 'note', label: 'توضیح کوتاه (مثلاً زمان پاسخ)', type: 'text' },
    ] },
    { name: 'hours', label: 'نشان ساعت پاسخ‌گویی', type: 'text' },
    { name: 'topics', label: 'موضوع‌ها (هر خط یکی)', type: 'textarea', defaultValue: 'فروش سازمانی\nپشتیبانی\nهمکاری\nسایر' },
    { name: 'submitLabel', label: 'متن دکمه', type: 'text', defaultValue: 'فرستادن پیام' },
    { name: 'success', label: 'پیام موفقیت', type: 'text', defaultValue: 'پیامت رسید. در اولین روز کاری جواب می‌دهیم.' },
  ],
}

/** Who delegates what: a tab per persona, each with request → delivered result rows. */
export const UseCasesBlock: Block = {
  slug: 'useCases', labels: { singular: 'کاربردها (بر اساس نقش)', plural: 'کاربردها' },
  fields: [
    anchor, heading, intro,
    {
      name: 'personas', label: 'نقش‌ها', type: 'array', minRows: 1, maxRows: 4,
      fields: [
        { name: 'label', label: 'نام نقش', type: 'text', required: true },
        { name: 'who', label: 'یک جمله درباره‌ی این نقش', type: 'text' },
        { name: 'tint', label: 'رنگ هم‌تیمی (hex)', type: 'text' },
        { name: 'avatar', label: 'آواتار', type: 'upload', relationTo: 'media' },
        {
          name: 'items', label: 'نمونه‌ها', type: 'array', minRows: 1, maxRows: 4,
          fields: [
            { name: 'ask', label: 'چیزی که می‌گویی', type: 'text', required: true },
            { name: 'result', label: 'چیزی که تحویل می‌گیری', type: 'text', required: true },
            { name: 'tool', label: 'آیکن ابزار', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },
  ],
}

export const CtaBandBlock: Block = {
  slug: 'ctaBand', labels: { singular: 'نوار دعوت', plural: 'نوار دعوت' },
  fields: [heading, intro, cta('primary', 'دکمه‌ی اصلی'), cta('secondary', 'دکمه‌ی دوم')],
}


/** Personal-page hero: pick a request, watch the assistant carry it out on its own computer. */
export const AssistantRunBlock: Block = {
  slug: 'assistantRun', labels: { singular: 'هیروی اجرای زنده', plural: 'هیروی اجرای زنده' },
  fields: [
    { name: 'eyebrow', label: 'برچسب بالای تیتر', type: 'text' },
    { name: 'before', label: 'تیتر، قبل از آواتار', type: 'text', required: true },
    { name: 'after', label: 'تیتر، بعد از آواتار', type: 'text' },
    intro, cta('primary', 'دکمه‌ی اصلی'), cta('secondary', 'دکمه‌ی دوم'),
    { name: 'asSection', label: 'به‌عنوان بخش (نه هیرو): تیتر h2 و بدون دکمه', type: 'checkbox' },
    { name: 'pickLabel', label: 'متن بالای پیشنهادها', type: 'text', defaultValue: 'یکی را انتخاب کن و ببین چطور انجامش می‌دهد:' },
    {
      name: 'scenarios', label: 'سناریوها', type: 'array', minRows: 1, maxRows: 5,
      fields: [
        { name: 'chip', label: 'درخواست (متن دکمه و پیام تو)', type: 'text', required: true },
        { name: 'reply', label: 'جواب اول دستیار', type: 'text' },
        { name: 'url', label: 'نشانی در مرورگر دستیار', type: 'text' },
        { name: 'steps', label: 'قدم‌ها روی کامپیوتر (هر خط یکی)', type: 'textarea', required: true },
        { name: 'approval', label: 'درخواست تأیید (خالی = ندارد)', type: 'text' },
        { name: 'vault', label: 'از گاوصندوق استفاده می‌کند', type: 'checkbox' },
        { name: 'resultTitle', label: 'عنوان نتیجه', type: 'text', required: true },
        { name: 'resultLines', label: 'جزئیات نتیجه (هر خط یکی)', type: 'textarea' },
        { name: 'memory', label: 'چیزی که به خاطر سپرد', type: 'text' },
        { name: 'schedule', label: 'کار زمان‌بندی‌شده', type: 'text' },
        { name: 'tool', label: 'آیکن ابزار نتیجه', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}

/** Where it fits: tiles for everyday situations, each with one request and what comes back. */
export const LifeAreasBlock: Block = {
  slug: 'lifeAreas', labels: { singular: 'نقشه‌ی کاربردها', plural: 'نقشه‌ی کاربردها' },
  fields: [
    anchor, heading, intro,
    {
      name: 'areas', label: 'موقعیت‌ها', type: 'array', minRows: 3, maxRows: 8,
      fields: [
        { name: 'title', label: 'عنوان', type: 'text', required: true },
        character,
        { name: 'tint', label: 'رنگ (hex)', type: 'text' },
        { name: 'ask', label: 'چیزی که می‌گویی', type: 'text', required: true },
        { name: 'results', label: 'چیزهایی که تحویل می‌گیری (هر خط یکی)', type: 'textarea', required: true },
        { name: 'before', label: 'موبایل: قبلاً چطور می‌گذشت', type: 'text' },
        { name: 'yourPart', label: 'موبایل: سهم تو حالا', type: 'text' },
      ],
    },
    {
      type: 'collapsible', label: 'فقط موبایل', admin: { initCollapsed: true },
      fields: [
        { name: 'mHeading', label: 'عنوان موبایل', type: 'text' },
        { name: 'mText', label: 'متن موبایل', type: 'textarea' },
        { name: 'beforeLabel', label: 'برچسب «قبلاً»', type: 'text' },
        { name: 'afterLabel', label: 'برچسب «حالا»', type: 'text' },
        { name: 'yourLabel', label: 'برچسب «سهم تو»', type: 'text' },
      ],
    },
  ],
}

/** Capabilities: a list on one side, the selected capability's own mini screen on the other. */
export const PowersBlock: Block = {
  slug: 'powers', labels: { singular: 'توانایی‌ها', plural: 'توانایی‌ها' },
  fields: [
    anchor, heading, intro,
    {
      name: 'items', label: 'توانایی‌ها', type: 'array', minRows: 2, maxRows: 7,
      fields: [
        { name: 'title', label: 'عنوان', type: 'text', required: true },
        { name: 'text', label: 'متن', type: 'textarea' },
        { name: 'visual', label: 'تصویر', type: 'select', required: true, options: ['computer', 'memory', 'schedule', 'vault', 'telegram', 'models'].map((v) => ({ label: v, value: v })) },
        { name: 'lines', label: 'ردیف‌های تصویر (هر خط یکی؛ «|» جداکننده‌ی برچسب)', type: 'textarea' },
      ],
    },
  ],
}

/** Personal hero: agent-colour flood, the visit's character holding a phone where Kuru's notifications land. */
export const PersonalHeroBlock: Block = {
  slug: 'personalHero', labels: { singular: 'هیروی شخصی (گوشی)', plural: 'هیروی شخصی' },
  fields: [
    { name: 'eyebrow', label: 'برچسب', type: 'text' },
    { name: 'heading', label: 'تیتر (هر خط یک سطر)', type: 'textarea', required: true },
    intro, cta('primary', 'دکمه‌ی اصلی'), cta('secondary', 'دکمه‌ی دوم'),
    { name: 'note', label: 'یادداشت زیر دکمه‌ها', type: 'text' },
    { name: 'clock', label: 'ساعت روی گوشی', type: 'text', defaultValue: '۰۷:۳۰' },
    { name: 'date', label: 'تاریخ روی گوشی', type: 'text', defaultValue: 'شنبه، ۸ آذر' },
    {
      name: 'notes', label: 'اعلان‌ها (از جدید به قدیم)', type: 'array', maxRows: 5,
      fields: [
        { name: 'text', label: 'متن', type: 'text', required: true },
        { name: 'time', label: 'زمان', type: 'text' },
        { name: 'ask', label: 'دکمه‌ی تأیید (خالی = ندارد)', type: 'text' },
        { name: 'done', label: 'پیام بعد از تأیید', type: 'text' },
      ],
    },
    {
      name: 'floats', label: 'کارت‌های شناور کنار گوشی', type: 'array', maxRows: 3,
      fields: [
        { name: 'title', label: 'عنوان کوچک', type: 'text', required: true },
        { name: 'text', label: 'متن', type: 'text', required: true },
        { name: 'tool', label: 'آیکن ابزار', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}

/** A day: a 24-hour spine, Kuru's work on one side, your life on the other. */
export const DaylineBlock: Block = {
  slug: 'dayline', labels: { singular: 'یک روز (خط زمان)', plural: 'یک روز' },
  fields: [
    anchor, heading, intro,
    { name: 'youPhoto', label: 'عکس «تو» (کاربر)', type: 'upload', relationTo: 'media' },
    {
      name: 'items', label: 'ساعت‌ها', type: 'array', minRows: 3,
      fields: [
        { name: 'time', label: 'ساعت (مثل 07:30)', type: 'text', required: true },
        { name: 'who', label: 'چه کسی', type: 'select', defaultValue: 'kuru', options: [{ label: 'کورو', value: 'kuru' }, { label: 'تو', value: 'you' }] },
        { name: 'night', label: 'شب', type: 'checkbox' },
        { name: 'title', label: 'عنوان', type: 'text', required: true },
        { name: 'text', label: 'متن', type: 'text' },
        { name: 'tool', label: 'آیکن ابزار', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}

/** A task handed down a chain of teammates, each lit in its own colour. */
export const RelayBlock: Block = {
  slug: 'relay', labels: { singular: 'دست‌به‌دست (زنجیره‌ی هم‌تیمی‌ها)', plural: 'دست‌به‌دست' },
  fields: [
    anchor, heading, intro,
    {
      name: 'flows', label: 'جریان‌ها', type: 'array', minRows: 1, maxRows: 4,
      fields: [
        { name: 'trigger', label: 'اتفاق شروع (متن دکمه)', type: 'text', required: true },
        {
          name: 'hops', label: 'قدم‌ها (به ترتیب)', type: 'array', minRows: 2, maxRows: 5,
          fields: [
            { name: 'name', label: 'هم‌تیمی', type: 'text', required: true },
            character,
            { name: 'avatar', label: 'آواتار', type: 'upload', relationTo: 'media' },
            { name: 'tint', label: 'رنگ (hex)', type: 'text' },
            { name: 'action', label: 'کاری که می‌کند', type: 'text', required: true },
          ],
        },
        { name: 'report', label: 'گزارش نهایی به تو', type: 'text' },
      ],
    },
  ],
}

/** The same week of tasks, by hand and with Kuru, compared with a draggable divider. */
export const BeforeAfterBlock: Block = {
  slug: 'beforeAfter', labels: { singular: 'قبل و بعد (اسلایدر)', plural: 'قبل و بعد' },
  fields: [
    anchor, heading, intro,
    { name: 'beforeLabel', label: 'برچسب بدون کورو', type: 'text', defaultValue: 'بدون کورو' },
    { name: 'afterLabel', label: 'برچسب با کورو', type: 'text', defaultValue: 'با کورو' },
    {
      name: 'rows', label: 'کارها', type: 'array', minRows: 3, maxRows: 8,
      fields: [
        { name: 'task', label: 'کار', type: 'text', required: true },
        { name: 'before', label: 'بدون کورو', type: 'text', required: true },
        { name: 'after', label: 'با کورو', type: 'text', required: true },
        { name: 'agent', label: 'هم‌تیمی', type: 'text' },
        { name: 'avatar', label: 'آواتار', type: 'upload', relationTo: 'media' },
        { name: 'tint', label: 'رنگ (hex)', type: 'text' },
      ],
    },
  ],
}

/** One big product window: sidebar tabs, a live pane, and a watch / take-control switch. */
export const ControlRoomBlock: Block = {
  slug: 'controlRoom', labels: { singular: 'اتاق کنترل (پنجره‌ی محصول)', plural: 'اتاق کنترل' },
  fields: [
    anchor, heading, intro,
    { name: 'url', label: 'نشانی در نوار پنجره', type: 'text', defaultValue: 'kuru-bot.ir' },
    {
      name: 'tabs', label: 'تب‌ها', type: 'array', minRows: 2, maxRows: 6,
      fields: [
        { name: 'title', label: 'عنوان', type: 'text', required: true },
        { name: 'text', label: 'توضیح', type: 'textarea' },
        { name: 'visual', label: 'تصویر', type: 'select', required: true, options: ['computer', 'memory', 'schedule', 'vault', 'telegram', 'models'].map((v) => ({ label: v, value: v })) },
        { name: 'lines', label: 'ردیف‌ها (هر خط یکی؛ «|» جداکننده)', type: 'textarea' },
        { name: 'status', label: 'وضعیت دستیار در این تب', type: 'text' },
      ],
    },
    { name: 'watchLabel', label: 'متن حالت تماشا', type: 'text', defaultValue: 'تماشا' },
    { name: 'controlLabel', label: 'متن حالت کنترل', type: 'text', defaultValue: 'کنترل را می‌گیرم' },
    { name: 'controlNote', label: 'پیام حالت کنترل', type: 'text', defaultValue: 'کنترل دست توست؛ دستیار صبر می‌کند تا برگردانی.' },
  ],
}

/** Closing led by the price: big numerals, monthly / yearly switch, what is included, the model logos. */
export const PlanBandBlock: Block = {
  slug: 'planBand', labels: { singular: 'نوار قیمت پایانی', plural: 'نوار قیمت' },
  fields: [
    anchor, heading, intro,
    { name: 'from', label: 'پیش‌وند قیمت', type: 'text', defaultValue: 'از' },
    { name: 'price', label: 'قیمت (عدد بزرگ)', type: 'text', required: true },
    { name: 'unit', label: 'واحد', type: 'text', defaultValue: 'میلیون تومان در ماه' },
    { name: 'yearlyNote', label: 'یادداشت پرداخت سالانه', type: 'text' },
    { name: 'items', label: 'شامل (هر خط یکی)', type: 'textarea' },
    cta('primary', 'دکمه‌ی اصلی'), cta('secondary', 'دکمه‌ی دوم'),
  ],
}

/** Teams hero: pick a business type, see its org chart with Kuru teammates in the empty seats. */
export const TeamBuilderBlock: Block = {
  slug: 'teamBuilder', labels: { singular: 'هیروی تیم‌ساز', plural: 'هیروی تیم‌ساز' },
  fields: [
    { name: 'eyebrow', label: 'برچسب', type: 'text' },
    { name: 'heading', label: 'تیتر (هر خط یک سطر)', type: 'textarea', required: true },
    intro, cta('primary', 'دکمه‌ی اصلی'), cta('secondary', 'دکمه‌ی دوم'),
    { name: 'youLabel', label: 'برچسب «تو» در بالای چارت', type: 'text', defaultValue: 'تو' },
    {
      name: 'types', label: 'نوع کسب‌وکار', type: 'array', minRows: 1, maxRows: 5,
      fields: [
        { name: 'label', label: 'نام', type: 'text', required: true },
        { name: 'line', label: 'یک جمله', type: 'text' },
        {
          name: 'seats', label: 'جایگاه‌ها', type: 'array', minRows: 2, maxRows: 8,
          fields: [
            { name: 'role', label: 'نقش', type: 'text', required: true },
            { name: 'human', label: 'آدم (نه کورو)', type: 'checkbox' },
            character,
            { name: 'tint', label: 'رنگ (hex)', type: 'text' },
            { name: 'duty', label: 'کاری که می‌کند', type: 'text' },
          ],
        },
      ],
    },
  ],
}

/** Shared workspace: a credit pool with a per-member cap the visitor can move. */
export const TeamPoolBlock: Block = {
  slug: 'teamPool', labels: { singular: 'فضای تیمی (استخر اعتبار)', plural: 'فضای تیمی' },
  fields: [
    anchor, heading, intro,
    { name: 'facts', label: 'نکته‌ها (هر خط یکی)', type: 'textarea' },
    { name: 'poolLabel', label: 'عنوان کارت', type: 'text', defaultValue: 'استخر اعتبار مشترک' },
    {
      name: 'members', label: 'اعضا', type: 'array', minRows: 2, maxRows: 6,
      fields: [
        { name: 'name', label: 'نام', type: 'text', required: true },
        { name: 'avatar', label: 'آواتار', type: 'upload', relationTo: 'media' },
        { name: 'tint', label: 'رنگ (hex)', type: 'text' },
        { name: 'used', label: 'مصرف (٪ از سقف)', type: 'number', defaultValue: 40 },
        { name: 'cap', label: 'سقف (٪ از استخر)', type: 'number', defaultValue: 25 },
      ],
    },
  ],
}

/** Organization admin console demo: tabs for usage, members, models, security and the event log. App UI → avatars only. */
export const AdminConsoleBlock: Block = {
  slug: 'adminConsole', labels: { singular: 'کنسول مدیر سازمان (دمو)', plural: 'کنسول مدیر' },
  fields: [
    anchor, heading, intro,
    { name: 'orgName', label: 'نام سازمان در دمو', type: 'text', defaultValue: 'سازمان شما' },
    people,
    {
      name: 'tabs', label: 'تب‌ها', type: 'array', minRows: 2, maxRows: 6,
      fields: [
        { name: 'title', label: 'عنوان', type: 'text', required: true },
        { name: 'text', label: 'توضیح', type: 'textarea' },
        { name: 'kind', label: 'نوع پنل', type: 'select', required: true, options: ['work', 'usage', 'members', 'models', 'security', 'audit'].map((v) => ({ label: v, value: v })) },
        { name: 'rows', label: 'ردیف‌ها (هر خط یکی؛ «|» جداکننده)', type: 'textarea' },
        { name: 'extra', label: 'ردیف‌های دوم (هشدارها / خروجی‌ها؛ هر خط یکی)', type: 'textarea' },
      ],
    },
  ],
}

/** Enterprise hero: scattered per-person AI bills collapse into one organization card. */
export const OrgHeroBlock: Block = {
  slug: 'orgHero', labels: { singular: 'هیروی سازمانی (یک اشتراک)', plural: 'هیروی سازمانی' },
  fields: [
    { name: 'asSection', label: 'به‌عنوان سکشن (نه هیرو)', type: 'checkbox' },
    { name: 'eyebrow', label: 'برچسب', type: 'text' },
    { name: 'heading', label: 'تیتر (هر خط یک سطر)', type: 'textarea', required: true },
    intro, cta('primary', 'دکمه‌ی اصلی'), cta('secondary', 'دکمه‌ی دوم'),
    { name: 'beforeLabel', label: 'برچسب حالت قبل', type: 'text', defaultValue: 'هر نفر اشتراک جدا' },
    { name: 'afterLabel', label: 'برچسب حالت بعد', type: 'text', defaultValue: 'یک اشتراک سازمانی' },
    { name: 'members', label: 'اعضا (هر خط یک نام)', type: 'textarea' },
    people,
    { name: 'billLabel', label: 'متن صورت‌حساب جدا', type: 'text', defaultValue: 'صورت‌حساب جدا' },
    { name: 'orgTitle', label: 'عنوان کارت سازمان', type: 'text' },
    { name: 'orgLines', label: 'ردیف‌های کارت سازمان (هر خط «برچسب|مقدار»)', type: 'textarea' },
  ],
}

/** Enterprise hero: the company as one team — departments, each with its people and its Kuru teammate, handing work to each other. */
export const OrgPulseBlock: Block = {
  slug: 'orgPulse', labels: { singular: 'هیروی سازمانی (کل سازمان یک تیم)', plural: 'هیروی کل سازمان' },
  fields: [
    { name: 'eyebrow', label: 'برچسب', type: 'text' },
    { name: 'heading', label: 'تیتر (هر خط یک سطر)', type: 'textarea', required: true },
    intro, cta('primary', 'دکمه‌ی اصلی'), cta('secondary', 'دکمه‌ی دوم'),
    people,
    {
      name: 'pods', label: 'تیم‌ها (۴ تا)', type: 'array', minRows: 2, maxRows: 4,
      fields: [
        { name: 'name', label: 'نام تیم', type: 'text', required: true },
        { name: 'person', label: 'همکار (نام)', type: 'text' },
        { name: 'agent', label: 'هم‌تیمی کورو (نقش، مثل فروش)', type: 'text' },
        { name: 'status', label: 'وضعیت کوتاه', type: 'text' },
      ],
    },
    {
      name: 'handoffs', label: 'دست‌به‌دست‌ها', type: 'array', minRows: 1,
      fields: [
        { name: 'from', label: 'از تیم', type: 'text', required: true },
        { name: 'to', label: 'به تیم', type: 'text', required: true },
        { name: 'text', label: 'چه شد', type: 'text', required: true },
      ],
    },
  ],
}

/** Seats: add takes effect now, remove waits for the next renewal. */
export const SeatPlannerBlock: Block = {
  slug: 'seatPlanner', labels: { singular: 'برنامه‌ریز صندلی', plural: 'برنامه‌ریز صندلی' },
  fields: [
    anchor, heading, intro,
    { name: 'seats', label: 'تعداد صندلی اولیه', type: 'number', defaultValue: 8 },
    { name: 'roster', label: 'همکارها (هر خط: نام|نقش هم‌تیمی)', type: 'textarea', admin: { description: 'به ترتیب؛ صندلی‌های تازه هم از همین فهرست اسم می‌گیرند.' } },
    { name: 'addNote', label: 'پیام افزودن', type: 'text', defaultValue: 'صندلی تازه همین حالا فعال شد.' },
    { name: 'removeNote', label: 'پیام کاهش', type: 'text', defaultValue: 'این صندلی تا تمدید بعدی فعال می‌ماند.' },
    { name: 'facts', label: 'نکته‌ها (هر خط «عنوان|متن»)', type: 'textarea' },
  ],
}

/** Security review as questions and verified answers, set large. */
export const SecurityQaBlock: Block = {
  slug: 'securityQa', labels: { singular: 'سؤال‌های تیم امنیت', plural: 'سؤال‌های تیم امنیت' },
  fields: [
    anchor, heading, intro,
    { name: 'items', label: 'سؤال‌ها', type: 'array', minRows: 2, fields: [{ name: 'q', label: 'سؤال', type: 'text', required: true }, { name: 'a', label: 'جواب', type: 'textarea', required: true }, { name: 'tag', label: 'برچسب', type: 'text' }] },
  ],
}

/** Structure and workflow: a hierarchy tree beside the numbered flow of a typical cycle. */
export const OrgFlowBlock: Block = {
  slug: 'orgFlow', labels: { singular: 'ساختار و گردش کار', plural: 'ساختار و گردش کار' },
  fields: [
    anchor, heading, intro, people,
    { name: 'layout', label: 'چیدمان', type: 'select', defaultValue: 'tree', options: [{ label: 'درخت', value: 'tree' }, { label: 'حلقه‌ها (تیم‌ها)', value: 'rings' }, { label: 'لایه‌های دسترسی', value: 'layers' }, { label: 'واحدها و دست‌به‌دست (سازمانی)', value: 'units' }] },
    { name: 'treeTitle', label: 'عنوان سلسله‌مراتب', type: 'text' },
    { name: 'levels', label: 'سطح‌ها (از بالا)', type: 'array', minRows: 2, maxRows: 5, fields: [
      { name: 'role', label: 'نقش', type: 'text', required: true },
      { name: 'note', label: 'توضیح', type: 'text' },
      { name: 'nodes', label: 'اعضا (هر خط یک نام؛ «کورو:نام» برای هم‌تیمی)', type: 'textarea' },
    ] },
    { name: 'flowTitle', label: 'عنوان گردش کار', type: 'text' },
    { name: 'steps', label: 'قدم‌ها', type: 'array', minRows: 3, maxRows: 7, fields: [{ name: 'title', label: 'عنوان', type: 'text', required: true }, { name: 'text', label: 'متن', type: 'text' }] },
  ],
}

/** About: one large statement beside the story in two columns. */
export const AboutStoryBlock: Block = {
  slug: 'aboutStory', labels: { singular: 'داستان (درباره‌ی ما)', plural: 'داستان' },
  fields: [anchor, heading, { name: 'statement', label: 'جمله‌ی بزرگ', type: 'textarea', required: true }, { name: 'body', label: 'متن', type: 'richText' }],
}

/** People grid: photo, name, role. */
export const TeamGridBlock: Block = {
  slug: 'teamGrid', labels: { singular: 'تیم (آدم‌ها)', plural: 'تیم' },
  fields: [anchor, heading, intro, { name: 'members', label: 'اعضا', type: 'array', fields: [{ name: 'name', label: 'نام', type: 'text', required: true }, { name: 'role', label: 'سمت', type: 'text' }, { name: 'photo', label: 'عکس', type: 'upload', relationTo: 'media' }] }],
}

/** Company record: the registered facts as a certificate card, beside a short claim. */
export const CompanyFactsBlock: Block = {
  slug: 'companyFacts', labels: { singular: 'شناسنامه‌ی شرکت', plural: 'شناسنامه‌ی شرکت' },
  fields: [anchor, heading, intro,
    { name: 'cardTitle', label: 'عنوان کارت', type: 'text' },
    { name: 'facts', label: 'مشخصات ثبتی', type: 'array', fields: [{ name: 'label', label: 'عنوان', type: 'text', required: true }, { name: 'value', label: 'مقدار', type: 'text', required: true }] },
    { name: 'points', label: 'نکته‌ها', type: 'array', fields: [{ name: 'title', label: 'عنوان', type: 'text', required: true }, { name: 'text', label: 'متن', type: 'textarea' }] },
    { name: 'source', label: 'منبع (زیر کارت)', type: 'text' },
    { name: 'sourceLink', label: 'لینک منبع', type: 'text' },
  ],
}

export const GuideIndexBlock: Block = {
  slug: 'guideIndex', labels: { singular: 'فهرست راهنماها', plural: 'فهرست راهنماها' },
  fields: [
    anchor, heading, intro,
    { name: 'allLabel', label: 'برچسب «همه»', type: 'text', defaultValue: 'همه' },
    { name: 'featuredLabel', label: 'برچسب راهنمای ویژه', type: 'text', defaultValue: 'راهنمای پیشنهادی' },
    { name: 'readLabel', label: 'متن لینک', type: 'text', defaultValue: 'خواندن راهنما' },
    { name: 'teamLabel', label: 'برچسب تیم ({team} = نام تیم)', type: 'text', defaultValue: 'تیم {team}' },
  ],
}

export const pageBlocks = [OrgPulseBlock, GuideIndexBlock, PageHeroBlock, FeatureGridBlock, StepsBlock, ProseBlock, ContactBlock, UseCasesBlock, CtaBandBlock, AssistantRunBlock, LifeAreasBlock, PowersBlock, PersonalHeroBlock, DaylineBlock, RelayBlock, BeforeAfterBlock, ControlRoomBlock, PlanBandBlock, TeamBuilderBlock, TeamPoolBlock, AdminConsoleBlock, OrgHeroBlock, SeatPlannerBlock, SecurityQaBlock, OrgFlowBlock, AboutStoryBlock, TeamGridBlock, CompanyFactsBlock]
