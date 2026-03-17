package sql

import _ "embed"

//go:embed schema.sql
var SchemaSQL string

//go:embed data.sql
var DataSQL string
