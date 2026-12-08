export const site = {
  name: "Delta",
  fullName: "Delta Serviços Contábeis LTDA",
  legalName: "Delta Serviços Contábeis LTDA",
  cnpj: "30.811.606/0001-78",
  tagline:
    "Assessoria contábil em Triunfo/RS — precisão nos números, proximidade no atendimento.",
  heroTitle: "Clareza contábil para decidir com segurança",
  whatsapp: [
    {
      display: "(51) 9209-6630",
      href: "https://wa.me/555192096630",
    },
  ],
  address: {
    line1: "Estrada BR 386, KM 411 - Vendinha",
    line2: "Triunfo - RS, 95840-000",
    full: "Estrada BR 386, KM 411 - Vendinha, Triunfo-RS, 95840-000",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Estrada+BR+386+KM+411+Vendinha+Triunfo+RS",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.2!2d-51.719258!3d-29.929528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x951973ad52ba06ef%3A0x7405e2d4c26c456b!2sBR-386%2C%20km%20411%20-%20Vendinha%2C%20Triunfo%20-%20RS!5e0!3m2!1spt-BR!2sbr!4v1712943012345",
  },
  hours: "Segunda a Sexta: 8h às 12h e 13h às 17h",
  instagram: "https://www.instagram.com/deltarscontabilidade/",
  nav: [
    { name: "Início", href: "/" },
    { name: "A Delta", href: "/A-DELTA" },
    { name: "Serviços", href: "/Servicos" },
    { name: "Contato", href: "/Contato" },
  ],
  specialties: [
    {
      title: "Contabilidade para empresas",
      description:
        "Empresas físicas ou online, de produtos ou serviços — assessoria contábil e fiscal eficiente para o seu negócio crescer com segurança.",
    },
    {
      title: "Contabilidade para pessoas físicas",
      description:
        "Pessoa física ou profissional liberal: mantenha-se em dia com as obrigações contábeis e fiscais e foque no que importa no seu dia a dia.",
    },
  ],
  services: [
    {
      title: "Contabilidade",
      description:
        "Consultoria e execução completa para a gestão contábil e planejamento tributário da sua empresa.",
    },
    {
      title: "Financeiro",
      description: "Terceirização do financeiro para organizar o fluxo de caixa e a rotina da empresa.",
    },
    {
      title: "Fiscal",
      description:
        "Consultoria e execução completa para obrigações fiscais e planejamento fiscal.",
    },
    {
      title: "Folha de pagamento",
      description: "Elaboração e processamento completo de folha de pagamento e encargos.",
    },
    {
      title: "Abertura de empresa",
      description:
        "Orientação para MEI, ME, LTDA, S/A e holdings — da escolha do regime à formalização.",
    },
    {
      title: "Registro de marca",
      description: "Proteja os interesses da empresa. Saiba o que é preciso para fazer o registro.",
    },
    {
      title: "Imposto de renda PF",
      description: "Ajuda completa para declarar o imposto de renda de pessoa física.",
    },
    {
      title: "Planejamento tributário",
      description: "Reduza de forma legal a carga tributária e evite penalidades.",
    },
    {
      title: "Regularização societária",
      description: "Agilidade nos processos societários, com praticidade e menor custo.",
    },
  ],
  journey: [
    {
      step: "1",
      title: "Conversa inicial",
      description: "Entendemos o momento da sua empresa e o que precisa ser resolvido.",
    },
    {
      step: "2",
      title: "Transição organizada",
      description: "Cuidamos da mudança de escritório com calma — você acompanha sem atrito.",
    },
    {
      step: "3",
      title: "Rotina com a Delta",
      description: "Processos claros, prazos definidos e um canal direto com a equipe.",
    },
  ],
  essence: [
    {
      title: "Gestão estratégica",
      description:
        "Mais do que números: ajudamos você a tomar decisões com informações ágeis e seguras.",
    },
    {
      title: "Tecnologia",
      description:
        "Ferramentas modernas para otimizar processos e manter a contabilidade atualizada com segurança.",
    },
    {
      title: "Atendimento diferenciado",
      description:
        "Entendemos as dificuldades do seu negócio e oferecemos suporte próximo e objetivo.",
    },
  ],
} as const;

/** Pre-filled WhatsApp messages, one per CTA context. */
export const waMessages = {
  hero: "Olá, equipe Delta! Vim pelo site e quero falar com um contador sobre a minha empresa.",
  heroClient: "Olá, equipe Delta! Quero ser cliente. Podemos conversar sobre a contabilidade da minha empresa?",
  nav: "Olá, equipe Delta! Quero ser cliente. Podem me passar mais informações?",
  fab: "Olá, equipe Delta! Estou no site e gostaria de tirar uma dúvida.",
  das: "Olá, equipe Delta! Quero ajuda para deixar o DAS e os impostos da minha empresa em dia.",
  regime: (faturamento: string, melhor: string) =>
    `Olá, equipe Delta! Fiz a simulação no site com faturamento anual de ${faturamento} e o ${melhor} pareceu mais vantajoso. Quero um diagnóstico tributário da minha empresa.`,
  advisory: "Olá, equipe Delta! Tenho uma dúvida sobre o regime tributário da minha empresa.",
  diagnostico: "Olá, equipe Delta! Quero solicitar o diagnóstico gratuito da minha empresa.",
  trocar: "Olá, equipe Delta! Quero trocar de contador sem burocracia. Como funciona a transição?",
  faq: (pergunta: string) => `Olá, equipe Delta! Li no site sobre "${pergunta}" e quero entender melhor o meu caso.`,
  service: (servico: string) => `Olá, equipe Delta! Tenho interesse em ${servico}. Podemos conversar?`,
} as const;

/** The four core offers shown on the home page. */
export const coreServices = [
  {
    id: "abertura",
    tab: "Abertura",
    title: "Abertura de Empresa",
    kicker: "MEI, ME, LTDA e holdings",
    description:
      "Do CNPJ ao alvará: escolhemos com você o tipo societário, o CNAE e o regime certo antes do primeiro faturamento.",
    points: ["Contrato social e CNPJ", "Inscrições municipal e estadual", "Regime tributário definido desde o início"],
    wa: "abertura de empresa",
  },
  {
    id: "consultiva",
    tab: "Consultiva",
    title: "Contabilidade Consultiva",
    kicker: "Números que viram decisão",
    description:
      "Balancetes, DRE e indicadores explicados em linguagem de dono de empresa, com reunião periódica e canal direto com o contador.",
    points: ["DRE e fluxo de caixa mensais", "Indicadores de margem e custo", "BPO financeiro opcional"],
    wa: "contabilidade consultiva",
  },
  {
    id: "tributario",
    tab: "Tributário",
    title: "Planejamento Tributário",
    kicker: "Redução legal de impostos",
    description:
      "Comparamos Simples Nacional, Lucro Presumido e Lucro Real com os seus números reais e revisamos o enquadramento todo ano.",
    points: ["Simulação entre regimes", "Revisão de CNAE e anexo", "Recuperação de créditos quando aplicável"],
    wa: "planejamento tributário",
  },
  {
    id: "pessoal",
    tab: "Pessoal",
    title: "Departamento Pessoal",
    kicker: "Folha sem sustos",
    description:
      "Admissões, folha, férias, rescisões, eSocial e FGTS Digital com prazos controlados e conferência antes de cada envio.",
    points: ["Folha e pró-labore", "eSocial, DCTFWeb e FGTS Digital", "Admissões e rescisões"],
    wa: "departamento pessoal e folha de pagamento",
  },
] as const;

export const faq = [
  {
    q: "Como funciona a troca de contador?",
    a: "Você assina conosco e nós cuidamos do resto: pedimos ao escritório anterior a documentação, conferimos as obrigações pendentes e assumimos a rotina sem interromper a sua operação.",
  },
  {
    q: "Atendem empresas fora de Triunfo?",
    a: "Sim. Atendemos presencialmente em Triunfo/RS e região e de forma 100% digital em todo o Brasil, com documentos e reuniões online.",
  },
  {
    q: "Qual regime tributário é melhor para mim?",
    a: "Depende do faturamento, da atividade, da folha e da margem. Fazemos a simulação entre Simples Nacional, Lucro Presumido e Lucro Real com os seus números antes de recomendar.",
  },
  {
    q: "Vocês atendem MEI e profissionais liberais?",
    a: "Atendemos. Para MEI orientamos a formalização e o momento certo de migrar para ME; para profissionais liberais cuidamos do carnê-leão e da declaração de IR.",
  },
  {
    q: "Quanto custa a contabilidade?",
    a: "O valor depende do porte, do regime e do volume de notas e funcionários. Após uma conversa rápida enviamos uma proposta objetiva, sem taxas escondidas.",
  },
] as const;

export const primaryWhatsApp = site.whatsapp[0].href;

export function whatsappWithText(text: string) {
  return `${primaryWhatsApp}?text=${encodeURIComponent(text)}`;
}
