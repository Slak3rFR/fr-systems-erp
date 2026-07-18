export async function getDashboardSummary(companyId) {
  return {
    companyId,
    metrics: [
      { label: "Ventas del mes", value: "$ 12.480.000", trend: "+18%" },
      { label: "Pedidos abiertos", value: "34", trend: "+6" },
      { label: "Clientes activos", value: "128", trend: "+9%" },
      { label: "Productos criticos", value: "7", trend: "-3" },
    ],
    salesByMonth: [
      { month: "Ene", ventas: 8200000 },
      { month: "Feb", ventas: 9600000 },
      { month: "Mar", ventas: 10400000 },
      { month: "Abr", ventas: 9900000 },
      { month: "May", ventas: 11200000 },
      { month: "Jun", ventas: 12480000 },
    ],
    recentActivity: [
      "Se genero una venta mayorista para Cliente Norte.",
      "Stock actualizado en 42 productos.",
      "Nuevo pedido pendiente de aprobacion.",
      "Usuario administrativo invitado al espacio.",
    ],
  };
}
