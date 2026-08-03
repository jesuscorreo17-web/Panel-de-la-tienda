const ESTILOS = {
  Pendiente: "sp-badge-pendiente",
  Confirmado: "sp-badge-confirmado",
  Enviado: "sp-badge-enviado",
  Cancelado: "sp-badge-cancelado",
};

export default function EstadoBadge({ estado }) {
  const clase = ESTILOS[estado] || "sp-badge-pendiente";
  return (
    <span className={`sp-badge ${clase}`}>
      <span className="sp-badge-dot" />
      {estado}
    </span>
  );
}
