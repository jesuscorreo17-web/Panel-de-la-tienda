import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import { usePedidos } from "../context/PedidosContext";
import ProductCard from "../components/ProductCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [confirmacion, setConfirmacion] = useState("");

  const { agregarPedido } = usePedidos();

  async function cargarProductos(termino = "") {
    setCargando(true);
    setError("");
    try {
      const data = await getProducts(termino);
      setProductos(data);
    } catch (err) {
      setError(err.message || "Ocurrió un error al cargar los productos.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarProductos();
  }, []);

  function handleBuscar(e) {
    e.preventDefault();
    cargarProductos(busqueda.trim());
  }

  function handleAgregarPedido(producto) {
    agregarPedido(producto);
    setConfirmacion(`"${producto.title}" se agregó a tus pedidos como Pendiente.`);
    setTimeout(() => setConfirmacion(""), 2500);
  }

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1>Catálogo de productos</h1>
          <p className="sp-muted">Explora los productos disponibles y arma tus pedidos.</p>
        </div>

        <form className="sp-search" onSubmit={handleBuscar}>
          <input
            type="search"
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <button type="submit" className="sp-btn sp-btn-outline">Buscar</button>
        </form>
      </div>

      {confirmacion && <div className="sp-toast">{confirmacion}</div>}

      {cargando && <LoadingSpinner mensaje="Cargando productos..." />}

      {!cargando && error && (
        <ErrorMessage mensaje={error} onRetry={() => cargarProductos(busqueda)} />
      )}

      {!cargando && !error && productos.length === 0 && (
        <p className="sp-empty">No se encontraron productos para tu búsqueda.</p>
      )}

      {!cargando && !error && productos.length > 0 && (
        <div className="sp-grid">
          {productos.map((producto) => (
            <ProductCard
              key={producto.id}
              producto={producto}
              onAgregarPedido={handleAgregarPedido}
            />
          ))}
        </div>
      )}
    </div>
  );
}
