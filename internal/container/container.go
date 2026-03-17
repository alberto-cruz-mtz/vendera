package container

import (
	"vendera/internal/bindings"
	"vendera/internal/core"
	"vendera/internal/repository"
	"vendera/internal/services"
)

type Container struct {
	ProductBinding *bindings.ProductBinding
}

func New() *Container {
	db := core.GetConnection()

	productRepository := repository.NewProductRepository(db)
	productService := services.NewProductService(productRepository)

	return &Container{
		ProductBinding: bindings.NewProductBinding(productService),
	}
}
