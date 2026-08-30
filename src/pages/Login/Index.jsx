import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthInput } from "@/components/auth/AuthInput";
import { MailIcon, LockIcon } from "@/components/auth/Icons";
import { NoIndex } from "@/components/auth/NoIndex";

const schema = z.object({
  email: z.string().email("E-mail inválido."),
  password: z.string().min(1, "Senha é obrigatória."),
});

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  async function onSubmit(data) {
    try {
      await login(data.email, data.password);
      navigate("/");
    } catch (error) {
      const responseData = error.response?.data;

      if (responseData?.code === "EMAIL_NOT_VERIFIED") {
        toast.info("Confirme seu e-mail para continuar.");
        navigate(`/verify-email?email=${encodeURIComponent(data.email)}`);
        return;
      }

      if (error.response?.status === 429) {
        toast.error(
          responseData?.message ||
            "Muitas tentativas de login. Tente novamente em alguns minutos.",
        );
        return;
      }

      if (error.response?.status === 423) {
        toast.error(
          responseData?.message ||
            "Conta temporariamente bloqueada. Tente novamente mais tarde.",
        );
        return;
      }

      toast.error("E-mail ou senha inválidos");
    }
  }

  return (
    <>
      <NoIndex />
      <AuthLayout
        heroLines={["Atendimento", "inteligente"]}
        heroHighlight="em escala real."
        heroDescription="Crie bots com IA, automatize conversas e conecte múltiplas instâncias do WhatsApp — sem código."
        pageTitle="Bem-vindo de volta"
        pageSubtitle="Acesse sua conta para"
        pageSubtitleHighlight="continuar"
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="auth-form"
          noValidate
        >
          <AuthInput
            label="E-mail"
            type="email"
            autoComplete="email"
            autoFocus
            placeholder="seu@email.com"
            icon={<MailIcon />}
            error={errors.email?.message}
            {...register("email")}
          />

          <AuthInput
            label="Senha"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            icon={<LockIcon />}
            error={errors.password?.message}
            {...register("password")}
          />

          <div className="auth-forgot-row">
            <Link to="/forgot-password" className="auth-forgot-link">
              Esqueci a senha
            </Link>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="auth-submit-btn sg"
          >
            {isSubmitting ? "Entrando..." : "Entrar na conta"}
          </button>

          <p className="auth-footer-text">
            Não tem conta?{" "}
            <Link to="/register" className="auth-footer-link">
              Criar grátis
            </Link>
          </p>
        </form>
      </AuthLayout>
    </>
  );
}
