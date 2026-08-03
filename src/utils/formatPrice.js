// utils/formatPrice.js
// DummyJSON devuelve los precios en dólares (ej: 12.99). Como ShopPanel
// simula una tienda para el mercado colombiano, convertimos a pesos (COP)
// con una tasa de referencia y lo formateamos con separador de miles "es-CO".
//
// La tasa es aproximada y solo para fines de la simulación: no se consulta
// una API de cambio real porque el precio en sí ya es un dato de prueba.

export const TASA_USD_COP = 4000;

const formateador = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

/**
 * Convierte un precio en USD (como viene de DummyJSON) a pesos colombianos
 * formateados, ej: 12.99 -> "$ 51.960".
 * @param {number} precioUSD
 */
export function formatCOP(precioUSD) {
  const precioEnPesos = precioUSD * TASA_USD_COP;
  return formateador.format(precioEnPesos);
}
