package main

import (
	"context"
	"database/sql"
	"fmt"

	"vendera/internal/core"
)

// App struct
type App struct {
	ctx context.Context
	db  *sql.DB
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
	a.db = core.GetConnection()
}

func (a *App) shutdown(ctx context.Context) {
	if a.db != nil {
		a.db.Close()
		fmt.Println("Database connection closed.")
	}
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}
