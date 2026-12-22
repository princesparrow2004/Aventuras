//! Migration 050: protected source lore cannot be changed or deleted until unlocked.

#[cfg(test)]
mod tests {
    use crate::test_db::{memory_pool, run_migrations};
    use sqlx::{Row, SqlitePool};

    async fn upgraded() -> SqlitePool {
        let pool = memory_pool().await;
        run_migrations(&pool, 0, 49).await;
        sqlx::raw_sql(
            "INSERT INTO stories (id, title, created_at, updated_at)
               VALUES ('s1', 'Story', 0, 0);
             INSERT INTO entries
               (id, story_id, name, type, description, hidden_info, aliases, state,
                adventure_state, creative_state, injection, created_by, created_at, updated_at,
                lore_management_blacklisted)
               VALUES
               ('source', 's1', 'Imported Canon', 'concept', 'Original text.', NULL, '[]',
                '{\"type\":\"concept\"}', NULL, NULL,
                '{\"mode\":\"always\",\"keywords\":[],\"priority\":100}',
                'import', 1, 1, 0);",
        )
        .execute(&pool)
        .await
        .unwrap();
        run_migrations(&pool, 49, 50).await;
        pool
    }

    #[tokio::test]
    async fn defaults_existing_rows_to_unprotected() {
        let pool = upgraded().await;
        let protected: i64 = sqlx::query("SELECT is_protected FROM entries WHERE id = 'source'")
            .fetch_one(&pool)
            .await
            .unwrap()
            .get("is_protected");
        assert_eq!(protected, 0);
    }

    #[tokio::test]
    async fn blocks_content_updates_and_deletion_until_explicitly_unlocked() {
        let pool = upgraded().await;
        sqlx::query("UPDATE entries SET is_protected = 1 WHERE id = 'source'")
            .execute(&pool)
            .await
            .unwrap();

        assert!(
            sqlx::query("UPDATE entries SET description = 'Changed' WHERE id = 'source'")
                .execute(&pool)
                .await
                .is_err()
        );
        assert!(
            sqlx::query(
                "UPDATE entries SET is_protected = 0, description = 'Changed' WHERE id = 'source'",
            )
            .execute(&pool)
            .await
            .is_err()
        );
        assert!(
            sqlx::query("DELETE FROM entries WHERE id = 'source'")
                .execute(&pool)
                .await
                .is_err()
        );

        assert!(
            sqlx::query("UPDATE entries SET id = 'renamed' WHERE id = 'source'")
                .execute(&pool)
                .await
                .is_err()
        );

        assert!(
            sqlx::query(
                "INSERT OR REPLACE INTO entries
                   (id, story_id, name, type, description, created_at, updated_at)
                 VALUES ('source', 's1', 'Replaced Canon', 'concept', 'Changed', 1, 1)",
            )
            .execute(&pool)
            .await
            .is_err()
        );

        sqlx::query("UPDATE entries SET is_protected = 0 WHERE id = 'source'")
            .execute(&pool)
            .await
            .unwrap();
        sqlx::query("UPDATE entries SET description = 'Updated after unlock' WHERE id = 'source'")
            .execute(&pool)
            .await
            .unwrap();
        sqlx::query("DELETE FROM entries WHERE id = 'source'")
            .execute(&pool)
            .await
            .unwrap();
    }
}
