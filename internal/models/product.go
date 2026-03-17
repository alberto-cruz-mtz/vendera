package models

type Product struct {
	ID                 string   `json:"id"`
	Barcode            string   `json:"barcode"`
	Name               string   `json:"name"`
	ProductType        string   `json:"type"`
	PurchaseCost       float64  `json:"cost"`
	RetailPrice        float64  `json:"price"`
	WholesalePrice     float64  `json:"wholesalePrice"`
	Stock              float32  `json:"stock"`
	IsInventoryTracked bool     `json:"requiredInventory"`
	Category           Category `json:"category"`
}
