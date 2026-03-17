package services

import (
	"fmt"

	"vendera/internal/models"
	"vendera/internal/repository"
)

type ProductService interface {
	FindAllProductsMatchName(name string) ([]models.Product, error)
}

type productServiceImpl struct {
	repository repository.ProductRepository
}

func NewProductService(repository repository.ProductRepository) ProductService {
	return &productServiceImpl{
		repository: repository,
	}
}

func (service *productServiceImpl) FindAllProductsMatchName(name string) ([]models.Product, error) {
	matchingProducts, err := service.repository.FindAllProductsMatchName(name)
	if err != nil {
		return nil, fmt.Errorf("failed to find products matching name '%s': %w", name, err)
	}

	return matchingProducts, nil
}
