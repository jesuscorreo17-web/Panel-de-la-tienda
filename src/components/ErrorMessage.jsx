export default function ErrorMessage({ mensaje, onRetry }) {
  return (
    <div className="sp-error" role="alert">
      <span className="sp-error-icon">!</span>
      <p>{mensaje}</p>
      {onRetry && (
        <button type="button" className="sp-btn sp-btn-outline" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}
