import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { usePlans } from "@/hooks/plans/usePlans";
import api from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  User,
  Zap,
  Shield,
  TrendingUp,
  Smartphone,
  MessageSquare,
  Check,
  Lock,
  Mail,
  BadgeCheck,
  MessageCircle,
  Package,
  Boxes,
} from "lucide-react";

const profileSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("E-mail inválido"),
});

const passwordSchema = z
  .object({
    password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

const PACKAGE_PRICING = {
  Essential: {
    Core: { quantity: 10, price: 29.9 },
    Flow: { quantity: 20, price: 49.9 },
  },
  Presence: {
    Core: { quantity: 10, price: 39.9 },
    Flow: { quantity: 20, price: 59.9 },
  },
};

const PLAN_FEATURES = {
  Essential: {
    features: [
      "Site Personalizado (2 páginas)",
      "Até 20 produtos ativos no catálogo",
      "Painel de analytics básico",
      "Catálogo",
      "Hospedagem",
      "Suporte via e-mail",
    ],
    highlight: false,
  },
  Presence: {
    features: [
      "Tudo do plano Essential",
      "Site personalizado completo",
      "Catálogo com 80 produtos ativos",
      "Com até 2 bots e números de WhatsApp vinculados",
      "Limite de mensagens de 1.500/mês",
      "Suporte dedicado",
      "Hospedagem",
    ],
    highlight: true,
  },
  Plus: {
    features: [
      "Tudo do plano Presence",
      "+100 produtos ativos no catálogo",
      "Prioridade no suporte",
      "Até 3,500 mensagens por mês",
      "Gerenciamento amplo de 5 bots e números",
      "Suporte Prioritário",
    ],
    highlight: false,
  },
};

function formatPrice(price) {
  const value = Number(price);
  if (!value) return "Grátis";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
  }).format(value);
}

export function Settings() {
  const { user } = useAuth();
  const { plans, loading: loadingPlans } = usePlans();
  const [planInfo, setPlanInfo] = useState(null);

  const profileForm = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name || "", email: user?.email || "" },
  });

  const passwordForm = useForm({
    resolver: zodResolver(passwordSchema),
  });

  useEffect(() => {
    async function fetchPlan() {
      try {
        const { data } = await api.get("/users/me");
        setPlanInfo(data);
      } catch {
        toast.error("Erro ao carregar informações do plano");
      }
    }
    fetchPlan();
  }, []);

  async function onProfileSubmit(data) {
    try {
      await api.put("/users/me", data);
      toast.success("Perfil atualizado!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Erro ao atualizar perfil");
    }
  }

  async function onPasswordSubmit(data) {
    try {
      await api.put("/users/me", { password: data.password });
      toast.success("Senha atualizada!");
      passwordForm.reset();
    } catch (error) {
      toast.error(error.response?.data?.message || "Erro ao atualizar senha");
    }
  }

  const hasPlan = Boolean(planInfo?.plan_id && planInfo?.plan);
  const messagesUsed = planInfo?.messages_this_month || 0;
  const messagesLimit = planInfo?.plan?.max_messages_per_month || 0;
  const messagesPercent = messagesLimit
    ? Math.min((messagesUsed / messagesLimit) * 100, 100)
    : 0;
  const planName = planInfo?.plan?.name || "Sem plano ativo";
  const maxInstances = planInfo?.plan?.max_instances || 0;

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex flex-col gap-5 h-full p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Configurações</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Gerencie sua conta, plano e segurança
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-3 py-1.5">
          <Zap className="size-3.5 text-primary" />
          <span className="text-xs font-semibold text-primary">{planName}</span>
        </div>
      </div>

      <Tabs
        defaultValue="plan"
        className="flex flex-col gap-0 w-full flex-1 min-h-0"
      >
        <TabsList className="w-full rounded-xl rounded-b-none border border-border border-b-0 bg-muted/50 p-1 h-11">
          <TabsTrigger
            value="plan"
            className="flex-1 gap-2 h-8 rounded-lg text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm"
          >
            <Zap className="size-3.5" /> Plano
          </TabsTrigger>
          <TabsTrigger
            value="account"
            className="flex-1 gap-2 h-8 rounded-lg text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm"
          >
            <User className="size-3.5" /> Conta
          </TabsTrigger>
        </TabsList>

        {/* Plano */}
        <TabsContent
          value="plan"
          className="mt-0 rounded-xl rounded-t-none border border-border bg-card p-5 flex flex-col gap-4 flex-1 data-[state=inactive]:hidden"
        >
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1 rounded-xl border border-border bg-muted/30 p-3.5">
              <div className="flex items-center gap-2 text-muted-foreground mb-1.5">
                <Smartphone className="size-3.5" />
                <span className="text-[11px] font-medium">Instâncias</span>
              </div>
              <span className="text-2xl font-bold">
                {hasPlan ? maxInstances : "—"}
              </span>
              <span className="text-[11px] text-muted-foreground">
                disponíveis no plano
              </span>
            </div>
            <div className="flex flex-col gap-1 rounded-xl border border-primary/20 bg-primary/5 p-3.5">
              <div className="flex items-center gap-2 text-primary mb-1.5">
                <Zap className="size-3.5" />
                <span className="text-[11px] font-medium">Plano atual</span>
              </div>
              <span className="text-xl font-bold text-primary">{planName}</span>
              <span className="text-[11px] text-muted-foreground">
                {hasPlan ? "plano ativo" : "aguardando ativação"}
              </span>
            </div>
          </div>

          {/* Progresso — só mostra se já tem plano ativo */}
          {hasPlan ? (
            <div className="flex flex-col gap-2 rounded-xl border border-border bg-muted/20 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare className="size-3.5 text-primary" />
                  <span className="text-xs font-semibold">
                    Mensagens este mês
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-muted-foreground">
                    {messagesUsed} / {messagesLimit}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-bold",
                      messagesPercent >= 90
                        ? "bg-red-500/10 text-red-400"
                        : messagesPercent >= 70
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-primary/10 text-primary",
                    )}
                  >
                    {Math.round(messagesPercent)}%
                  </span>
                </div>
              </div>

              <div className="relative h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    messagesPercent >= 90
                      ? "bg-gradient-to-r from-red-500 to-rose-400"
                      : messagesPercent >= 70
                        ? "bg-gradient-to-r from-amber-500 to-yellow-400"
                        : "bg-gradient-to-r from-violet-600 to-indigo-400",
                  )}
                  style={{ width: `${messagesPercent}%` }}
                />
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[11px] text-muted-foreground">
                  {messagesLimit - messagesUsed} restantes
                </span>
                <span className="text-[11px] text-muted-foreground">
                  Limite: {messagesLimit} mensagens
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5">
              <MessageCircle className="size-4 text-amber-400 shrink-0" />
              <p className="text-xs text-muted-foreground">
                Sua conta ainda não tem um plano ativo. Escolha um plano abaixo
                e entre em contato para ativação.
              </p>
            </div>
          )}

          <Separator />

          {/* Planos — busca da API, não mais hardcoded */}
          <div className="flex flex-col gap-3 flex-1 min-h-0">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="size-3.5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">Planos disponíveis</p>
                <p className="text-[11px] text-muted-foreground">
                  Confira os planos e o que cada um oferece
                </p>
              </div>
            </div>

            {loadingPlans ? (
              <p className="text-sm text-muted-foreground py-6 text-center">
                Carregando planos...
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-3 flex-1 min-h-0">
                {plans.map((plan) => {
                  const meta = PLAN_FEATURES[plan.name] || {
                    features: [],
                    highlight: false,
                  };
                  const isCurrent = planInfo?.plan_id === plan.id;
                  return (
                    <div
                      key={plan.id}
                      className={cn(
                        "relative flex flex-col gap-2.5 rounded-xl border p-3.5 text-left h-full",
                        isCurrent
                          ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                          : "border-border bg-muted/20",
                        meta.highlight && !isCurrent && "border-primary/30",
                      )}
                    >
                      {meta.highlight && (
                        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-0.5 text-[10px] font-bold text-white">
                          POPULAR
                        </span>
                      )}
                      <div>
                        <p
                          className={cn(
                            "font-bold text-sm",
                            isCurrent ? "text-primary" : "",
                          )}
                        >
                          {plan.name}
                        </p>
                        <p className="text-xl font-bold mt-0.5">
                          {formatPrice(plan.price)}
                          <span className="text-[11px] font-normal text-muted-foreground">
                            /mês
                          </span>
                        </p>
                      </div>
                      <ul className="flex flex-col gap-1">
                        {meta.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-center gap-1.5 text-[11px] text-muted-foreground"
                          >
                            <Check className="size-3 text-primary shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>

                      <div className="flex-1" />

                      {isCurrent && (
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary text-center">
                          Plano atual
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {hasPlan && PACKAGE_PRICING[planName] && (
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-gradient-to-b from-muted/30 to-transparent p-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                    <Package className="size-3.5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Pacotes adicionais</p>
                    <p className="text-[11px] text-muted-foreground">
                      Amplie o limite de produtos do plano {planName}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(PACKAGE_PRICING[planName]).map(
                    ([pkgName, pkg]) => (
                      <div
                        key={pkgName}
                        className="relative flex flex-col gap-2 rounded-lg border border-border bg-card p-3.5 transition-colors hover:border-primary/30"
                      >
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-xs font-bold">
                            {pkgName === "Flow" ? (
                              <Boxes className="size-3.5 text-primary" />
                            ) : (
                              <Package className="size-3.5 text-primary" />
                            )}
                            {pkgName}
                          </span>
                          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                            +{pkg.quantity} produtos
                          </span>
                        </div>
                        <p className="text-lg font-bold">
                          {formatPrice(pkg.price)}
                          <span className="text-[11px] font-normal text-muted-foreground">
                            /mês
                          </span>
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          Soma ao limite atual do seu plano
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>
            )}

            <div className="flex items-center gap-2.5 rounded-xl border border-primary/20 bg-primary/5 p-3.5">
              <MessageCircle className="size-4 text-primary shrink-0" />
              <p className="text-xs text-muted-foreground">
                Quer fazer upgrade de plano ou adicionar um pacote extra? Entre
                em contato com a gente pelo WhatsApp ou e-mail para combinarmos
                o pagamento e ativarmos a mudança.
              </p>
            </div>
          </div>
        </TabsContent>

        {/* Conta */}
        <TabsContent
          value="account"
          className="mt-0 rounded-xl rounded-t-none border border-border bg-card p-5 flex-1 data-[state=inactive]:hidden"
        >
          <div className="grid grid-cols-2 gap-5 h-full">
            {/* Perfil */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary text-base font-bold shrink-0">
                  {initials}
                </div>
                <div>
                  <p className="font-semibold text-sm">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary mt-0.5">
                    <Zap className="size-2.5" /> {planName}
                  </span>
                </div>
              </div>

              <Separator />

              <div className="flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10">
                  <User className="size-3.5 text-primary" />
                </div>
                <p className="text-sm font-semibold">Informações pessoais</p>
              </div>

              <form
                onSubmit={profileForm.handleSubmit(onProfileSubmit)}
                className="flex flex-col gap-3"
              >
                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs">Nome completo</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                    <Input
                      {...profileForm.register("name")}
                      className="h-9 pl-9 text-sm"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  {profileForm.formState.errors.name && (
                    <span className="text-[11px] text-destructive">
                      {profileForm.formState.errors.name.message}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs">E-mail</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                    <Input
                      type="email"
                      {...profileForm.register("email")}
                      className="h-9 pl-9 text-sm"
                      placeholder="seu@email.com"
                    />
                  </div>
                  {profileForm.formState.errors.email && (
                    <span className="text-[11px] text-destructive">
                      {profileForm.formState.errors.email.message}
                    </span>
                  )}
                </div>
                <Button
                  type="submit"
                  size="sm"
                  disabled={profileForm.formState.isSubmitting}
                  className="w-full mt-1"
                >
                  <BadgeCheck className="size-3.5 mr-2" />
                  {profileForm.formState.isSubmitting
                    ? "Salvando..."
                    : "Salvar alterações"}
                </Button>
              </form>
            </div>

            {/* Segurança */}
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
              <div className="pl-5 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10">
                    <Shield className="size-3.5 text-primary" />
                  </div>
                  <p className="text-sm font-semibold">Segurança da conta</p>
                </div>
                <p className="text-xs text-muted-foreground -mt-2">
                  Mantenha sua conta protegida com uma senha forte.
                </p>
                <form
                  onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}
                  className="flex flex-col gap-3"
                >
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs">Nova senha</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                      <Input
                        type="password"
                        placeholder="••••••••"
                        {...passwordForm.register("password")}
                        className="h-9 pl-9 text-sm"
                      />
                    </div>
                    {passwordForm.formState.errors.password && (
                      <span className="text-[11px] text-destructive">
                        {passwordForm.formState.errors.password.message}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs">Confirmar nova senha</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                      <Input
                        type="password"
                        placeholder="••••••••"
                        {...passwordForm.register("confirmPassword")}
                        className="h-9 pl-9 text-sm"
                      />
                    </div>
                    {passwordForm.formState.errors.confirmPassword && (
                      <span className="text-[11px] text-destructive">
                        {passwordForm.formState.errors.confirmPassword.message}
                      </span>
                    )}
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <p className="text-[11px] font-semibold mb-1.5">
                      Requisitos da senha:
                    </p>
                    <ul className="flex flex-col gap-1">
                      {[
                        "Mínimo de 6 caracteres",
                        "Use letras maiúsculas e minúsculas",
                        "Inclua números ou símbolos",
                      ].map((req) => (
                        <li
                          key={req}
                          className="flex items-center gap-1.5 text-[11px] text-muted-foreground"
                        >
                          <Check className="size-3 text-primary shrink-0" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={passwordForm.formState.isSubmitting}
                    className="w-full mt-1 bg-gradient-to-r from-violet-600 to-indigo-600 hover:opacity-90 transition-opacity"
                  >
                    <Shield className="size-3.5 mr-2" />
                    {passwordForm.formState.isSubmitting
                      ? "Atualizando..."
                      : "Atualizar senha"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
