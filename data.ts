import { profile, type RecordDog } from "./training";
export const city = { id: "poa", label: "Porto Alegre, RS", country: "Brasil" };
export const areas =
  "Moinhos de Vento|Petrópolis|Menino Deus|Bela Vista|Cidade Baixa|Bom Fim|Partenon|Tristeza|Santana|Centro Histórico|Ipanema|Azenha|Rio Branco|Auxiliadora|Jardim Botânico".split(
    "|",
  );
export const specialties = [
  "Filhotes",
  "Obediência",
  "Comportamento",
  "Socialização",
  "Passeio",
  "Agilidade",
];
export function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
}
export function day(n = 0) {
  const d = new Date(Date.now() - 3 * 3600000);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export const dateLabel = (s: string) => s.split("-").reverse().join("/");
export const money = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export function person(name: string, area: string) {
  return {
    name,
    area,
    city: city.id,
    active: true,
    dogs: [] as string[],
    profiles: [] as RecordDog[],
    favorites: [] as number[],
  };
}
export function professional(name: string, area: string, i: number) {
  const skills = [
    specialties[i % 6],
    specialties[(i + 1 + Math.floor(i / 6)) % 6],
  ];
  const descriptions = [
    "Ajudo famílias a criar rotinas de sono, higiene e brincadeiras com o filhote.",
    "Ensino comandos de forma positiva com exercícios curtos em casa.",
    "Trabalho a confiança de cães inseguros com atividades graduais.",
    "Preparo encontros tranquilos com outros cães e pessoas.",
    "Pratico caminhadas com guia solta e atenção ao tutor.",
    "Desenvolvo coordenação e foco com circuitos e jogos de faro.",
  ];
  return {
    name,
    area,
    city: city.id,
    active: true,
    approved: true,
    paid: true,
    years: 2 + ((i * 7) % 14),
    bio: descriptions[i % 6],
    skills,
    services: [{ title: "Aula individual", price: 65 + ((i * 15) % 120) }],
    slots: Array.from(
      { length: 8 },
      (_, j) => day(j + 1) + " " + (j % 2 ? "15:00" : "09:00"),
    ),
    clients: [] as string[],
  };
}
export type Review = {
  p: number;
  u: number;
  stars: number;
  text: string;
  visible: boolean;
  lesson: number;
};
export type Booking = {
  p: number;
  u: number;
  dog: string;
  slot: string;
  service: string;
  price: number;
  status: string;
};
export function seed() {
  const pros =
    "Rafael Prado|Camila Nunes|Bruno Leal|Juliana Rosa|André Pires|Mariana Luz|Caio Mota|Bianca Reis|Theo Amaral|Carina Lago|Diego Soares|Ana Vidal|Lucas Viana|Nina Alves|Leandro Brito|Lara Ramos|Otávio Lopes|Clara Torres|Mateus Braga|Iara Rocha|Ivan Cruz|Rita Lima|Hugo Flores|Letícia Dias|Pedro Salles|Aline Moura|Davi Porto|Mel Silveira|Fábio Assis|Lia Serra"
      .split("|")
      .map((n, i) => professional(n, areas[i % areas.length], i));
  const users = ["Bia Machado", "Léo Martins", "Luna Costa"].map((n, i) => ({
    ...person(n, areas[i]),
    profiles: [profile()],
    dogs: [["Pipoca", "Chico", "Amora"][i]],
    favorites: i ? [] : [1],
  }));
  const bookings: Booking[] = [0, 1, 2].map((u) => ({
    u,
    p: 0,
    dog: users[u].dogs[0],
    slot: u ? pros[0].slots[u] : day(-2) + " 14:00",
    service: "Aula individual",
    price: 65,
    status: ["Concluída", "Confirmada", "Pendente"][u],
  }));
  const reviews: Review[] = pros.flatMap((_, p) =>
    Array.from({ length: 5 }, (_, i) => ({
      p,
      u: i % 3,
      stars: i === 0 ? 5 - (p % 3) : 5,
      visible: true,
      lesson: -1,
      text: [
        "A aula foi leve e divertida.",
        "Aprendemos exercícios para praticar em casa.",
        "Meu cão ficou mais confiante.",
        "O passeio ficou mais tranquilo.",
        "Gostei muito da paciência nas aulas.",
      ][i],
    })),
  );
  return {
    seedDate: day(),
    pros,
    users,
    bookings,
    reviews,
    u: 0,
    p: 0,
    logged: true,
    messages: [
      { p: 0, u: 0, from: "t", text: "Podemos treinar o passeio?" },
      { p: 0, u: 0, from: "p", text: "Sim! Traga a guia da Pipoca." },
    ],
    alerts: [
      { u: 0, text: "A aula da Pipoca terminou. Conte como foi!", read: false },
    ],
    reports: [{ p: 2, text: "Verificar descrição do serviço", done: false }],
  };
}
export type State = ReturnType<typeof seed>;
interface Repository {
  load(): State;
  save(data: State): void;
}
export const repository: Repository = {
  load() {
    const raw = localStorage.getItem("auau.poa.beta1");
    if (!raw) {
      const initial = seed();
      repository.save(initial);
      return initial;
    }
    const data: State = JSON.parse(raw);
    if (
      !data?.users?.[data.u] ||
      !data.pros?.[data.p] ||
      ![
        data.users,
        data.pros,
        data.reviews,
        data.bookings,
        data.alerts,
        data.messages,
        data.reports,
      ].every(Array.isArray) ||
      !data.pros.every(
        (t) =>
          t.services?.length &&
          Array.isArray(t.slots) &&
          Array.isArray(t.skills),
      )
    )
      throw new Error("Dados locais inválidos");
    // Avance a agenda de exemplo sem repor horários removidos pelo profissional.
    // A versão 2 guardava apenas os nomes. Preserve a ordem e os vínculos das aulas.
    for (const user of data.users) {
      user.profiles = user.dogs.map((_, i) => user.profiles?.[i] ?? profile());
    }
    const today = day();
    if (data.seedDate && data.seedDate < today) {
      const limit = new Date(data.seedDate + "T00:00:00Z");
      limit.setUTCDate(limit.getUTCDate() + 8);
      const last = limit.toISOString().slice(0, 10);
      const newSlots = Array.from(
        { length: 8 },
        (_, j) => day(j + 1) + (j % 2 ? " 15:00" : " 09:00"),
      ).filter((slot) => slot.slice(0, 10) > last);
      for (const t of data.pros.slice(0, 30)) {
        t.slots = t.slots.filter((s) => s.slice(0, 10) >= today);
        for (const slot of newSlots)
          if (!t.slots.includes(slot)) t.slots.push(slot);
      }
    }
    if (data.seedDate !== today) {
      data.seedDate = today;
      repository.save(data);
    }
    return data;
  },
  save(data) {
    localStorage.setItem("auau.poa.beta1", JSON.stringify(data));
  },
};
