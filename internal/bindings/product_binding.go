package bindings

import (
	"context"

	"vendera/internal/models"
	"vendera/internal/services"
)

type ProductBinding struct {
	ctx     context.Context
	service services.ProductService
}

func NewProductBinding(service services.ProductService) *ProductBinding {
	return &ProductBinding{service: service}
}

func (b *ProductBinding) startup(ctx context.Context) {
	b.ctx = ctx
}

func (b *ProductBinding) SearchProductByName(name string) ([]models.Product, error) {
	results, err := b.service.FindAllProductsMatchName(name)
	if err != nil {
		return nil, err
	}

	return results, nil
}
