import {
  Globe,
  ShoppingBag,
  Bot,
  MessageCircle,
  Server,
  LayoutDashboard,
  BarChart3,
  LifeBuoy,
  Rocket,
  Link2,
} from "lucide-react";

/**
 * Conteúdo agrupado por tema. A ordem dos grupos segue a jornada de leitura:
 * o que o cliente final vê -> como a conversa acontece -> como isso chega
 * no ar -> como você acompanha depois.
 */
export const DOC_GROUPS = [
  {
    id: "presenca-digital",
    title: "Presença Digital",
    description: "O que o cliente final vê primeiro.",
    sections: [
      {
        id: "site-personalizado",
        title: "Site Personalizado",
        icon: Globe,
        summary: "Presença digital exclusiva, sem modelos prontos.",
        body: [
          "O Site Personalizado da OrionHub foi desenvolvido para oferecer uma presença digital profissional e exclusiva para cada empresa. Diferente de modelos prontos, cada site é criado de acordo com a identidade visual, os objetivos e as necessidades do cliente.",
          "Isso transmite mais credibilidade e facilita o contato com novos consumidores. Todos os sites são responsivos, otimizados para dispositivos móveis, possuem hospedagem inclusa e podem ser vinculados a um domínio personalizado.",
        ],
      },
      {
        id: "catalogo-online",
        title: "Catálogo Online",
        icon: ShoppingBag,
        summary: "Produtos e serviços organizados em um ambiente profissional.",
        body: [
          "O Catálogo Online permite que empresas organizem seus produtos ou serviços em um ambiente profissional, facilitando a apresentação das informações aos clientes.",
          "Cada produto pode conter imagens, descrição e demais informações relevantes, tornando a navegação mais intuitiva. A quantidade de itens disponíveis varia conforme o plano contratado, sendo possível adquirir expansões de capacidade quando necessário.",
        ],
      },
      {
        id: "dominio-personalizado",
        title: "Domínio Personalizado",
        icon: Link2,
        summary: "Uma identidade digital própria, contratada à parte.",
        body: [
          "Os clientes podem utilizar um domínio próprio para fortalecer sua identidade digital e transmitir mais profissionalismo.",
          "O valor do domínio varia de acordo com a disponibilidade e a extensão escolhida, sendo contratado separadamente da assinatura da plataforma.",
        ],
      },
    ],
  },
  {
    id: "atendimento-ia",
    title: "Atendimento & IA",
    description: "Como a conversa com o cliente acontece.",
    sections: [
      {
        id: "inteligencia-artificial",
        title: "Inteligência Artificial",
        icon: Bot,
        summary: "Atendimento automatizado, integrado ao WhatsApp.",
        body: [
          "A Inteligência Artificial da OrionHub automatiza parte do atendimento da empresa, respondendo dúvidas frequentes, fornecendo informações sobre produtos e auxiliando clientes de forma rápida e eficiente.",
          "A IA funciona integrada ao WhatsApp e pode ser personalizada de acordo com as informações fornecidas pela empresa, reduzindo o tempo gasto com atendimentos repetitivos e melhorando a experiência do cliente.",
        ],
      },
      {
        id: "atendimento-whatsapp",
        title: "Atendimento via WhatsApp",
        icon: MessageCircle,
        summary: "O primeiro contato começa direto pelo site ou catálogo.",
        body: [
          "A integração com o WhatsApp permite que clientes iniciem conversas diretamente pelo site ou catálogo da empresa.",
          "Quando disponível no plano contratado, a Inteligência Artificial assume o primeiro atendimento, respondendo automaticamente às solicitações e encaminhando o cliente para um atendente humano quando necessário.",
        ],
      },
    ],
  },
  {
    id: "infraestrutura-implantacao",
    title: "Infraestrutura & Implantação",
    description: "Como isso chega no ar.",
    sections: [
      {
        id: "hospedagem",
        title: "Hospedagem",
        icon: Server,
        summary: "Infraestrutura gerenciada e monitorada continuamente.",
        body: [
          "Todos os projetos desenvolvidos pela OrionHub incluem hospedagem gerenciada, garantindo estabilidade, segurança e disponibilidade para que o site permaneça sempre acessível aos clientes.",
          "A infraestrutura é monitorada continuamente para oferecer uma experiência confiável e de alto desempenho.",
        ],
      },
      {
        id: "implantacao",
        title: "Implantação",
        icon: Rocket,
        summary: "Do zero ao ar, sem complicação para o cliente.",
        body: [
          "Após a contratação, a equipe da OrionHub realiza todo o processo de implantação da plataforma, incluindo configuração inicial, desenvolvimento do site, organização das informações fornecidas pelo cliente e publicação do projeto.",
          "O objetivo é entregar uma solução pronta para uso, reduzindo a complexidade da implementação.",
        ],
      },
    ],
  },
  {
    id: "operacao",
    title: "Operação",
    description: "Como você acompanha depois de tudo no ar.",
    sections: [
      {
        id: "dashboard",
        title: "Dashboard",
        icon: LayoutDashboard,
        summary: "As métricas da operação, reunidas em um só lugar.",
        body: [
          "O Dashboard reúne informações importantes sobre a utilização da plataforma, permitindo acompanhar métricas relacionadas ao atendimento, uso da Inteligência Artificial e demais recursos disponíveis.",
          "Seu objetivo é facilitar o acompanhamento da operação e auxiliar na tomada de decisões.",
        ],
      },
      {
        id: "relatorios",
        title: "Relatórios",
        icon: BarChart3,
        summary: "Dados operacionais para entender e melhorar a operação.",
        body: [
          "Os relatórios apresentam dados relevantes sobre o desempenho da plataforma, como utilização da IA e outras informações operacionais.",
          "Essas informações ajudam a empresa a compreender melhor sua utilização da plataforma e identificar oportunidades de melhoria.",
        ],
      },
      {
        id: "suporte",
        title: "Suporte",
        icon: LifeBuoy,
        summary: "Ajuda para tirar dúvidas e resolver problemas.",
        body: [
          "A OrionHub oferece suporte para auxiliar clientes na utilização da plataforma, esclarecer dúvidas e resolver problemas relacionados aos serviços contratados.",
          "O nível de atendimento varia conforme o plano escolhido, garantindo uma experiência compatível com cada modalidade.",
        ],
      },
    ],
  },
];

export const VALUE_MANIFESTO = [
  "A OrionHub nasceu com o propósito de simplificar e profissionalizar a presença digital de pequenas e médias empresas. Em vez de oferecer ferramentas isoladas, reunimos em uma única plataforma tudo o que uma empresa precisa para fortalecer sua marca, facilitar o atendimento e melhorar a experiência dos seus clientes.",
  "Nossa proposta vai além da criação de um site ou da automação de mensagens. Trabalhamos para construir uma presença digital que transmita confiança, organização e profissionalismo, ajudando empresas a se destacarem em um mercado cada vez mais competitivo.",
  "Através de sites personalizados, catálogos online, atendimento inteligente por Inteligência Artificial e integrações com o WhatsApp, permitimos que empresas atendam com mais rapidez, organizem melhor suas informações e estejam disponíveis para seus clientes a qualquer momento.",
  "Nosso foco é reduzir processos manuais, economizar tempo, aumentar a credibilidade da empresa e oferecer uma experiência mais moderna para quem busca seus produtos ou serviços.",
  "Mais do que fornecer software, a OrionHub atua como uma parceira estratégica na evolução digital das empresas, oferecendo soluções que acompanham seu crescimento e contribuem para um negócio mais organizado, eficiente e preparado para o futuro.",
];
