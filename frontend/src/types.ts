export interface Product {
  id: string;
  barcode: string;
  name: string;
  type: string;
  cost: number;
  price: number;
  wholesalePrice: number;
  stock: number;
  requiredInventory: boolean;
  category: string;
}
