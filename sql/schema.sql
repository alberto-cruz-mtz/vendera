-- ==============================================================================
-- DDL: Data Definition Language
-- ==============================================================================

-- 1. Catálogo de Categorías
CREATE TABLE IF NOT EXISTS categories
(
    id                INTEGER PRIMARY KEY AUTOINCREMENT,
    name              TEXT    NOT NULL,
    is_system_defined INTEGER NOT NULL DEFAULT 0
);

-- 2. Catálogo de Productos
CREATE TABLE IF NOT EXISTS products
(
    id                   INTEGER PRIMARY KEY AUTOINCREMENT,
    sku                  TEXT    UNIQUE NOT NULL,
    name                 TEXT    NOT NULL,
    product_type         TEXT    NOT NULL CHECK (product_type IN ('unit', 'bulk', 'kit')),
    purchase_cost        REAL    NOT NULL DEFAULT 0.00,
    retail_price         REAL    NOT NULL DEFAULT 0.00,
    wholesale_price      REAL    NOT NULL DEFAULT 0.00,
    stock                REAL    NOT NULL DEFAULT 0.000, -- Permite decimales para productos a granel
    is_inventory_tracked INTEGER NOT NULL DEFAULT 1,
    category_id          INTEGER NOT NULL,
    FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE RESTRICT
);

-- 3. Control de Inventario (Kardex)
CREATE TABLE IF NOT EXISTS inventory_transactions
(
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id       INTEGER NOT NULL,
    transaction_type TEXT    NOT NULL CHECK (transaction_type IN ('entry', 'exit', 'adjustment')),
    quantity         REAL    NOT NULL, -- Positivo para entradas, negativo para salidas
    reference_info   TEXT,             -- Referencia (ej. "Compra Folio 123", "Ajuste por merma")
    created_at       TEXT    NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE RESTRICT
);

-- 4. Control de Caja (Apertura/Cierre)
CREATE TABLE IF NOT EXISTS cash_sessions
(
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    opened_at       TEXT NOT NULL DEFAULT (datetime('now')),
    closed_at       TEXT NULL,
    opening_balance REAL NOT NULL DEFAULT 0.00,
    closing_balance REAL NULL,
    status          TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed'))
);

-- 5. Movimientos de Caja (Ingresos/Egresos manuales)
CREATE TABLE IF NOT EXISTS cash_transactions
(
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    cash_session_id  INTEGER NOT NULL,
    transaction_type TEXT    NOT NULL CHECK (transaction_type IN ('income', 'expense')),
    amount           REAL    NOT NULL CHECK (amount > 0),
    description      TEXT    NOT NULL,
    created_at       TEXT    NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (cash_session_id) REFERENCES cash_sessions (id) ON DELETE CASCADE
);

-- 6. Cabecera de Ventas
CREATE TABLE IF NOT EXISTS sales
(
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    cash_session_id INTEGER NOT NULL,
    status          TEXT    NOT NULL DEFAULT 'completed' CHECK (status IN ('completed', 'canceled', 'returned')),
    total_amount    REAL    NOT NULL DEFAULT 0.00,
    created_at      TEXT    NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (cash_session_id) REFERENCES cash_sessions (id) ON DELETE RESTRICT
);

-- 7. Detalle de Ventas
CREATE TABLE IF NOT EXISTS sale_details
(
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    sale_id      INTEGER NOT NULL,
    product_id   INTEGER NULL,    -- NULL si es Venta Rápida / Producto Común
    product_name TEXT    NOT NULL, -- Copia del nombre del producto o descripción manual
    quantity     REAL    NOT NULL CHECK (quantity > 0),
    unit_price   REAL    NOT NULL CHECK (unit_price >= 0),
    subtotal     REAL    NOT NULL CHECK (subtotal >= 0),
    FOREIGN KEY (sale_id) REFERENCES sales (id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE SET NULL
);

-- 8. Cabecera de Devoluciones
CREATE TABLE IF NOT EXISTS returns
(
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    sale_id        INTEGER NOT NULL,
    total_refunded REAL    NOT NULL CHECK (total_refunded >= 0),
    reason         TEXT    NULL,
    created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (sale_id) REFERENCES sales (id) ON DELETE RESTRICT
);

-- 9. Detalle de Devoluciones
CREATE TABLE IF NOT EXISTS return_details
(
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    return_id      INTEGER NOT NULL,
    sale_detail_id INTEGER NOT NULL,
    quantity       REAL    NOT NULL CHECK (quantity > 0),
    refund_amount  REAL    NOT NULL CHECK (refund_amount >= 0),
    FOREIGN KEY (return_id) REFERENCES returns (id) ON DELETE CASCADE,
    FOREIGN KEY (sale_detail_id) REFERENCES sale_details (id) ON DELETE RESTRICT
);

-- Índices para optimizar consultas frecuentes
CREATE INDEX IF NOT EXISTS idx_products_sku ON products (sku);
CREATE INDEX IF NOT EXISTS idx_sales_created_at ON sales (created_at);
CREATE INDEX IF NOT EXISTS idx_inventory_product ON inventory_transactions (product_id);
