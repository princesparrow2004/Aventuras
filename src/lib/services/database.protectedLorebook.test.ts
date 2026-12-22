import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => {
  const execute = vi.fn(async () => ({ rowsAffected: 0 }))
  const select = vi.fn(async () => [] as any[])
  const close = vi.fn(async () => {})
  const connection = { execute, select, close }
  const load = vi.fn(async () => connection)
  const invoke = vi.fn(async () => [] as number[])
  return { execute, select, close, load, invoke }
})

vi.mock('@tauri-apps/plugin-sql', () => ({
  default: { load: mocks.load },
}))

vi.mock('@tauri-apps/api/core', () => ({
  invoke: mocks.invoke,
}))

import { database } from './database'
import type { Entry } from '#lib/types/index.ts'

const entry = { 
  id: 'source-1',
  storyId: 'story-1',
  name: 'Imported Canon',
  type: 'concept',
  description: 'Source text.',
  hiddenInfo: null,
  aliases: [],
  state: { type: 'concept', revealed: false, comprehensionLevel: 'unknown', relatedEntries: [] },
  adventureState: null,
  creativeState: null,
  injection: { mode: 'always', keywords: [], priority: 100 },
  createdBy: 'import',
  createdAt: 1,
  updatedAt: 1,
  loreManagementBlacklisted: false,
  isProtected: true,
  branchId: null,
} as Entry

describe('protected lorebook persistence', () => {
  beforeEach(async () => {
    await database.close()
    vi.clearAllMocks()
  })

  afterEach(async () => {
    await database.close()
  })

  it('writes the protection flag when inserting an entry', () => {
    const insert = database.addEntryStatement(entry)
    expect(insert.sql).toContain('is_protected')
    expect(insert.params).toContain(1)
  })

  it('writes an explicit unlock without changing the source fields', () => {
    const update = database.updateEntryStatement(entry.id, { isProtected: false })
    expect(update.sql).toContain('is_protected = ?')
    expect(update.params).toEqual(expect.arrayContaining([0, entry.id]))
  })

  it('restores the persisted protection flag when loading entries', async () => {
    mocks.select.mockResolvedValueOnce([{
      id: entry.id,
      story_id: entry.storyId,
      name: entry.name,
      type: entry.type,
      description: entry.description,
      hidden_info: null,
      aliases: '[]',
      state: JSON.stringify(entry.state),
      adventure_state: null,
      creative_state: null,
      injection: JSON.stringify(entry.injection),
      created_by: 'import',
      created_at: 1,
      updated_at: 1,
      lore_management_blacklisted: 0,
      is_protected: 1,
      branch_id: null,
      overrides_id: null,
      deleted: 0,
    }])

    const [loaded] = await database.getEntries(entry.storyId)

    expect(loaded.isProtected).toBe(true)
  })
})
