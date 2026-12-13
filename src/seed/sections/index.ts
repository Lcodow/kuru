import type { SectionSeed } from '../types'
import hero from './hero'
import message from './message'
import aiAccount from './aiAccount'
import manyBots from './manyBots'
import jobs from './jobs'
import pricing from './pricing'
import guides from './guides'
import faq from './faq'
import footer from './footer'
import { mobileAsk, mobileApprove } from './mobile'

/** Home-page order. */
/** Desktop-only sections: on a phone their place is taken by the mobile sections beside them. */
const desktop = (seed: SectionSeed): SectionSeed => async (ctx) => { const b = await seed(ctx); return b && { ...b, device: 'desktop' } }

export const sections: [string, SectionSeed][] = [['hero', hero], ['mobileAsk', mobileAsk], ['message', desktop(message)], ['aiAccount', aiAccount], ['manyBots', manyBots], ['mobileApprove', mobileApprove], ['jobs', desktop(jobs)], ['pricing', pricing], ['guides', desktop(guides)], ['faq', faq], ['footer', footer]]
