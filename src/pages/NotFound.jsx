import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NotFound() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="sp-notfound">
      <span className="sp-notfound-code">404</span>
      <h1>Esta página no existe</h1>
      <p>La ruta que intentas visitar no está disponible en ShopPanel.</p>
      <Link to={isAuthenticated ? "/productos" : "/login"} className="sp-btn sp-btn-accent">
        {isAuthenticated ? "Ir al catálogo" : "Ir al inicio de sesión"}
      </Link>
    </div>
  );
}
