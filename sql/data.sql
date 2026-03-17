-- ==============================================================================
-- DML: Data Manipulation Language (Datos Predefinidos)
-- ==============================================================================

-- Insertar Categorías Predefinidas
INSERT OR IGNORE INTO categories (name, is_system_defined)
VALUES ('Abarrotes', 1),
       ('Lácteos', 1),
       ('Limpieza', 1),
       ('Venta Rápida', 1); -- Categoría comodín

-- Insertar Productos de Ejemplo
INSERT OR IGNORE INTO products (sku, name, product_type, purchase_cost, retail_price, wholesale_price, stock,
                      is_inventory_tracked, category_id)
VALUES ('7501001234567', 'Leche Entera 1L', 'unit', 15.00, 22.00, 20.00, 50, 1, 2),
       ('7501009876543', 'Frijol Negro (Granel)', 'bulk', 20.00, 35.00, 30.00, 100.500, 1, 1),
       ('GEN-001', 'Bolsa Ecológica (No controla stock)', 'unit', 5.00, 15.00, 10.00, 0, 0, 4);

-- Insertar Sesión de Caja Inicial
INSERT OR IGNORE INTO cash_sessions (opened_at, opening_balance, status)
VALUES (datetime('now'), 500.00, 'open');
