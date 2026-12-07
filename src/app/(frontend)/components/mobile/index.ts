import type { ComponentType } from 'react'
import type { SectionProps } from '../../lib/data'
import MobileHero from './MobileHero'
import MobileFeatures from './MobileFeatures'
import MobileAsk from './MobileAsk'
import MobileModels from './MobileModels'
import MobileApprove from './MobileApprove'
import MobileInstall from './MobileInstall'
import MobilePricing from './MobilePricing'
import MobileRun from './MobileRun'
import MobileDay from './MobileDay'
import MobileLife from './MobileLife'
import MobileControl from './MobileControl'

/**
 * Sections with a phone design of their own. Any block not listed renders its responsive desktop
 * component inside the mobile shell (styles/mobile.css adapts those under .m-site).
 */
export const mobileSections: Record<string, ComponentType<SectionProps>> = {
  hero: MobileHero,
  manyBots: MobileFeatures,
  mobileAsk: MobileAsk,
  aiAccount: MobileModels,
  mobileApprove: MobileApprove,
  mobileInstall: MobileInstall,
  pricing: MobilePricing,
  assistantRun: MobileRun,
  dayline: MobileDay,
  lifeAreas: MobileLife,
  controlRoom: MobileControl,
}
