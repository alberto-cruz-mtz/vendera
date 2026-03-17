package models

type Category struct {
	ID              int    `json:"id"`
	Name            string `json:"name"`
	IsSystemDefined bool   `json:"-"`
}
