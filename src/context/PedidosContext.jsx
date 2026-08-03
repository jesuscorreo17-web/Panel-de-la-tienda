// context/PedidosContext.jsx
// Maneja globalmente los pedidos simulados: creación, consulta y cambio de
// estado. Se persiste en localStorage para que no desaparezcan al refrescar.
// No existe backend real: toda la "base de datos" vive en el navegador.

import { createContext, useContext, useEffect, useState } from "react";

const PedidosContext = createContext(null);

const STORAGE_KEY = "shoppanel_pedidos";

export const ESTADOS_PEDIDO = ["Pendiente", "Confirmado", "Enviado", "Cancelado"];

export function PedidosProvider({ children }) {
  const [pedidos, setPedidos] = useState([]);

  // Cargar pedidos guardados al iniciar la app.
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setPedidos(JSON.parse(saved));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  // Cada vez que la lista de pedidos cambia, se sincroniza con localStorage.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pedidos));
  }, [pedidos]);

  function agregarPedido(producto) {
    const nuevoPedido = {
      id: `${producto.id}-${Date.now()}`,
      productId: producto.id,
      nombre: producto.title,
      imagen: producto.thumbnail || producto.images?.[0],
      precio: producto.price,
      estado: "Pendiente",
      creadoEn: new Date().toISOString(),
    };
    setPedidos((prev) => [nuevoPedido, ...prev]);
    return nuevoPedido;
  }

  function cambiarEstadoPedido(pedidoId, nuevoEstado) {
    setPedidos((prev) =>
      prev.map((p) => (p.id === pedidoId ? { ...p, estado: nuevoEstado } : p))
    );
  }

  function eliminarPedido(pedidoId) {
    setPedidos((prev) => prev.filter((p) => p.id !== pedidoId));
  }

  function limpiarPedidos() {
    setPedidos([]);
  }

  const value = {
    pedidos,
    agregarPedido,
    cambiarEstadoPedido,
    eliminarPedido,
    limpiarPedidos,
  };

  return (
    <PedidosContext.Provider value={value}>{children}</PedidosContext.Provider>
  );
}

export function usePedidos() {
  const context = useContext(PedidosContext);
  if (!context) {
    throw new Error("usePedidos debe usarse dentro de un <PedidosProvider>");
  }
  return context;
}
