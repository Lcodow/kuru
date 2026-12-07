import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

/** Every CMS read on the site is cached under this tag; any edit in the admin refreshes it. */
export const CMS_TAG = 'cms'

async function bust() {
  try {
    const { revalidateTag } = await import('next/cache')
    revalidateTag(CMS_TAG, 'max')
  } catch {
    // outside a Next.js request (e.g. `pnpm seed`): nothing is cached yet
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc }) => { await bust(); return doc }
export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc }) => { await bust(); return doc }
export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc }) => { await bust(); return doc }

export const collectionHooks = { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] }
export const globalHooks = { afterChange: [revalidateGlobal] }
