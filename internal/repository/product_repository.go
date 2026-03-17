package repository

import (
	"database/sql"
	"fmt"

	"vendera/internal/models"
)

type ProductRepository interface {
	FindAllProductsMatchName(name string) ([]models.Product, error)
}

type sqliteProductRepository struct {
	db *sql.DB
}

func NewProductRepository(db *sql.DB) ProductRepository {
	return &sqliteProductRepository{db: db}
}

func (repository *sqliteProductRepository) FindAllProductsMatchName(name string) ([]models.Product, error) {
	if repository.db == nil {
		return nil, fmt.Errorf("database connection is not initialized")
	}

	query := `SELECT 
				p.id, p.sku, p.name, p.product_type, p.purchase_cost,
				p.retail_price, p.wholesale_price, p.stock,
				p.is_inventory_tracked,p.category_id,categories.name
			FROM products p
			INNER JOIN categories ON categories.id = p.category_id
			WHERE p.name LIKE ?`

	searchTerm := "%" + name + "%"

	rows, err := repository.db.Query(query, searchTerm)
	if err != nil {
		return nil, fmt.Errorf("failed to execute query: %v", err)
	}

	defer func(rows *sql.Rows) {
		err := rows.Close()
		if err != nil {
			
		}
	}(rows)

	var product models.Product
	var products []models.Product

	for rows.Next() {
		if err := rows.Scan(
			&product.ID,
			&product.Barcode,
			&product.Name,
			&product.ProductType,
			&product.PurchaseCost,
			&product.RetailPrice,
			&product.WholesalePrice,
			&product.Stock,
			&product.IsInventoryTracked,
			&product.Category.ID,
			&product.Category.Name,
		); err != nil {
			return nil, fmt.Errorf("failed to scan row: %v", err)
		}
		products = append(products, product)
	}

	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("error iterating over rows: %v", err)
	}

	return products, nil
}
