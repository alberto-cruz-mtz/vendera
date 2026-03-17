import { findMockProductByName, type Product } from "./mock-data";

/** Normaliza el término de búsqueda para comparación case-insensitive. */
export function normalizeSearchTerm(term: string): string {
  return term.trim().toUpperCase();
}

/**
 * Busca productos por nombre, normalizando el término antes de la consulta.
 * Retorna un arreglo vacío si el término está en blanco.
 */
export async function searchProductsByName(term: string): Promise<Product[]> {
  const normalizedTerm = normalizeSearchTerm(term);
  if (!normalizedTerm) return [];
  return findMockProductByName(normalizedTerm);
}

/** Determina si un índice de fila es válido dentro de la lista de productos. */
export function isValidProductIndex(
  index: number,
  products: Product[],
): boolean {
  return index >= 0 && index < products.length;
}

/** Calcula el siguiente índice al navegar hacia abajo (ArrowDown). */
export function nextIndex(current: number, total: number): number {
  return current < total - 1 ? current + 1 : current;
}

/** Calcula el siguiente índice al navegar hacia arriba (ArrowUp). */
export function previousIndex(current: number): number {
  return current > 0 ? current - 1 : current;
}
