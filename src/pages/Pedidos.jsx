import { Link } from "react-router-dom";
import { ESTADOS_PEDIDO, usePedidos } from "../context/PedidosContext";
import EstadoBadge from "../components/EstadoBadge";
import { formatCOP } from "../utils/formatPrice";

export default function Pedidos() {
  const { pedidos, cambiarEstadoPedido, eliminarPedido } = usePedidos();

  if (pedidos.length === 0) {
    return (
      <div className="sp-page">
        <h1>Mis pedidos</h1>
        <div className="sp-empty-state">
          <p>Todavía no has agregado ningún pedido.</p>
          <Link to="/productos" className="sp-btn sp-btn-accent">
            Ver catálogo de productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1>Mis pedidos</h1>
          <p className="sp-muted">
            {pedidos.length} {pedidos.length === 1 ? "pedido registrado" : "pedidos registrados"}
          </p>
        </div>
      </div>

      <ul className="sp-order-list">
        {pedidos.map((pedido) => (
          <li key={pedido.id} className={`sp-order-item sp-order-${pedido.estado.toLowerCase()}`}>
            <img src={pedido.imagen} alt={pedido.nombre} className="sp-order-img" />

            <div className="sp-order-info">
              <Link to={`/productos/${pedido.productId}`} className="sp-order-title">
                {pedido.nombre}
              </Link>
              <span className="sp-price">{formatCOP(pedido.precio)}</span>
            </div>

            <EstadoBadge estado={pedido.estado} />

            <div className="sp-order-actions">
              <label className="sp-select-label">
                <span>Cambiar estado</span>
                <select
                  value={pedido.estado}
                  onChange={(e) => cambiarEstadoPedido(pedido.id, e.target.value)}
                >
                  {ESTADOS_PEDIDO.map((estado) => (
                    <option key={estado} value={estado}>{estado}</option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                className="sp-btn sp-btn-ghost sp-btn-sm"
                onClick={() => eliminarPedido(pedido.id)}
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
