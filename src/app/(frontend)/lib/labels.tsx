'use client'
import { createContext, useContext } from 'react'
import { LABELS, type LabelKey } from '../../../labels/defaults'

type Data = Record<string, Record<string, string | null | undefined> | undefined>
const Ctx = createContext<Data>({})

export function LabelsProvider({ data, children }: { data: Data; children: React.ReactNode }) {
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>
}

/** t('common.approve') or t('teams.cap', { n: 40 }): the admin's text, else the default. */
export function useT() {
  const data = useContext(Ctx)
  return (key: LabelKey, vars?: Record<string, string | number>) => {
    const [g, k] = key.split('.') as [keyof typeof LABELS, string]
    const fb = (LABELS[g].keys as Record<string, string>)[k]
    const s = data[g]?.[k] || fb
    return vars ? s.replace(/\{(\w+)\}/g, (m, v) => (v in vars ? String(vars[v]) : m)) : s
  }
}
