import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "../components/ui/Button.jsx";
import { Input } from "../components/ui/Input.jsx";
import { useAuth } from "../hooks/useAuth.js";

const loginSchema = z.object({
  email: z.string().email("Ingresa un email valido"),
  password: z.string().min(6, "La contrasena debe tener al menos 6 caracteres"),
});

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, isLoading } = useAuth();
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const redirectTo = location.state?.from?.pathname ?? "/dashboard";

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  if (!isLoading && isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  async function onSubmit(values) {
    setFormError("");

    try {
      await login(values);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      console.error(error);
      setFormError("No se pudo iniciar sesion con esas credenciales.");
    }
  }

  return (
    <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-soft">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">
          FR Systems ERP
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-950">
          Iniciar sesion
        </h2>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-10 h-4 w-4 text-slate-400" />
          <Input
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            className="pl-10"
            error={errors.email?.message}
            {...register("email")}
          />
        </div>
        <div className="relative">
          <LockKeyhole className="pointer-events-none absolute left-3 top-10 h-4 w-4 text-slate-400" />
          <Input
            id="password"
            label="Contrasena"
            type="password"
            autoComplete="current-password"
            className="pl-10"
            error={errors.password?.message}
            {...register("password")}
          />
        </div>

        {formError ? (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {formError}
          </p>
        ) : null}

        <Button className="w-full" isLoading={isSubmitting} type="submit">
          Entrar
        </Button>
      </form>
    </div>
  );
}
