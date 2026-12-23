import { describe, expect, it } from 'vitest'
import { assertLorebookEntryWritable, isLorebookEntryProtected } from './protection'

describe('protected lorebook entries', () => {
  it('treats legacy entries without a protection flag as editable', () => {
    expect(isLorebookEntryProtected({})).toBe(false)
    expect(() => assertLorebookEntryWritable({ name: 'Old entry' }, 'update')).not.toThrow()
  })

  it('recognizes protected source entries', () => {
    expect(isLorebookEntryProtected({ isProtected: true })).toBe(true)
  })

  it.each(['update', 'delete', 'merge'] as const)(
    'rejects %s while preserving the original entry',
    (operation) => {
      const entry = { name: 'Imported kingdom', isProtected: true }
      expect(() => assertLorebookEntryWritable(entry, operation)).toThrow(
        'Cannot ' + operation + ' protected lorebook entry "Imported kingdom"',
      )
      expect(entry).toEqual({ name: 'Imported kingdom', isProtected: true })
    },
  )

  it('allows writes after the source is explicitly unlocked', () => {
    expect(() =>
      assertLorebookEntryWritable({ name: 'Imported kingdom', isProtected: false }, 'update'),
    ).not.toThrow()
  })
})
