import { Link } from "react-router-dom";
import { formatCOP } from "../utils/formatPrice";

export default function ProductCard({ producto, onAgregarPedido }) {
  const { id, title, description, price, thumbnail } = producto;

  return (
    <div className="sp-card">
      <div className="sp-card-img-wrap">
        <img src={thumbnail} alt={title} loading="lazy" />
      </div>
      <div className="sp-card-body">
        <h3 className="sp-card-title">{title}</h3>
        <p className="sp-card-desc">{description}</p>
        <div className="sp-card-footer">
          <span className="sp-price">{formatCOP(price)}</span>
          <div className="sp-card-actions">
            <Link to={`/productos/${id}`} className="sp-btn sp-btn-outline">
              Ver detalle
            </Link>
            <button
              type="button"
              className="sp-btn sp-btn-accent"
              onClick={() => onAgregarPedido(producto)}
            >
              Pedir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
