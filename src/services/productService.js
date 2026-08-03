const BASE_URL = "https://dummyjson.com";

/**
 * Obtiene el listado de productos.
 * @param {string} [query] término de búsqueda opcional
 */
export async function getProducts(query = "") {
  const url = query
    ? `${BASE_URL}/products/search?q=${encodeURIComponent(query)}`
    : `${BASE_URL}/products?limit=24`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("No fue posible cargar los productos. Intenta nuevamente.");
  }

  const data = await response.json();
  return data.products || [];
}

/**
 * Obtiene el detalle de un producto por id.
 * @param {string|number} id
 */
export async function getProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);

  if (response.status === 404) {
    throw new Error("PRODUCT_NOT_FOUND");
  }

  if (!response.ok) {
    throw new Error("No fue posible cargar el producto. Intenta nuevamente.");
  }

  return response.json();
}
