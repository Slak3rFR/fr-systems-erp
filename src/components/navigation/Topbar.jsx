import { LogOut, Moon, PanelLeft, Sun } from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";
import { useCompany } from "../../hooks/useCompany.js";
import { useTheme } from "../../hooks/useTheme.js";
import { IconButton } from "../ui/IconButton.jsx";

export function Topbar({ onOpenSidebar }) {
  const { user, logout } = useAuth();
  const {
    companies,
    activeCompanyId,
    activeCompany,
    setActiveCompanyId,
    isLoadingCompanies,
  } = useCompany();
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <IconButton
            className="lg:hidden"
            title="Abrir navegacion"
            onClick={onOpenSidebar}
          >
            <PanelLeft className="h-5 w-5" />
          </IconButton>
          <div>
            <p className="text-xs text-slate-500">Empresa activa</p>
            <select
              className="h-9 min-w-48 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              disabled={isLoadingCompanies || companies.length === 0}
              value={activeCompanyId}
              onChange={(event) => setActiveCompanyId(event.target.value)}
            >
              {companies.map((company) => (
                <option key={company.id} value={company.id}>
                  {company.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden text-right text-sm sm:block">
            <span className="block font-medium text-slate-900">
              {user?.displayName || user?.email}
            </span>
            <span className="block text-xs text-slate-500">
              {activeCompany?.role ?? "Sin rol"}
            </span>
          </span>
          <IconButton title="Cambiar tema" onClick={toggleTheme}>
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </IconButton>
          <IconButton title="Cerrar sesion" onClick={logout}>
            <LogOut className="h-5 w-5" />
          </IconButton>
        </div>
      </div>
    </header>
  );
}
