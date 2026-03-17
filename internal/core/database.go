package core

import (
	"database/sql"
	"fmt"
	"log"

	structure "vendera/sql"

	_ "embed"

	_ "modernc.org/sqlite"
)

var db *sql.DB

// GetConnection returns the singleton database connection.
// On the first call, it opens the database, enables foreign keys,
// and runs any pending migrations (schema + seed data) exactly once.
func GetConnection() *sql.DB {
	if db != nil {
		return db
	}

	var err error

	db, err = sql.Open("sqlite", "./my.db?_pragma=foreign_keys(1)")
	if err != nil {
		log.Fatal("Error opening database:", err)
	}

	if err = db.Ping(); err != nil {
		log.Fatal("Error connecting to database:", err)
	}

	fmt.Println("Database connection established.")

	if err = runMigrations(db); err != nil {
		log.Fatal("Error running migrations:", err)
	}

	return db
}

// runMigrations creates the migrations table if it does not exist and
// executes each pending migration exactly once, recording it afterwards.
func runMigrations(db *sql.DB) error {
	if err := createMigrationsTable(db); err != nil {
		return err
	}

	migrations := []struct {
		name string
		sql  string
	}{
		{"schema", structure.SchemaSQL},
		{"seed_data", structure.DataSQL},
	}

	for _, m := range migrations {
		applied, err := isMigrationApplied(db, m.name)
		if err != nil {
			return fmt.Errorf("checking migration %q: %w", m.name, err)
		}

		if applied {
			fmt.Printf("Migration %q already applied, skipping.\n", m.name)
			continue
		}

		if _, err = db.Exec(m.sql); err != nil {
			return fmt.Errorf("executing migration %q: %w", m.name, err)
		}

		if err = recordMigration(db, m.name); err != nil {
			return fmt.Errorf("recording migration %q: %w", m.name, err)
		}

		fmt.Printf("Migration %q applied successfully.\n", m.name)
	}

	return nil
}

// createMigrationsTable ensures the tracking table exists.
func createMigrationsTable(db *sql.DB) error {
	const query = `
		CREATE TABLE IF NOT EXISTS migrations (
			id         INTEGER PRIMARY KEY AUTOINCREMENT,
			name       TEXT    NOT NULL UNIQUE,
			applied_at TEXT    NOT NULL DEFAULT (datetime('now'))
		)`
	_, err := db.Exec(query)
	return err
}

// isMigrationApplied returns true if the migration with the given name
// has already been recorded in the migrations table.
func isMigrationApplied(db *sql.DB, name string) (bool, error) {
	var count int
	err := db.QueryRow("SELECT COUNT(*) FROM migrations WHERE name = ?", name).Scan(&count)
	if err != nil {
		return false, err
	}
	return count > 0, nil
}

// recordMigration marks a migration as applied.
func recordMigration(db *sql.DB, name string) error {
	_, err := db.Exec("INSERT INTO migrations (name) VALUES (?)", name)
	return err
}
