// Todas as informações editáveis do restaurante ficam centralizadas neste arquivo.
// Para atualizar horários, depoimentos, galeria ou eventos, edite apenas aqui.

export const business = {
  name: "Josephina Culinaria",
  shortDescription:
    "Restaurante de culinária Ítalo-Brasileira com ambiente reservado e intimista.",
  category: "Restaurante Ítalo-Brasileiro",
  city: "Lençóis Paulista",
  state: "SP",
  address: {
    street: "Av. São Francisco de Assis, 595",
    city: "Lençóis Paulista",
    state: "SP",
    zip: "18683-727",
    full: "Av. São Francisco de Assis, 595 - Lençóis Paulista - SP, CEP 18683-727",
  },
  phoneDisplay: "(14) 99647-6767",
  phoneE164: "5514996476767",
  instagramHandle: "@josephinaculinaria",
  instagramUrl: "https://www.instagram.com/josephinaculinaria/",
  averageTicket: "R$ 140–160 por pessoa",
  // Defina como true somente após confirmar oficialmente a nota e o link do Google Business.
  googleRating: {
    confirmed: true,
    value: "4,9",
    outOf: "5",
    reviewCount: 18,
    // Preencher com a URL oficial do perfil do Google Business antes de ativar o botão.
    profileUrl: "",
  },
} as const;

export type DayHours = {
  day: string;
  hours: string;
  closed?: boolean;
};

export const openingHours: DayHours[] = [
  { day: "Segunda-feira", hours: "Fechado", closed: true },
  { day: "Terça-feira", hours: "Fechado", closed: true },
  { day: "Quarta-feira", hours: "Fechado", closed: true },
  { day: "Quinta-feira", hours: "19h às 22h30" },
  { day: "Sexta-feira", hours: "19h às 22h30" },
  { day: "Sábado", hours: "19h às 22h30" },
  { day: "Domingo", hours: "12h às 15h" },
];

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "A Josephina", href: "#essencia" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Gastronomia", href: "#gastronomia" },
  { label: "Galeria", href: "#galeria" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Localização", href: "#localizacao" },
];

export const brandPillars = [
  {
    number: "01",
    title: "Sabores autorais",
    description:
      "Uma cozinha que conecta inspiração italiana e identidade brasileira.",
  },
  {
    number: "02",
    title: "Ambiente intimista",
    description:
      "Um espaço acolhedor, reservado e cercado por detalhes que convidam a permanecer.",
  },
  {
    number: "03",
    title: "Serviço cuidadoso",
    description: "Hospitalidade presente em cada etapa da experiência.",
  },
];

export const gastronomyCategories = [
  {
    title: "Massas e risotos",
    description: "Receitas de raiz italiana, preparadas com técnica e calma.",
    placeholderLabel: "Foto: massas e risotos",
  },
  {
    title: "Pizzas artesanais",
    description: "Massa de fermentação lenta e ingredientes selecionados.",
    placeholderLabel: "Foto: pizza artesanal",
  },
  {
    title: "Pratos autorais",
    description: "Criações que unem tradição e identidade da casa.",
    placeholderLabel: "Foto: prato autoral",
  },
  {
    title: "Vinhos e harmonizações",
    description: "Uma seleção pensada para acompanhar cada momento à mesa.",
    placeholderLabel: "Foto: vinhos e harmonizações",
  },
];

export const experienceDetails = [
  "Ambiente reservado",
  "Atendimento atencioso",
  "Gastronomia autoral",
  "Seleção de vinhos",
];

export type WeeklyExperience = {
  day: string;
  title: string;
  description: string;
  hours: string;
};

export const weeklyExperiences: WeeklyExperience[] = [
  {
    day: "Quinta",
    title: "Quinta-feira",
    description: "Jantar, pizzas artesanais e experiências especiais.",
    hours: "19h às 22h30",
  },
  {
    day: "Sexta",
    title: "Sexta-feira",
    description: "Uma noite para descobrir os sabores da casa.",
    hours: "19h às 22h30",
  },
  {
    day: "Sábado",
    title: "Sábado",
    description: "Jantar à la carte em um ambiente intimista.",
    hours: "19h às 22h30",
  },
  {
    day: "Domingo",
    title: "Domingo",
    description: "Almoço especial para aproveitar sem pressa.",
    hours: "12h às 15h",
  },
];

// Bloco de experiência/evento temporário (ex.: Trattoria Josephina, jantares harmonizados).
// Mantenha "active: false" até que um evento real e confirmado seja definido.
export const featuredExperience = {
  active: false,
  backgroundLabel: "Foto: evento em destaque",
  title: "",
  date: "",
  description: "",
  price: "",
  includedItems: [] as string[],
  reservationLink: "",
};

export type Testimonial = {
  name: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Dominique Fontana Ustulin",
    quote:
      "Comida excelente, capricho em cada detalhe... feito tudo com muito amor.",
  },
  {
    name: "Virgilio Franceschi Neto",
    quote: "Ambiente super agradável, equipe atenciosa e serviço muito bom.",
  },
  {
    name: "Antonio de Castro",
    quote:
      "Atendimento maravilhoso, com uma comida deliciosa, vale muito a pena ir lá.",
  },
];

export type GalleryImage = {
  label: string;
  category: string;
  orientation: "portrait" | "landscape";
};

// Substitua cada item por uma foto real do restaurante (Instagram / banco de imagens próprio).
export const galleryImages: GalleryImage[] = [
  { label: "Ambiente à noite", category: "Ambiente", orientation: "portrait" },
  { label: "Jardim externo", category: "Ambiente", orientation: "landscape" },
  { label: "Prato autoral", category: "Gastronomia", orientation: "portrait" },
  { label: "Pizza artesanal", category: "Gastronomia", orientation: "portrait" },
  { label: "Seleção de vinhos", category: "Vinhos", orientation: "landscape" },
  { label: "Detalhes da mesa", category: "Ambiente", orientation: "portrait" },
  { label: "Equipe em ação", category: "Equipe", orientation: "landscape" },
  { label: "Salão interno", category: "Ambiente", orientation: "portrait" },
];

// Grade do Instagram — substitua pelos links reais das publicações.
export const instagramPosts = Array.from({ length: 6 }).map((_, i) => ({
  label: `Publicação ${i + 1}`,
  url: business.instagramUrl,
}));

export const whatsappDefaultMessage =
  "Olá! Gostaria de consultar a disponibilidade para uma reserva na Josephina Culinaria.";

export function buildWhatsAppLink(message: string = whatsappDefaultMessage) {
  return `https://wa.me/${business.phoneE164}?text=${encodeURIComponent(message)}`;
}
