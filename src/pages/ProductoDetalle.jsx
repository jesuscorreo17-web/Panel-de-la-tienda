import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import { usePedidos } from "../context/PedidosContext";
import { formatCOP } from "../utils/formatPrice";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function ProductoDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { agregarPedido } = usePedidos();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [noEncontrado, setNoEncontrado] = useState(false);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    let activo = true;

    async function cargar() {
      setCargando(true);
      setError("");
      setNoEncontrado(false);
      try {
        const data = await getProductById(id);
        if (activo) setProducto(data);
      } catch (err) {
        if (!activo) return;
        if (err.message === "PRODUCT_NOT_FOUND") {
          setNoEncontrado(true);
        } else {
          setError(err.message || "Ocurrió un error al cargar el producto.");
        }
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargar();
    return () => {
      activo = false;
    };
  }, [id]);

  function handleAgregarPedido() {
    agregarPedido(producto);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2500);
  }

  if (cargando) return <LoadingSpinner mensaje="Cargando producto..." />;

  if (noEncontrado) {
    return (
      <div className="sp-page">
        <ErrorMessage mensaje={`No existe ningún producto con el id "${id}".`} />
        <Link to="/productos" className="sp-btn sp-btn-outline">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="sp-page">
        <ErrorMessage mensaje={error} onRetry={() => navigate(0)} />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <Link to="/productos" className="sp-back-link">← Volver al catálogo</Link>

      <div className="sp-detail">
        <div className="sp-detail-img">
          <img src={producto.thumbnail} alt={producto.title} />
        </div>
        <div className="sp-detail-info">
          <span className="sp-detail-category">{producto.category}</span>
          <h1>{producto.title}</h1>
          <p className="sp-detail-desc">{producto.description}</p>
          <div className="sp-detail-meta">
            <span className="sp-price sp-price-lg">{formatCOP(producto.price)}</span>
            {producto.rating && (
              <span className="sp-rating">★ {producto.rating}</span>
            )}
            {typeof producto.stock === "number" && (
              <span className="sp-stock">{producto.stock} disponibles</span>
            )}
          </div>

          {agregado && (
            <div className="sp-toast sp-toast-inline">
              Producto agregado a tus pedidos como Pendiente.
            </div>
          )}

          <button type="button" className="sp-btn sp-btn-accent" onClick={handleAgregarPedido}>
            Agregar a pedidos
          </button>
        </div>
      </div>
    </div>
  );
}
