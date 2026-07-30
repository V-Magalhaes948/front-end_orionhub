import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import api from "@/services/api";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthInput } from "@/components/auth/AuthInput";
import { MailIcon, CheckIcon } from "@/components/auth/Icons";
import { NoIndex } from "@/components/auth/NoIndex";

const schema = z.object({
  email: z.string().email("E-mail inválido"),
});

const STATS = [
  ["30 min", "validade do link"],
  ["1 uso", "por token"],
  ["100%", "criptografado"],
];

export function ForgotPassword() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  async function onSubmit(data) {
    try {
      await api.post("/auth/forgot-password", { email: data.email });
      setSent(true);
    } catch (error) {
      if (error.response?.status === 429) {
        toast.error(
          error.response?.data?.message ||
            "Muitas solicitações. Tente novamente em alguns minutos.",
        );
        return;
      }
      toast.error("Erro ao solicitar redefinição. Tente novamente.");
    }
  }

  return (
    <>
      <NoIndex />
      <AuthLayout
        heroLines={["Recupere", "o acesso"]}
        heroHighlight="com segurança."
        heroDescription="Enviamos um link de redefinição direto para o seu e-mail cadastrado."
        stats={STATS}
        pageTitle={sent ? null : "Esqueceu a senha?"}
        pageSubtitle={
          sent ? null : "Informe seu e-mail e enviaremos um link de redefinição"
        }
      >
        {sent ? (
          <div className="auth-success">
            <div className="auth-success-icon">
              <CheckIcon />
            </div>

            <div>
              <h3 className="auth-success-title sg">Verifique seu e-mail</h3>
              <p className="auth-success-text">
                Se o e-mail informado estiver cadastrado, você vai receber um
                link de redefinição em instantes. O link expira em 30 minutos.
              </p>
            </div>

            <Link to="/login" className="auth-back-link sg">
              ← Voltar para o login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <AuthInput
              label="E-mail"
              type="email"
              placeholder="seu@email.com"
              icon={<MailIcon />}
              error={errors.email?.message}
              {...register("email")}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="auth-submit-btn sg"
            >
              {isSubmitting ? "Enviando..." : "Enviar link de redefinição"}
            </button>

            <p className="auth-footer-text">
              Lembrou a senha?{" "}
              <Link to="/login" className="auth-footer-link">
                Entrar
              </Link>
            </p>
          </form>
        )}
      </AuthLayout>
    </>
  );
}
