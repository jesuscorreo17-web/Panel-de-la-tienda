export default function LoadingSpinner({ mensaje = "Cargando..." }) {
  return (
    <div className="sp-loading">
      <div className="sp-spinner" role="status" aria-label="Cargando" />
      <p>{mensaje}</p>
    </div>
  );
}
