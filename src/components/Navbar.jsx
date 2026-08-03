import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePedidos } from "../context/PedidosContext";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { pedidos } = usePedidos();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  if (!isAuthenticated) return null;

  return (
    <header className="sp-navbar">
      <div className="sp-navbar-inner">
        <NavLink to="/productos" className="sp-brand">
          <span className="sp-brand-mark">SP</span>
          ShopPanel
        </NavLink>

        <nav className="sp-nav-links">
          <NavLink
            to="/productos"
            className={({ isActive }) => `sp-nav-link ${isActive ? "active" : ""}`}
          >
            Productos
          </NavLink>
          <NavLink
            to="/pedidos"
            className={({ isActive }) => `sp-nav-link ${isActive ? "active" : ""}`}
          >
            Pedidos
            {pedidos.length > 0 && <span className="sp-nav-count">{pedidos.length}</span>}
          </NavLink>
        </nav>

        <div className="sp-navbar-user">
          <img src={user.image} alt={user.username} className="sp-avatar" />
          <span className="sp-username">{user.firstName} {user.lastName}</span>
          <button type="button" className="sp-btn sp-btn-ghost" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
}
