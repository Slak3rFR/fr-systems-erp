import { NavLink } from "react-router-dom";
import { Layers3, X } from "lucide-react";
import { navItems } from "./navItems.js";
import { IconButton } from "../ui/IconButton.jsx";

function SidebarContent({ onNavigate }) {
  return (
    <>
      <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-600 text-white">
          <Layers3 className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-950">FR Systems</p>
          <p className="text-xs text-slate-500">ERP</p>
        </div>
      </div>

      <nav className="space-y-1 px-3 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onNavigate}
            className={({ isActive }) =>
              [
                "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition",
                isActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
              ].join(" ")
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 bg-white lg:block">
        <SidebarContent />
      </aside>

      {isOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            className="absolute inset-0 bg-slate-950/40"
            type="button"
            aria-label="Cerrar navegacion"
            onClick={onClose}
          />
          <aside className="relative h-full w-72 border-r border-slate-200 bg-white shadow-soft">
            <div className="absolute right-3 top-3 z-10">
              <IconButton title="Cerrar navegacion" onClick={onClose}>
                <X className="h-5 w-5" />
              </IconButton>
            </div>
            <SidebarContent onNavigate={onClose} />
          </aside>
        </div>
      ) : null}
    </>
  );
}
