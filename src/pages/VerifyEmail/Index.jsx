import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import api from "@/services/api";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthInput } from "@/components/auth/AuthInput";
import { LockIcon } from "@/components/auth/Icons";
import { NoIndex } from "@/components/auth/NoIndex";

const schema = z.object({
  code: z
    .string()
    .length(6, "O código deve ter 6 dígitos")
    .regex(/^\d+$/, "O código deve conter apenas números"),
});

export function VerifyEmail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email") || "";
  const [resending, setResending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  async function onSubmit(data) {
    try {
      await api.post("/auth/verify-email", { email, code: data.code });
      toast.success("E-mail verificado! Faça login para continuar.");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Código inválido");
    }
  }

  async function handleResend() {
    setResending(true);
    try {
      await api.post("/auth/resend-verification-code", { email });
      toast.success("Novo código enviado!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Erro ao reenviar código");
    } finally {
      setResending(false);
    }
  }

  return (
    <>
      <NoIndex />
      <AuthLayout
        heroLines={["Automação", "WhatsApp"]}
        heroHighlight="com IA real."
        heroDescription="Conecte instâncias, crie bots inteligentes e atenda em escala — sem código."
        pageTitle="Confirme seu e-mail"
        pageSubtitle="Enviamos um código para"
        pageSubtitleHighlight={email}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <AuthInput
            label="Código de verificação"
            type="text"
            placeholder="000000"
            maxLength={6}
            icon={<LockIcon />}
            error={errors.code?.message}
            {...register("code")}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="auth-submit-btn sg"
          >
            {isSubmitting ? "Verificando..." : "Confirmar"}
          </button>

          <p className="auth-footer-text">
            Não recebeu?{" "}
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="auth-footer-link"
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              {resending ? "Enviando..." : "Reenviar código"}
            </button>
          </p>
        </form>
      </AuthLayout>
    </>
  );
}
