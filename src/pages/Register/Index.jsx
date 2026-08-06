import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import api from "@/services/api";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthInput } from "@/components/auth/AuthInput";
import { MailIcon, LockIcon, UserIcon } from "@/components/auth/Icons";
import { NoIndex } from "@/components/auth/NoIndex";

const schema = z
  .object({
    name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
    email: z.string().email("E-mail inválido"),
    password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

export function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  async function onSubmit(data) {
    try {
      await api.post("/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      });
      toast.success("Conta criada! Enviamos um código para o seu e-mail.");
      navigate(`/verify-email?email=${encodeURIComponent(data.email)}`);
    } catch (error) {
      const responseData = error.response?.data;
      const msg =
        responseData?.message ||
        responseData?.errors?.[0] ||
        "Erro ao criar conta";
      toast.error(msg);
    }
  }

  return (
    <>
      <NoIndex />
      <AuthLayout
        heroLines={["Automação", "WhatsApp"]}
        heroHighlight="com IA real."
        heroDescription="Conecte instâncias, crie bots inteligentes e atenda em escala — sem código."
        pageTitle="Comece gratuitamente"
        pageSubtitle="Crie sua conta em menos de"
        pageSubtitleHighlight="1 minuto"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <AuthInput
            label="Nome completo"
            type="text"
            placeholder="Seu nome completo"
            icon={<UserIcon />}
            error={errors.name?.message}
            {...register("name")}
          />

          <AuthInput
            label="E-mail"
            type="email"
            placeholder="seu@email.com"
            icon={<MailIcon />}
            error={errors.email?.message}
            {...register("email")}
          />

          <div className="auth-field-row">
            <AuthInput
              label="Senha"
              type="password"
              placeholder="••••••••"
              icon={<LockIcon />}
              error={errors.password?.message}
              {...register("password")}
            />

            <AuthInput
              label="Confirmar senha"
              type="password"
              placeholder="••••••••"
              icon={<LockIcon />}
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="auth-submit-btn sg"
          >
            {isSubmitting ? "Criando conta..." : "Criar conta grátis"}
          </button>

          <p className="auth-footer-text">
            Já tem conta?{" "}
            <Link to="/login" className="auth-footer-link">
              Entrar
            </Link>
          </p>
        </form>
      </AuthLayout>
    </>
  );
}
