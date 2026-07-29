export const REFUND_SECTIONS = [
  {
    id: "mensalidade",
    number: 1,
    title: "Mensalidade",
    body: [
      "O cliente poderá solicitar o cancelamento da assinatura a qualquer momento. Após o cancelamento, não serão realizadas novas cobranças.",
      "Valores referentes a mensalidades já pagas não são reembolsáveis, permanecendo os serviços ativos até o término do período contratado.",
    ],
  },
  {
    id: "taxa-implantacao",
    number: 2,
    title: "Taxa de Implantação",
    body: [
      "A taxa de implantação cobre o desenvolvimento do site, configuração da plataforma, personalizações e demais serviços iniciais.",
      "Por se tratar de um serviço personalizado, a taxa de implantação não é reembolsável após o início da execução do projeto. Caso o cancelamento ocorra antes do início dos trabalhos, poderá haver reembolso integral.",
    ],
  },
  {
    id: "dominio",
    number: 3,
    title: "Domínio",
    body: [
      "Os valores pagos pelo registro de domínios personalizados não são reembolsáveis, pois são cobrados por empresas registradoras terceirizadas.",
    ],
  },
  {
    id: "servicos-personalizados",
    number: 4,
    title: "Serviços Personalizados",
    body: [
      "Sites personalizados, configurações exclusivas, integrações e demais serviços desenvolvidos especificamente para o cliente não são elegíveis para reembolso após sua execução.",
    ],
  },
  {
    id: "excecoes",
    number: 5,
    title: "Exceções",
    body: [
      "Caso seja identificado erro operacional causado exclusivamente pela OrionHub que impeça a utilização da plataforma e não possa ser corrigido em prazo razoável, o caso será analisado individualmente, podendo incluir reembolso quando aplicável.",
    ],
  },
];

export const GUARANTEE = {
  title: "Garantia de 7 Dias",
  body: "Se, nos primeiros 7 dias após a ativação da plataforma, o cliente entender que a OrionHub não atende às necessidades da empresa, poderá solicitar o cancelamento da assinatura e o reembolso integral da primeira mensalidade.",
  note: "Esta garantia não se aplica à taxa de implantação, ao registro de domínios ou a serviços personalizados já executados.",
};
