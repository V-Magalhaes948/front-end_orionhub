import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { toast } from "sonner";
import api from "@/services/api";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthInput } from "@/components/auth/AuthInput";
import { LockIcon, CheckIcon } from "@/components/auth/Icons";
import { NoIndex } from "@/components/auth/NoIndex";

const schema = z
  .object({
    password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

export function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  async function onSubmit(data) {
    if (!token) {
      toast.error("Link inválido. Solicite uma nova redefinição.");
      return;
    }
    try {
      await api.post("/auth/reset-password", {
        token,
        password: data.password,
      });
      setDone(true);
      setTimeout(() => navigate("/login"), 2500);
    } catch (error) {
      const msg = error.response?.data?.message || "Token inválido ou expirado";
      toast.error(msg);
    }
  }

  return (
    <>
      <NoIndex />
      <AuthLayout
        heroLines={["Crie uma", "nova senha"]}
        heroHighlight="e siga em frente."
        heroDescription="Ao confirmar, todas as suas sessões ativas serão encerradas por segurança."
        pageTitle={!token || done ? null : "Nova senha"}
        pageSubtitle={
          !token || done ? null : "Escolha uma senha forte para sua conta"
        }
      >
        {!token ? (
          <div className="auth-success">
            <h3 className="auth-success-title sg" style={{ marginBottom: 4 }}>
              Link inválido
            </h3>
            <p className="auth-success-text">
              Esse link de redefinição não é válido. Solicite um novo.
            </p>
            <Link to="/forgot-password" className="auth-back-link sg">
              ← Pedir novo link
            </Link>
          </div>
        ) : done ? (
          <div className="auth-success">
            <div className="auth-success-icon">
              <CheckIcon />
            </div>
            <div>
              <h3 className="auth-success-title sg">Senha redefinida</h3>
              <p className="auth-success-text">
                Redirecionando para o login...
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <AuthInput
              label="Nova senha"
              type="password"
              placeholder="••••••••"
              icon={<LockIcon />}
              error={errors.password?.message}
              {...register("password")}
            />

            <AuthInput
              label="Confirmar nova senha"
              type="password"
              placeholder="••••••••"
              icon={<LockIcon />}
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="auth-submit-btn sg"
            >
              {isSubmitting ? "Redefinindo..." : "Redefinir senha"}
            </button>
          </form>
        )}
      </AuthLayout>
    </>
  );
}
