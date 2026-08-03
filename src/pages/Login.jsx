import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errores, setErrores] = useState({});
  const [errorApi, setErrorApi] = useState("");
  const [cargando, setCargando] = useState(false);


  if (isAuthenticated) {
    const destino = location.state?.from?.pathname || "/productos";
    return <Navigate to={destino} replace />;
  }

  function validar() {
    const nuevosErrores = {};
    if (!username.trim()) nuevosErrores.username = "El usuario es obligatorio.";
    if (!password.trim()) nuevosErrores.password = "La contraseña es obligatoria.";
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorApi("");

    if (!validar()) return;

    setCargando(true);
    try {
      await login(username.trim(), password);
      const destino = location.state?.from?.pathname || "/productos";
      navigate(destino, { replace: true });
    } catch (err) {
      setErrorApi(err.message || "No fue posible iniciar sesión.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="sp-login">
      <div className="sp-login-brand">
        <span className="sp-brand-mark sp-brand-mark-lg">SP</span>
        <h1>ShopPanel</h1>
        <p>
          Panel de pedidos para tu catálogo de productos. Inicia sesión para
          consultar el listado, revisar el detalle de cada artículo y
          gestionar tus pedidos.
        </p>
      </div>

      <div className="sp-login-form-wrap">
        <form className="sp-login-form" onSubmit={handleSubmit} noValidate>
          <h2>Iniciar sesión</h2>
          <p className="sp-login-hint">
            Usuario de prueba: <code>emilys</code> · Contraseña: <code>emilyspass</code>
          </p>

          {errorApi && (
            <div className="sp-form-alert" role="alert">
              {errorApi}
            </div>
          )}

          <label className="sp-field">
            <span>Usuario</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="emilys"
              autoComplete="username"
            />
            {errores.username && <small className="sp-field-error">{errores.username}</small>}
          </label>

          <label className="sp-field">
            <span>Contraseña</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
            {errores.password && <small className="sp-field-error">{errores.password}</small>}
          </label>

          <button type="submit" className="sp-btn sp-btn-accent sp-btn-block" disabled={cargando}>
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </div>
  );
}
