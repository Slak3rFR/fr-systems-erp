import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "../components/ui/PageHeader.jsx";
import { StatCard } from "../components/ui/StatCard.jsx";
import { useCompany } from "../hooks/useCompany.js";
import { getDashboardSummary } from "../services/dashboardService.js";

export function DashboardPage() {
  const { activeCompany } = useCompany();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadSummary() {
      const dashboardSummary = await getDashboardSummary(activeCompany?.id);

      if (isMounted) {
        setSummary(dashboardSummary);
      }
    }

    loadSummary();

    return () => {
      isMounted = false;
    };
  }, [activeCompany?.id]);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description={
          activeCompany
            ? `Resumen operativo de ${activeCompany.name}.`
            : "Resumen operativo general."
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {(summary?.metrics ?? []).map((metric) => (
          <StatCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            trend={metric.trend}
          />
        ))}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-950">
              Ventas por mes
            </h2>
            <span className="text-xs font-medium text-slate-500">ARS</span>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summary?.salesByMonth ?? []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: "#f1f5f9" }} />
                <Bar dataKey="ventas" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-950">
            Actividad reciente
          </h2>
          <div className="mt-4 space-y-3">
            {(summary?.recentActivity ?? []).map((activity) => (
              <div
                key={activity}
                className="rounded-md border border-slate-100 bg-slate-50 px-3 py-3 text-sm text-slate-600"
              >
                {activity}
              </div>
            ))}
          </div>
        </article>
      </section>
    </>
  );
}
