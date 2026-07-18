import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <main className="grid min-h-screen bg-slate-950 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="hidden border-r border-white/10 bg-slate-900 px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-300">
            FR Systems ERP
          </p>
          <h1 className="mt-8 max-w-xl text-5xl font-semibold leading-tight">
            Gestion centralizada para empresas, ventas y operaciones.
          </h1>
        </div>
        <div className="grid grid-cols-3 gap-3 text-sm text-slate-300">
          <span>Multiempresa</span>
          <span>Roles</span>
          <span>Reportes</span>
        </div>
      </section>
      <section className="grid place-items-center px-5 py-10">
        <Outlet />
      </section>
    </main>
  );
}
