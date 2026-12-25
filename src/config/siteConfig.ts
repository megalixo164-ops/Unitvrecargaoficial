export interface PlanFaqItem {
  question: string;
  answer: string;
}

export interface PlanItem {
  id: string;
  name: string;
  cardTitle: string;
  periodSubtitle: string;
  periodShort: string;
  daysNumber: string;
  ctaLabel: string;
  periodLabel: string;
  durationDays: string;
  price: string;
  equivalentMonthly?: string;
  savingsLabel?: string;
  featured: boolean;
  description: string;
  features: string[];
  whatsappMessage: string;
  seoTitle: string;
  seoDescription: string;
  heroBadge: string;
  heroSubtitle: string;
  idealFor: string[];
  detailParagraphs: string[];
  planFaqs: PlanFaqItem[];
}

export interface TrialConfig {
  available: boolean;
  headline: string;
  durationDescription: string;
  eligibilityRules: string[];
  stepsToTest: {
    stepNumber: string;
    title: string;
    description: string;
  }[];
  importantNotice: string;
}

export interface SiteConfig {
  brandName: string;
  portalSubtitle: string;
  officialLogoUrl: string;
  siteUrl: string;
  whatsapp: {
    rawNumber: string; // e.g., 47992733349
    countryCode: string; // 55
    formattedNumber: string; // (47) 99273-3349
    baseUrl: string; // https://wa.me/5547992733349
    supportHours: string;
    messages: {
      home: string;
      freeTrial: string;
      plans: string;
      howItWorks: string;
      installation: string;
      compatibility: string;
      faq: string;
      renewal: string;
      blog: string;
      contact: string;
    };
  };
  seo: {
    ga4MeasurementId: string;
    googleSiteVerification: string;
    defaultTitle: string;
    defaultDescription: string;
  };
  trial: TrialConfig;
  plans: PlanItem[];
  paymentMethods: {
    name: string;
    detail: string;
    releaseTime: string;
  }[];
  commercialDisclaimer: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'UniTV',
  portalSubtitle: 'Comercialização Autorizada e Suporte ao Cliente',
  officialLogoUrl: '/assets/aistudio/image_10db7815.png',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://www.unitvportal.com.br',
  whatsapp: {
    rawNumber: '47992733349',
    countryCode: '55',
    formattedNumber: '(47) 99273-3349',
    baseUrl: 'https://wa.me/5547992733349',
    supportHours: 'Segunda a Domingo, das 08h às 22h (Horário de Brasília)',
    messages: {
      home: 'Olá! Vim pelo portal da UniTV e gostaria de comprar a renovação ou recarga no app da UniTV.',
      freeTrial: 'Olá! Sou novo usuário e gostaria de solicitar o teste grátis de 3 dias da UniTV.',
      plans: 'Olá! Gostaria de comprar a renovação ou recarga no app da UniTV e conferir os planos.',
      howItWorks: 'Olá! Gostaria de tirar uma dúvida sobre a recarga ou renovação no app da UniTV.',
      installation: 'Olá! Preciso de ajuda para instalar e ativar minha recarga no app da UniTV.',
      compatibility: 'Olá! Gostaria de confirmar se meu aparelho é compatível para comprar a recarga da UniTV.',
      faq: 'Olá! Tenho uma dúvida sobre compra, renovação ou recarga no app da UniTV.',
      renewal: 'Olá! Gostaria de comprar a renovação ou recarga no app da UniTV.',
      blog: 'Olá! Li um artigo no blog da UniTV e gostaria de comprar a renovação ou recarga no app.',
      contact: 'Olá! Gostaria de atendimento para comprar a renovação ou recarga no app da UniTV.',
    },
  },
  seo: {
    ga4MeasurementId: import.meta.env.VITE_GA4_MEASUREMENT_ID || '',
    googleSiteVerification: import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || '',
    defaultTitle: 'UniTV — Recarga, Renovação e Planos no App UniTV',
    defaultDescription:
      'Compre sua recarga ou renovação no app da UniTV com código de 16 dígitos via PIX. Planos a partir de R$ 29,90 e atendimento pelo WhatsApp.',
  },
  trial: {
    available: true,
    headline: 'Liberamos Teste Grátis de 3 Dias para novos usuários conhecerem toda a plataforma UniTV',
    durationDescription:
      'Novos usuários contam com 3 dias de Teste Grátis (72 horas) para avaliar todos os recursos, canais, filmes, séries e a estabilidade do aplicativo no seu aparelho compatível antes de contratar um plano.',
    eligibilityRules: [
      '3 dias completos de Teste Grátis liberados exclusivamente para novos usuários e aparelhos em primeiro acesso.',
      'Disponível para dispositivos Android (Smart TV Android/Google TV, TV Box, Fire TV Stick ou Celular Android).',
      'Requer conexão de internet banda larga estável (recomendado mínimo de 15 Mbps a 30 Mbps).',
      '100% sem compromisso: não exige cartão de crédito nem gera cobrança automática após os 3 dias.',
    ],
    stepsToTest: [
      {
        stepNumber: '01',
        title: 'Solicite seu Teste de 3 Dias no WhatsApp',
        description:
          'Chame nosso atendimento no WhatsApp informando qual é o seu aparelho (Smart TV Android, TV Box, Fire TV Stick ou celular Android).',
      },
      {
        stepNumber: '02',
        title: 'Instale o aplicativo oficial UniTV',
        description:
          'Receba o passo a passo e o código atualizado de instalação para baixar o aplicativo oficial em poucos minutos.',
      },
      {
        stepNumber: '03',
        title: 'Aproveite 3 dias grátis de acesso completo',
        description:
          'Ative sua avaliação de novo usuário e teste toda a grade e qualidade da plataforma durante 3 dias sem qualquer custo.',
      },
    ],
    importantNotice:
      'O Teste Grátis de 3 dias é válido exclusivamente para novos usuários (primeira ativação/instalação no dispositivo compatível). Chame nossa equipe no WhatsApp para receber o guia de instalação e liberar sua avaliação gratuita.',
  },
  plans: [
    {
      id: 'mensal',
      name: 'Plano Mensal',
      cardTitle: 'Recarga UniTV Mensal',
      periodSubtitle: 'Período mensal',
      periodShort: 'MENSAL',
      daysNumber: '30',
      ctaLabel: 'Ver plano mensal',
      periodLabel: '30 dias de acesso',
      durationDays: '30 dias',
      price: 'R$ 29,90',
      equivalentMonthly: 'R$ 29,90 / mês · Sem fidelidade',
      featured: false,
      description: 'Ideal para quem deseja comprar ou renovar por 30 dias com flexibilidade mês a mês e sem fidelidade.',
      features: [
        'Acesso completo à plataforma UniTV por 30 dias',
        'Código de recarga oficial de 16 dígitos via PIX',
        'Compatível com Smart TV Android, TV Box, Fire Stick e Celular',
        'Suporte passo a passo para ativação via WhatsApp',
      ],
      whatsappMessage: 'Olá! Quero comprar a recarga/renovação do Plano Mensal (30 dias - R$ 29,90) no app da UniTV.',
      seoTitle: 'Plano Mensal UniTV 30 Dias — Recarga R$ 29,90',
      seoDescription:
        'Compre o Plano Mensal UniTV (30 dias) por R$ 29,90. Gift Card com código de 16 dígitos via PIX, ativação imediata e suporte no WhatsApp.',
      heroBadge: 'Gift Card Digital · 30 Dias de Acesso',
      heroSubtitle:
        'A opção mais flexível para ativar ou renovar seu aplicativo UniTV por 30 dias completos, sem contrato de fidelidade e com código enviado na hora pelo WhatsApp.',
      idealFor: [
        'Quem quer comprar a primeira recarga UniTV pagando o menor valor inicial',
        'Quem prefere renovar mês a mês sem assumir compromisso trimestral ou anual',
        'Usuários com saldo próximo do vencimento que desejam somar mais 30 dias imediatos',
      ],
      detailParagraphs: [
        'O Plano Mensal da UniTV (Gift Card de 30 dias) oferece acesso completo à plataforma em Smart TVs Android, TV Box, Amazon Fire TV Stick e celulares Android por R$ 29,90. É um plano 100% pré-pago: não existe cobrança automática no cartão nem multa de cancelamento.',
        'Assim que o pagamento via PIX é confirmado no atendimento pelo WhatsApp, você recebe seu código numérico exclusivo de 16 dígitos. Basta acessar Perfil > Código de Recarga dentro do app da UniTV para liberar ou estender imediatamente sua assinatura.',
      ],
      planFaqs: [
        {
          question: 'Quanto custa o Plano Mensal UniTV de 30 dias?',
          answer:
            'O Gift Card da Recarga UniTV Mensal (30 dias) custa R$ 29,90, sem taxa extra e sem fidelidade. O pagamento via PIX libera o código de 16 dígitos rapidamente pelo WhatsApp.',
        },
        {
          question: 'O Plano Mensal renova automaticamente no cartão?',
          answer:
            'Não. Todos os planos são pré-pagos. Após os 30 dias, você só renova quando quiser adquirir uma nova recarga pelo nosso atendimento.',
        },
        {
          question: 'Posso usar o código de 30 dias para renovar uma conta já existente?',
          answer:
            'Sim. Se você já usa o aplicativo UniTV e ainda possui dias ativos, os 30 dias do novo código de recarga são somados cumulativamente à validade atual da sua conta.',
        },
      ],
    },
    {
      id: 'trimestral',
      name: 'Plano Trimestral',
      cardTitle: 'Recarga UniTV Trimestral',
      periodSubtitle: 'Período trimestral',
      periodShort: 'TRIMESTRAL',
      daysNumber: '90',
      ctaLabel: 'Ver plano trimestral',
      periodLabel: '90 dias de acesso',
      durationDays: '90 dias',
      price: 'R$ 79,90',
      equivalentMonthly: 'Equivalente a R$ 26,63 / mês',
      savingsLabel: 'Economia no trimestre',
      featured: true,
      description: 'Excelente equilíbrio entre economia e comodidade para manter seu acesso ativo por 3 meses.',
      features: [
        'Acesso completo à plataforma UniTV por 90 dias',
        'Código de recarga oficial de 16 dígitos via PIX',
        'Compatível com Smart TV Android, TV Box, Fire Stick e Celular',
        'Atendimento prioritário via WhatsApp durante todo o período',
      ],
      whatsappMessage: 'Olá! Quero comprar a recarga/renovação do Plano Trimestral (90 dias - R$ 79,90) no app da UniTV.',
      seoTitle: 'Plano Trimestral UniTV 90 Dias — Recarga R$ 79,90',
      seoDescription:
        'Assine o Plano Trimestral UniTV (90 dias) por R$ 79,90 (R$ 26,63/mês). Código de 16 dígitos entregue na hora via PIX com suporte no WhatsApp.',
      heroBadge: 'Mais Escolhido · 90 Dias de Acesso',
      heroSubtitle:
        'Nosso plano favorito para quem busca economia real e praticidade: 3 meses completos de acesso no app da UniTV por R$ 79,90 (equivalente a R$ 26,63 por mês).',
      idealFor: [
        'Quem já conhece a UniTV e não quer se preocupar em renovar todo mês',
        'Famílias que querem economizar R$ 9,80 em relação a 3 recargas mensais avulsas',
        'Clientes que buscam o melhor equilíbrio entre investimento e tempo de acesso',
      ],
      detailParagraphs: [
        'O Plano Trimestral da UniTV é o Gift Card mais escolhido pelos nossos clientes. Com R$ 79,90 você garante 90 dias contínuos de entretenimento, o que reduz o valor proporcional para R$ 26,63 por mês — uma economia imediata frente ao valor mensal avulso.',
        'A entrega do código de recarga de 16 dígitos é realizada diretamente no WhatsApp logo após a confirmação do PIX. Seja para uma nova ativação ou para renovação antecipada, os 90 dias são aplicados sem perder nenhum dia restante da sua conta.',
      ],
      planFaqs: [
        {
          question: 'Qual a economia do Plano Trimestral UniTV?',
          answer:
            'Três recargas mensais avulsas de R$ 29,90 somariam R$ 89,70. Com o Plano Trimestral por R$ 79,90, você economiza R$ 9,80 e paga o equivalente a R$ 26,63 por mês.',
        },
        {
          question: 'O código de 90 dias é enviado na hora?',
          answer:
            'Sim. Após confirmar o pagamento via PIX no WhatsApp, enviamos seu código de recarga de 16 dígitos imediatamente durante nosso horário de atendimento.',
        },
        {
          question: 'Em quais aparelhos o Plano Trimestral funciona?',
          answer:
            'Funciona em Smart TV Android/Google TV, TV Box Android, Amazon Fire TV Stick e celulares ou tablets Android compatíveis com o aplicativo UniTV.',
        },
      ],
    },
    {
      id: 'semestral',
      name: 'Plano Semestral',
      cardTitle: 'Recarga UniTV Semestral',
      periodSubtitle: 'Período semestral',
      periodShort: 'SEMESTRAL',
      daysNumber: '180',
      ctaLabel: 'Ver plano semestral',
      periodLabel: '180 dias de acesso',
      durationDays: '180 dias',
      price: 'R$ 159,90',
      equivalentMonthly: 'Equivalente a R$ 26,65 / mês',
      savingsLabel: 'Mais comodidade por 6 meses',
      featured: false,
      description: 'Indicado para quem busca tranquilidade por meio ano inteiro sem precisar renovar todo mês.',
      features: [
        'Acesso completo à plataforma UniTV por 180 dias',
        'Código de recarga oficial de 16 dígitos via PIX',
        'Compatível com Smart TV Android, TV Box, Fire Stick e Celular',
        'Suporte técnico completo via WhatsApp',
      ],
      whatsappMessage: 'Olá! Quero comprar a recarga/renovação do Plano Semestral (180 dias - R$ 159,90) no app da UniTV.',
      seoTitle: 'Plano Semestral UniTV 180 Dias — Recarga R$ 159,90',
      seoDescription:
        'Garanta 180 dias de UniTV com o Plano Semestral por R$ 159,90. Gift Card de recarga 16 dígitos via PIX, renovação cumulativa e suporte no WhatsApp.',
      heroBadge: 'Gift Card Digital · 180 Dias de Acesso',
      heroSubtitle:
        'Mantenha o app da UniTV ativo por meio ano inteiro com apenas uma recarga de 180 dias por R$ 159,90, pagando menos que o plano mensal avulso.',
      idealFor: [
        'Usuários recorrentes que preferem fazer apenas duas renovações por ano',
        'Quem quer travar o valor de R$ 26,65/mês por 6 meses sem surpresas',
        'Residências com uso diário em Smart TV, TV Box ou Fire TV Stick',
      ],
      detailParagraphs: [
        'O Gift Card Semestral da UniTV garante 180 dias consecutivos de acesso completo por R$ 159,90 — equivalente a R$ 26,65 por mês. É a escolha certa para quem quer esquecer renovações mensais e manter a programação sempre liberada por meio ano.',
        'Após a compra via WhatsApp, nosso atendimento envia seu código oficial de 16 dígitos e acompanha todo o processo de resgate no app da UniTV. Caso ainda existam dias restantes no seu acesso, o novo período é somado normalmente.',
      ],
      planFaqs: [
        {
          question: 'Quanto sai por mês no Plano Semestral UniTV?',
          answer:
            'No Plano Semestral de R$ 159,90 por 180 dias, o valor equivale a R$ 26,65 por mês, gerando economia de R$ 19,50 comparado a 6 mensalidades de R$ 29,90.',
        },
        {
          question: 'Preciso pagar em parcelas ou à vista?',
          answer:
            'O valor de R$ 159,90 é pago no PIX com confirmação e liberação imediatas do código. Se preferir cartão de crédito, consulte as condições diretamente no WhatsApp.',
        },
        {
          question: 'Tenho suporte caso troque de TV Box ou Smart TV durante os 6 meses?',
          answer:
            'Sim. Desde que sua conta esteja vinculada no app da UniTV, você conta com nosso suporte humanizado pelo WhatsApp para reinstalar e continuar usando seus dias ativos.',
        },
      ],
    },
    {
      id: 'anual',
      name: 'Plano Anual',
      cardTitle: 'Recarga UniTV Anual',
      periodSubtitle: 'Período anual',
      periodShort: 'ANUAL',
      daysNumber: '365',
      ctaLabel: 'Ver plano anual',
      periodLabel: '365 dias de acesso',
      durationDays: '365 dias',
      price: 'R$ 289,90',
      equivalentMonthly: 'Equivalente a R$ 24,15 / mês',
      savingsLabel: 'Menor valor mensal',
      featured: false,
      description: 'O melhor custo-benefício anual para quem já conhece e utiliza a UniTV diariamente.',
      features: [
        'Acesso completo à plataforma UniTV por 365 dias',
        'Código de recarga oficial de 16 dígitos via PIX',
        'Compatível com Smart TV Android, TV Box, Fire Stick e Celular',
        'Acompanhamento e suporte dedicado via WhatsApp o ano inteiro',
      ],
      whatsappMessage: 'Olá! Quero comprar a recarga/renovação do Plano Anual (365 dias - R$ 289,90) no app da UniTV.',
      seoTitle: 'Plano Anual UniTV 365 Dias — Recarga R$ 289,90',
      seoDescription:
        'Melhor custo-benefício: Plano Anual UniTV (365 dias) por R$ 289,90 (R$ 24,15/mês). Recarga 16 dígitos via PIX e suporte VIP pelo WhatsApp.',
      heroBadge: 'Melhor Custo-Benefício · 365 Dias de Acesso',
      heroSubtitle:
        'Um ano inteiro de UniTV pagando o menor valor proporcional por mês: R$ 289,90 por 365 dias (equivalente a apenas R$ 24,15/mês) com suporte VIP.',
      idealFor: [
        'Quem quer pagar o menor preço mensal possível (R$ 24,15/mês)',
        'Quem já usa e aprova a UniTV no dia a dia e quer 1 ano inteiro sem preocupações',
        'Famílias que desejam economizar mais de R$ 68 em comparação ao plano mensal',
      ],
      detailParagraphs: [
        'O Gift Card Anual da UniTV é a alternativa de maior economia do nosso catálogo: por R$ 289,90 você assegura 365 dias completos de acesso, reduzindo o custo equivalente para R$ 24,15 por mês — uma economia de R$ 68,90 em relação a 12 recargas mensais.',
        'Além do preço reduzido, o comprador do Plano Anual conta com entrega ágil do código de 16 dígitos via PIX e acompanhamento dedicado pelo WhatsApp durante todo o período de vigência da assinatura.',
      ],
      planFaqs: [
        {
          question: 'Qual é a economia real do Plano Anual UniTV?',
          answer:
            'Pagando 12 mensalidades avulsas de R$ 29,90 o total seria R$ 358,80. No Plano Anual por R$ 289,90, você economiza R$ 68,90 e paga o equivalente a R$ 24,15 por mês.',
        },
        {
          question: 'O Plano Anual cobre exatamente quantos dias?',
          answer:
            'O Gift Card Anual libera 365 dias corridos a partir da ativação no aplicativo da UniTV — ou soma 365 dias ao saldo já existente na sua conta.',
        },
        {
          question: 'Como recebo meu código anual após pagar?',
          answer:
            'O código oficial de 16 dígitos é enviado diretamente no seu WhatsApp logo após a confirmação do PIX, junto com o passo a passo de ativação e vinculação da conta.',
        },
      ],
    },
  ],
  paymentMethods: [
    {
      name: 'Pix (Envio Rápido)',
      detail: 'Pagamento à vista via chave Pix ou QR Code com confirmação imediata.',
      releaseTime: 'Envio ágil após confirmação no atendimento',
    },
    {
      name: 'Cartão de Crédito',
      detail: 'Consulte condições de pagamento via link seguro diretamente com nossa equipe.',
      releaseTime: 'Liberação após aprovação da operadora',
    },
  ],
  commercialDisclaimer:
    'Este site atua como portal comercial autorizado dedicado à comercialização de códigos de ativação/recarga e suporte de instalação ao usuário UniTV. Os valores e condições comerciais apresentados na tabela são referenciais e podem ser confirmados ou ajustados diretamente no atendimento via WhatsApp.',
};

export function buildWhatsAppUrl(baseNumber: string, message: string): string {
  const cleanNumber = baseNumber.replace(/\D/g, '');
  const fullNumber = cleanNumber.startsWith('55') ? cleanNumber : `55${cleanNumber}`;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}
