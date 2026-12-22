import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => {
  const execute = vi.fn(async (_sql?: string, _params?: unknown[]) => ({ rowsAffected: 0 }))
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

const submittedStatements = () => {
  expect(mocks.invoke).toHaveBeenCalledOnce()
  const [, payload] = mocks.invoke.mock.calls[0] as unknown as [
    string,
    { statements: { sql: string; params: unknown[] }[] },
  ]
  return payload.statements
}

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
    expect(insert.params[15]).toBe(1)
  })

  it('writes an explicit unlock without changing the source fields', () => {
    const update = database.updateEntryStatement(entry.id, { isProtected: false })
    expect(update.sql).toContain('is_protected = ?')
    expect(update.params).toEqual(expect.arrayContaining([0, entry.id]))
  })

  it('includes the protection column in atomic bulk imports', async () => {
    await database.bulkInsertEntries([entry])

    const [sql, params] = mocks.execute.mock.calls.find(([statement]) =>
      String(statement).includes('INSERT INTO entries'),
    ) as unknown as [string, unknown[]]
    expect(sql).toContain('is_protected')
    expect(params).toHaveLength(19)
    expect(params[15]).toBe(1)
  })

  it('restores the persisted protection flag when loading entries', async () => {
    mocks.select.mockResolvedValueOnce([
      {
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
      },
    ])

    const [loaded] = await database.getEntries(entry.storyId)

    expect(loaded.isProtected).toBe(true)
  })

  it('unlocks protected rows only as part of an explicit branch deletion', async () => {
    await database.deleteBranch('branch-1')

    const statements = submittedStatements()
    const unlock = statements.findIndex((statement) =>
      statement.sql.includes('UPDATE entries SET is_protected = 0'),
    )
    const remove = statements.findIndex((statement) =>
      statement.sql.includes('DELETE FROM entries WHERE branch_id = ?'),
    )

    expect(unlock).toBeGreaterThanOrEqual(0)
    expect(remove).toBeGreaterThan(unlock)
  })

  it('unlocks protected rows only as part of an explicit story deletion', async () => {
    await database.deleteStory('story-1')

    const statements = submittedStatements()
    expect(statements[0]).toMatchObject({
      sql: 'UPDATE entries SET is_protected = 0 WHERE story_id = ?',
      params: ['story-1'],
    })
    expect(statements[1]).toMatchObject({
      sql: 'DELETE FROM stories WHERE id = ?',
      params: ['story-1'],
    })
  })
})
