import type { Entry } from '#lib/types/index.ts'

/** Protected source entries remain readable, but are never writable by lore management. */
export function isLorebookEntryProtected(entry: Pick<Entry, 'isProtected'>): boolean {
  return entry.isProtected === true
}

/** Reject any attempt to change or remove protected source material. */
export function assertLorebookEntryWritable(
  entry: Pick<Entry, 'name' | 'isProtected'>,
  operation: 'update' | 'delete' | 'merge',
): void {
  if (isLorebookEntryProtected(entry)) {
    throw new Error(
      `Cannot ${operation} protected lorebook entry "${entry.name}". Unlock imported lore first.`,
    )
  }
}
