import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "./LoadingSpinner";

export default function ProtectedRoute() {
  const { isAuthenticated, loadingSession } = useAuth();
  const location = useLocation();

  if (loadingSession) {
    // Evita un "flash" hacia /login mientras se lee la sesión guardada.
    return <LoadingSpinner mensaje="Verificando sesión..." />;
  }

  if (!isAuthenticated) {

    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
