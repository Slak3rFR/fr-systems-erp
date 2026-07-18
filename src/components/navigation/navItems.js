import {
  BarChart3,
  Boxes,
  Building2,
  ClipboardList,
  LayoutDashboard,
  Settings,
  ShoppingCart,
  Users,
  UserSquare2,
} from "lucide-react";

export const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Empresas", path: "/empresas", icon: Building2 },
  { label: "Usuarios", path: "/usuarios", icon: Users },
  { label: "Productos", path: "/productos", icon: Boxes },
  { label: "Ventas", path: "/ventas", icon: ShoppingCart },
  { label: "Pedidos", path: "/pedidos", icon: ClipboardList },
  { label: "Clientes", path: "/clientes", icon: UserSquare2 },
  { label: "Reportes", path: "/reportes", icon: BarChart3 },
  { label: "Configuracion", path: "/configuracion", icon: Settings },
];
