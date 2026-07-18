import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout.jsx";
import { AuthLayout } from "../layouts/AuthLayout.jsx";
import { DashboardPage } from "../pages/DashboardPage.jsx";
import { LoginPage } from "../pages/LoginPage.jsx";
import { PlaceholderPage } from "../pages/PlaceholderPage.jsx";
import { ProtectedRoute } from "./ProtectedRoute.jsx";

export const router = createBrowserRouter([
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [{ path: "login", element: <LoginPage /> }],
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "empresas", element: <PlaceholderPage title="Empresas" /> },
      { path: "usuarios", element: <PlaceholderPage title="Usuarios y roles" /> },
      { path: "productos", element: <PlaceholderPage title="Productos" /> },
      { path: "ventas", element: <PlaceholderPage title="Ventas" /> },
      { path: "pedidos", element: <PlaceholderPage title="Pedidos" /> },
      { path: "clientes", element: <PlaceholderPage title="Clientes" /> },
      { path: "reportes", element: <PlaceholderPage title="Reportes" /> },
      { path: "configuracion", element: <PlaceholderPage title="Configuracion" /> },
    ],
  },
]);
