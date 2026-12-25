// ============================================================================
// ARQUIVO CENTRAL DE CONFIGURAÇÃO DA FORJA FITNESS
// Edite aqui nome, WhatsApp, endereço, horários, preços e links de pagamento.
// Todas as páginas públicas leem diretamente deste arquivo.
// ============================================================================

export interface ModalityItem {
  id: 'Musculação' | 'Funcional' | 'Spinning' | 'Yoga';
  name: string;
  shortDescription: string;
  duration: string;
  level: string;
  imageUrl: string;
  imageAlt: string;
}

export interface PlanItem {
  id: string;
  name: string;
  subtitle: string;
  priceFormatted: string;
  periodLabel: string;
  totalNote?: string;
  highlighted?: boolean;
  badgeText?: string;
  features: string[];
  // Cole aqui o link de checkout criado no painel do Mercado Pago
  mercadoPagoUrl: string;
}

export interface InstructorItem {
  id: string;
  name: string;
  specialty: string;
  cref: string;
  bio: string;
  photoUrl: string;
  photoAlt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const gymConfig = {
  // Identidade e contato principal
  name: 'Forja Fitness',
  tagline: 'Força, constância e resultado no seu ritmo.',
  phoneDisplay: '(11) 99432-1890',
  // Apenas números com DDI + DDD (55 + DDD + número)
  whatsappNumber: '5511994321890',
  whatsappTrialMessage:
    'Olá! Gostaria de agendar uma aula experimental na Forja Fitness.',
  email: 'contato@forjafitness.com.br',
  instagramHandle: '@forjafitness.oficial',
  instagramUrl: 'https://instagram.com/forjafitness.oficial',

  // Endereço e localização
  address: {
    street: 'Av. Paulista, 1420 — Bela Vista',
    cityState: 'São Paulo — SP, CEP 01310-100',
    reference: 'A 200m do Metrô Trianon-Masp • Estacionamento conveniado',
    // URL de incorporação do Google Maps (Substitua pelo iframe "Incorporar um mapa" do seu endereço)
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Av.+Paulista,+1420,+Sao+Paulo+-+SP&output=embed',
    googleMapsLink: 'https://maps.google.com/?q=Av.+Paulista,+1420,+Sao+Paulo+-+SP',
  },

  // Horários de funcionamento visíveis na página inicial e contato
  openingHours: [
    { days: 'Segunda a Sexta', hours: '06:00 às 22:30' },
    { days: 'Sábados', hours: '08:00 às 16:00' },
    { days: 'Domingos e Feriados', hours: '09:00 às 13:00' },
  ],

  // Mídia da seção inicial (Hero)
  hero: {
    headline: 'Construa sua melhor versão todos os dias.',
    subheadline:
      'Estrutura completa de musculação, aulas coletivas com vagas controladas e professores presentes em cada treino.',
    // Foto de alta resolução (usada no celular, conexões lentas e como capa do vídeo)
    fallbackImageUrl:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80',
    fallbackImageAlt: 'Interior moderno e bem iluminado da academia Forja Fitness com área de pesos livres',
    // Vídeo curto e leve reproduzido apenas em telas maiores (desktop)
    desktopVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-man-training-with-battle-ropes-in-a-gym-43472-large.mp4',
  },

  // Modalidades oferecidas
  modalities: [
    {
      id: 'Musculação',
      name: 'Musculação',
      shortDescription:
        'Equipamentos de última geração, área ampla de pesos livres e acompanhamento técnico para hipertrofia, força e condicionamento.',
      duration: 'Horário livre ou guiado',
      level: 'Iniciante ao avançado',
      imageUrl:
        'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Área de musculação com halteres e barras na Forja Fitness',
    },
    {
      id: 'Funcional',
      name: 'Funcional',
      shortDescription:
        'Treinos dinâmicos em circuito que combinam agilidade, força do core e gasto calórico elevado em turmas reduzidas.',
      duration: '60 min',
      level: 'Todos os níveis',
      imageUrl:
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Aula de treinamento funcional com kettlebells e cordas',
    },
    {
      id: 'Spinning',
      name: 'Spinning',
      shortDescription:
        'Ciclismo indoor com bikes ergonômicas, trilha sonora envolvente e variações de carga para melhorar seu fôlego.',
      duration: '50 min',
      level: 'Moderado a intenso',
      imageUrl:
        'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Sala de spinning com bicicletas ergométricas preparadas para aula',
    },
    {
      id: 'Yoga',
      name: 'Yoga',
      shortDescription:
        'Prática guiada de respiração, mobilidade e equilíbrio para aliviar tensões, melhorar a postura e recuperar o corpo.',
      duration: '60 min',
      level: 'Todos os níveis',
      imageUrl:
        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80',
      imageAlt: 'Prática de yoga em estúdio tranquilo e acolhedor',
    },
  ] as ModalityItem[],

  // Planos à venda — substitua `mercadoPagoUrl` pelos seus links reais do Mercado Pago
  plans: [
    {
      id: 'mensal',
      name: 'Plano Mensal',
      subtitle: 'Flexibilidade total para começar hoje',
      priceFormatted: 'R$ 139,90',
      periodLabel: '/mês',
      totalNote: 'Sem taxa de matrícula • Renovação mensal',
      highlighted: false,
      features: [
        'Acesso livre à musculação todos os dias',
        'Aulas coletivas (Funcional, Spinning e Yoga)',
        'Agendamento online pela Área do Aluno',
        'Vestiários com armários e chuveiros',
      ],
      mercadoPagoUrl: 'https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=exemplo-mensal',
    },
    {
      id: 'trimestral',
      name: 'Plano Trimestral',
      subtitle: 'O equilíbrio ideal entre economia e resultado',
      priceFormatted: 'R$ 119,90',
      periodLabel: '/mês',
      totalNote: '3x de R$ 119,90 (total R$ 359,70 no trimestre)',
      highlighted: true,
      badgeText: 'Mais Vendido',
      features: [
        'Tudo o que está no Plano Mensal',
        'Economia de R$ 60,00 no trimestre',
        'Prioridade na reserva de horários de pico',
        '1 aula experimental gratuita para convidado por mês',
      ],
      mercadoPagoUrl: 'https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=exemplo-trimestral',
    },
    {
      id: 'anual',
      name: 'Plano Anual',
      subtitle: 'Melhor custo-benefício para quem treina o ano inteiro',
      priceFormatted: 'R$ 99,90',
      periodLabel: '/mês',
      totalNote: '12x de R$ 99,90 (total R$ 1.198,80 no ano)',
      highlighted: false,
      features: [
        'Tudo o que está no Plano Trimestral',
        'Economia de R$ 480,00 ao ano',
        '2 aulas mensais gratuitas para convidados',
        'Trancamento de até 30 dias em viagens',
      ],
      mercadoPagoUrl: 'https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=exemplo-anual',
    },
  ] as PlanItem[],

  // Equipe de professores
  instructors: [
    {
      id: 'rafael',
      name: 'Rafael Mendes',
      specialty: 'Musculação e Força',
      cref: 'CREF 098412-G/SP',
      bio: 'Especialista em biomecânica e treinamento de força para iniciantes e avançados.',
      photoUrl:
        'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=80',
      photoAlt: 'Professor Rafael Mendes, especialista em musculação e força',
    },
    {
      id: 'camila',
      name: 'Camila Duarte',
      specialty: 'Treinamento Funcional',
      cref: 'CREF 112304-G/SP',
      bio: 'Focada em condicionamento metabólico, mobilidade e evolução segura em grupo.',
      photoUrl:
        'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=700&q=80',
      photoAlt: 'Professora Camila Duarte, especialista em treinamento funcional',
    },
    {
      id: 'lucas',
      name: 'Lucas Ferreira',
      specialty: 'Spinning e Resistência',
      cref: 'CREF 104589-G/SP',
      bio: 'Aulas de alta energia com controle de ritmo cardíaco e foco em resistência.',
      photoUrl:
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=700&q=80',
      photoAlt: 'Professor Lucas Ferreira, especialista em spinning e resistência',
    },
    {
      id: 'marina',
      name: 'Marina Costa',
      specialty: 'Yoga e Mobilidade',
      cref: 'CREF 128940-G/SP',
      bio: 'Conduz práticas de Vinyasa e alongamento profundo para equilíbrio corpo e mente.',
      photoUrl:
        'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80',
      photoAlt: 'Professora Marina Costa, especialista em yoga e mobilidade',
    },
  ] as InstructorItem[],

  // Perguntas frequentes
  faqs: [
    {
      question: 'Como funciona a aula experimental gratuita?',
      answer:
        'Você pode criar sua conta gratuita na Área do Aluno e agendar uma aula disponível na grade, ou falar conosco pelo WhatsApp para reservarmos o melhor horário para você conhecer a academia.',
    },
    {
      question: 'Preciso pagar taxa de matrícula ou fidelidade oculta?',
      answer:
        'Não cobramos taxa de matrícula em nenhum plano. O Plano Mensal pode ser cancelado sem multa antes da próxima cobrança. Os planos Trimestral e Anual garantem desconto progressivo pelo período contratado.',
    },
    {
      question: 'Como faço para agendar minhas aulas coletivas?',
      answer:
        'Após assinar seu plano e acessar a Área do Aluno com seu e-mail e senha, basta escolher a modalidade, o dia e o horário desejado. As vagas são atualizadas em tempo real.',
    },
    {
      question: 'Posso cancelar um agendamento se tiver um imprevisto?',
      answer:
        'Sim! Na própria Área do Aluno você consegue cancelar qualquer aula agendada com 1 clique, liberando a vaga imediatamente para outro colega.',
    },
    {
      question: 'A academia possui vestiários e estacionamento?',
      answer:
        'Sim, contamos com vestiários completos com chuveiros aquecidos, armários individuais (leve seu cadeado) e estacionamento conveniado ao lado da unidade.',
    },
  ] as FaqItem[],
};

// Função auxiliar para gerar link direto do WhatsApp com mensagem pronta
export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage || gymConfig.whatsappTrialMessage
  );
  return `https://wa.me/${gymConfig.whatsappNumber}?text=${message}`;
}
