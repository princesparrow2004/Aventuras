-- Keep imported source lore readable while preventing edits and deletion until explicitly unlocked.
ALTER TABLE entries ADD COLUMN is_protected INTEGER NOT NULL DEFAULT 0;

CREATE TRIGGER protect_lorebook_entry_update
BEFORE UPDATE ON entries
WHEN OLD.is_protected = 1 AND (
  NEW.id IS NOT OLD.id OR
  NEW.story_id IS NOT OLD.story_id OR
  NEW.name IS NOT OLD.name OR
  NEW.type IS NOT OLD.type OR
  NEW.description IS NOT OLD.description OR
  NEW.hidden_info IS NOT OLD.hidden_info OR
  NEW.aliases IS NOT OLD.aliases OR
  NEW.state IS NOT OLD.state OR
  NEW.adventure_state IS NOT OLD.adventure_state OR
  NEW.creative_state IS NOT OLD.creative_state OR
  NEW.injection IS NOT OLD.injection OR
  NEW.created_by IS NOT OLD.created_by OR
  NEW.created_at IS NOT OLD.created_at OR
  NEW.lore_management_blacklisted IS NOT OLD.lore_management_blacklisted OR
  NEW.branch_id IS NOT OLD.branch_id OR
  NEW.overrides_id IS NOT OLD.overrides_id OR
  NEW.deleted IS NOT OLD.deleted
)
BEGIN
  SELECT RAISE(ABORT, 'Lorebook entry is protected');
END;

CREATE TRIGGER protect_lorebook_entry_replace
BEFORE INSERT ON entries
WHEN EXISTS (SELECT 1 FROM entries WHERE id = NEW.id AND is_protected = 1)
BEGIN
  SELECT RAISE(ABORT, 'Lorebook entry is protected');
END;

CREATE TRIGGER protect_lorebook_entry_delete
BEFORE DELETE ON entries
WHEN OLD.is_protected = 1
BEGIN
  SELECT RAISE(ABORT, 'Lorebook entry is protected');
END;
