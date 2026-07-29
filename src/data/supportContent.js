export const CONTACT = {
  whatsappNumber: "5521979069936", // formato E.164 sem símbolos, pra link wa.me
  whatsappDisplay: "+55 21 97906-9936",
  email: "vinimedfilho@gmail.com",
};

/**
 * FAQ agrupado por tema (mesmo critério da página de Documentação):
 * sobre o produto -> como funciona no dia a dia -> contratação e preços ->
 * segurança e suporte.
 */
export const FAQ_GROUPS = [
  {
    id: "sobre",
    title: "Sobre a OrionHub",
    items: [
      {
        id: "o-que-e",
        question: "O que é a OrionHub?",
        answer:
          "A OrionHub é uma plataforma que automatiza o atendimento da sua empresa no WhatsApp utilizando Inteligência Artificial, além de oferecer sites profissionais com catálogo integrado.",
      },
      {
        id: "para-quais-empresas",
        question: "Para quais empresas a OrionHub é indicada?",
        answer:
          "Empresas que utilizam o WhatsApp como principal canal de atendimento, como distribuidoras, perfumarias, lojas, clínicas, fabricantes e outros negócios.",
      },
      {
        id: "substitui-vendedores",
        question: "A OrionHub substitui meus vendedores?",
        answer:
          "Não. Ela automatiza tarefas repetitivas para que sua equipe tenha mais tempo para atender clientes e fechar vendas.",
      },
    ],
  },
  {
    id: "funcionamento",
    title: "Como funciona",
    items: [
      {
        id: "como-funciona-automacao",
        question: "Como funciona a automação?",
        answer:
          "Após conectar o número da empresa à plataforma, a IA passa a responder os clientes automaticamente conforme as configurações realizadas.",
      },
      {
        id: "ia-24h",
        question: "A IA responde 24 horas?",
        answer:
          "Sim. Enquanto o WhatsApp estiver conectado, a IA pode atender clientes 24 horas por dia.",
      },
      {
        id: "ia-personalizada",
        question: "A IA pode ser personalizada?",
        answer:
          "Sim. As respostas podem ser adaptadas ao seu negócio, produtos e forma de atendimento.",
      },
      {
        id: "conectar-whatsapp",
        question: "Como conecto meu WhatsApp?",
        answer:
          "Basta acessar o painel da OrionHub e escanear o QR Code utilizando o WhatsApp da empresa.",
      },
      {
        id: "numero-atual",
        question: "Posso utilizar meu número atual?",
        answer: "Sim.",
      },
      {
        id: "trocar-numero",
        question: "Preciso trocar meu número?",
        answer: "Não.",
      },
      {
        id: "ia-qualquer-pergunta",
        question: "A IA pode responder qualquer pergunta?",
        answer:
          "Ela responde com base nas informações cadastradas e nas configurações realizadas para a empresa.",
      },
      {
        id: "alterar-mensagens",
        question: "Posso alterar as mensagens depois?",
        answer:
          "Sim. As configurações podem ser atualizadas sempre que necessário.",
      },
      {
        id: "adicionar-catalogo",
        question: "Posso adicionar meu catálogo?",
        answer:
          "Sim. O catálogo pode ser configurado para facilitar a apresentação dos produtos aos clientes.",
      },
    ],
  },
  {
    id: "contratacao",
    title: "Contratação & Preços",
    items: [
      {
        id: "tempo-implantacao",
        question: "Quanto tempo leva para implantar?",
        answer:
          "Normalmente a implantação leva poucos minutos após a confirmação do pagamento e envio das informações necessárias.",
      },
      {
        id: "apos-pagamento",
        question: "O que acontece após o pagamento?",
        answer:
          "Você recebe o acesso à plataforma, conecta seu WhatsApp, realiza a configuração inicial e já pode começar a utilizar.",
      },
      {
        id: "site-incluso",
        question: "O site está incluso?",
        answer:
          "O site é um serviço separado, mas também pode ser contratado em conjunto com a automação através dos nossos pacotes.",
      },
      {
        id: "fidelidade",
        question: "Existe fidelidade?",
        answer: "Não. O cliente pode cancelar quando desejar.",
      },
      {
        id: "reembolso",
        question: "Posso pedir reembolso?",
        answer:
          "Mensalidades já pagas e taxas de implantação após o início do projeto não são reembolsáveis. Mas você tem uma garantia de 7 dias: se a OrionHub não atender sua empresa nesse período, a primeira mensalidade é reembolsada integralmente.",
        link: { to: "/refund-policy", label: "Ver política completa" },
      },
    ],
  },
  {
    id: "seguranca-suporte",
    title: "Segurança & Suporte",
    items: [
      {
        id: "oferecem-suporte",
        question: "Vocês oferecem suporte?",
        answer:
          "Sim. Todo cliente recebe suporte para implantação e utilização da plataforma.",
      },
      {
        id: "dados-seguros",
        question: "Os dados são seguros?",
        answer:
          "Sim. As informações são utilizadas apenas para o funcionamento da plataforma e do atendimento.",
      },
      {
        id: "entender-tecnologia",
        question: "Preciso entender de tecnologia?",
        answer:
          "Não. A plataforma foi desenvolvida para ser simples de configurar e utilizar.",
      },
      {
        id: "como-solicito-ajuda",
        question: "Como solicito ajuda?",
        answer:
          "Pelo WhatsApp da OrionHub, ou pelos canais de contato no topo desta página.",
      },
    ],
  },
];
