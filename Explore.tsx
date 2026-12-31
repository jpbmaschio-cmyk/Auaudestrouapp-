import { useState } from "react";
import {
  MapPin,
  ArrowRight,
  Heart,
  CalendarDays,
  Dog,
  BookOpen,
  Compass,
} from "lucide-react";
import { areas, specialties } from "./data";

const positions = [
  [54, 17],
  [80, 36],
  [39, 55],
  [72, 21],
  [30, 36],
  [43, 27],
  [82, 58],
  [48, 76],
  [57, 44],
  [18, 23],
  [59, 91],
  [45, 43],
  [58, 31],
  [65, 7],
  [73, 46],
];
export function CityMap({
  counts,
  area,
  pick,
}: {
  counts: number[];
  area: string;
  pick: (s: string) => void;
}) {
  return (
    <>
      <h2>Porto Alegre no mapa</h2>
      <p>
        Os números indicam os perfis da busca em cada bairro. Toque em um ponto
        para ver os nomes. Mapa ilustrativo, sem escala.
      </p>
      <div className="citymap">
        <svg viewBox="0 0 400 390" preserveAspectRatio="none" aria-hidden>
          <defs>
            <pattern
              id="blocks"
              width="28"
              height="32"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(27)"
            >
              <rect width="28" height="32" fill="#f8f3e7" />
              <rect width="24" height="28" fill="#eae6d7" rx="3" />
            </pattern>
          </defs>
          <rect width="400" height="390" fill="url(#blocks)" />
          <path
            fill="#beddbd"
            d="M293 0h107v90l-42-38-47 6zM124 119l26-20 29 25-31 25zm168 153 36-35 72 46v107H285l34-54zm-57-75 56-28 37 26-41 25zM155 267l33-36 42 25-9 32z"
          />
          <g fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round">
            <path d="M54 90L246 35 400 65M83 100L309 146 400 178M89 112L165 169 400 250M136 221L238 248 393 87M163 166L211 78 338 0M171 0L91 111 146 215 200 289 212 390M279 0L220 109 192 161 172 226 240 357 296 390" />
            <path
              stroke="#f5c88f"
              strokeWidth="5"
              d="M40 79Q213 55 248 130T203 272L244 390M54 87Q293 162 400 124"
            />
          </g>
          <path
            fill="#aedfe4"
            stroke="#76c5cc"
            strokeWidth="3"
            d="M-3 -5H142L96 42 52 66Q18 76 65 110L93 133 110 198Q122 236 153 244L146 285Q112 295 143 320L178 346Q209 357 176 394H-3Z"
          />
          <path fill="#b2d6b4" d="M0 0h90L25 36 0 28zm4 59 18-12 13 9-14 12z" />
          <g fill="#235f69" fontSize="15" fontWeight="800">
            <text x="19" y="231">
              Guaíba
            </text>
            <text x="364" y="27">
              N
            </text>
            <path d="M370 33l-7 19 7-4 7 4z" />
          </g>
        </svg>
        {positions.map(([x, y], i) => (
          <button
            key={i}
            type="button"
            style={{ left: x + "%", top: y + "%" }}
            aria-label={areas[i] + ": " + counts[i]}
            title={areas[i]}
            aria-pressed={area === areas[i]}
            onClick={() => pick(areas[i])}
          >
            {counts[i]}
          </button>
        ))}
      </div>
      <label>
        Bairro selecionado
        <select value={area} onChange={(e) => pick(e.target.value)}>
          <option value="">Todos os bairros</option>
          {areas.map((s, i) => (
            <option value={s} key={s}>
              {s} ({counts[i]})
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
const lessons = [
  [
    "Filhotes",
    "Crie uma rotina previsível",
    "Após comer, brincar ou acordar, leve o filhote ao local de higiene. Recompense assim que ele acertar. Em acidentes, limpe com calma e ajuste os intervalos.",
  ],
  [
    "Obediência",
    "Ensine o nome",
    "Em um ambiente calmo, diga o nome uma vez. Quando o cão olhar para você, marque o acerto com “isso” e ofereça uma recompensa. Repita em sessões curtas.",
  ],
  [
    "Comportamento",
    "Reconheça o desconforto",
    "Se o cão enrijecer, se afastar ou rosnar, dê espaço. Evite forçar contato ou punir o aviso. Procure um veterinário se houver mudança súbita de comportamento.",
  ],
  [
    "Socialização",
    "Apresente novidades aos poucos",
    "Comece longe do movimento. Deixe seu cão observar e recompense a calma. Aumente a distância se ele se assustar. Ele não precisa cumprimentar todos.",
  ],
  [
    "Passeio",
    "Pratique com a guia solta",
    "Escolha um trajeto tranquilo. Pare se a guia esticar. Quando o cão voltar a atenção a você e a guia afrouxar, recompense e retome o passeio.",
  ],
  [
    "Agilidade",
    "Comece no chão",
    "Monte um caminho largo entre cones sobre piso firme e antiderrapante. Conduza o cão devagar, sem saltos. Termine antes que ele se canse.",
  ],
];
export function Tips({ search }: { search: (s: string) => void }) {
  return (
    <>
      <h2>Dicas de adestramento</h2>
      <p>
        Seis exercícios com reforço positivo. Respeite o ritmo e as pausas do
        seu cão.
      </p>
      {lessons.map(([s, title, body]) => (
        <article key={s}>
          <small>
            <BookOpen size={16} />
            {s}
          </small>
          <strong>{title}</strong>
          <p>{body}</p>
          <button onClick={() => search(s)}>
            Buscar profissionais <ArrowRight size={16} />
          </button>
        </article>
      ))}
    </>
  );
}
const faq = [
  [
    "Como escolher um adestrador?",
    "Responda ao questionário ou filtre por bairro, preço, nota, experiência e horário. O mapa usa a busca atual. Limpe os filtros para ver toda a cidade.",
  ],
  [
    "Como comparar perfis?",
    "Marque Comparar em dois ou três cartões. Abra Ver comparação para conferir preços, horários, avaliações e especialidades lado a lado.",
  ],
  [
    "Como agendar ou cancelar?",
    "Abra um perfil, escolha o cão, serviço e horário e solicite a aula. Em Agenda, cancele uma aula futura. A área Adestrador permite simular a confirmação.",
  ],
  [
    "Como participar como profissional?",
    "Em Adestrador, cadastre um perfil fictício e adicione horários. Ative o plano simulado e aprove o cadastro em Conta → Painel administrativo → Profissionais e assinaturas.",
  ],
  [
    "Como instalar no celular ou tablet?",
    "No Safari, toque em Compartilhar e Adicionar à Tela de Início. No Chrome para Android, use o menu e Instalar aplicativo. Abra uma vez com internet antes de testar offline.",
  ],
  [
    "Meus dados são compartilhados?",
    "Os registros ficam neste navegador. Todos os papéis são simulados e acessíveis no aparelho. Não insira informações pessoais. A restauração apaga alterações locais e repõe os dados de exemplo.",
  ],
];
export function Help() {
  return (
    <>
      <h2>Central de ajuda</h2>
      <a className="view" href="#tutorial">
        Iniciar tutorial <Compass />
      </a>
      {faq.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <a href="#legal">Privacidade e termos de uso</a>
    </>
  );
}
export function Tutorial({ start }: { start: (s: string) => void }) {
  const [step, setStep] = useState(0),
    [goal, setGoal] = useState(""),
    [saved, mark] = useState(false);
  return (
    <>
      <h2>Conheça o AUAUDESTROU</h2>
      <article className="tour">
        <small>Passo {step + 1} de 3 • Exemplo interativo</small>
        <progress value={step + 1} max="3" />
        {step === 0 ? (
          <>
            <strong>
              <Dog /> O que seu cão precisa?
            </strong>
            <p>Escolha uma especialidade para começar a busca.</p>
            <div className="actions">
              {specialties.map((s) => (
                <button
                  key={s}
                  aria-pressed={goal === s}
                  onClick={() => setGoal(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </>
        ) : step === 1 ? (
          <>
            <strong>Experimente salvar um perfil</strong>
            <p>
              Toque no coração. Na busca, os perfis marcados ficam em Favoritos.
            </p>
            <button aria-pressed={saved} onClick={() => mark(!saved)}>
              <Heart fill={saved ? "currentColor" : "none"} />
              {saved ? "Exemplo salvo" : "Favoritar exemplo"}
            </button>
          </>
        ) : (
          <>
            <strong>
              <CalendarDays /> Escolha o horário
            </strong>
            <p>
              Abra um perfil de {goal}, escolha o cão e um horário livre.
              Acompanhe o pedido em Agenda. Nenhuma aula real será marcada.
            </p>
          </>
        )}
        <div className="actions">
          {step > 0 && (
            <button onClick={() => setStep(step - 1)}>Anterior</button>
          )}
          <button
            className="primary"
            disabled={step === 0 ? !goal : step === 1 && !saved}
            onClick={() => (step === 2 ? start(goal) : setStep(step + 1))}
          >
            {step === 2 ? "Ver adestradores" : "Continuar"}
          </button>
        </div>
      </article>
      <a href="#">Pular tutorial</a>
    </>
  );
}
export const budgets = [
  "Qualquer",
  "Até R$ 80",
  "Até R$ 100",
  "Até R$ 130",
  "Até R$ 180",
];
export const periods = ["Qualquer", "Manhã", "Tarde", "Noite"];
export function matchesPeriod(slot: string, period: string) {
  const h = Number(slot.slice(11, 13));
  return (
    period === "Qualquer" || period === periods[h < 12 ? 1 : h < 18 ? 2 : 3]
  );
}
export function ceiling(s: string) {
  return Number(s.split(" ").pop()) || Infinity;
}
export type Answers = {
  dog: string;
  goal: string;
  area: string;
  budget: string;
  period: string;
};
export function Quiz({
  dogs,
  submit,
}: {
  dogs: string[];
  submit: (a: Answers) => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit(Object.fromEntries(new FormData(e.currentTarget)) as Answers);
      }}
    >
      <label>
        Qual cão precisa de ajuda?
        <select name="dog">
          {[...dogs, "Outro cão"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        Qual é o objetivo principal?
        <select name="goal">
          {[
            "Adaptar um filhote",
            "Aprender comandos",
            "Trabalhar o comportamento",
            "Socializar com segurança",
            "Caminhar sem puxar",
            "Praticar agilidade",
          ].map((s, i) => (
            <option key={s} value={specialties[i]}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label>
        Em qual bairro?
        <select name="area">
          {["Sem preferência", ...areas].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        Quanto pode gastar por aula?
        <select name="budget">
          {budgets.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        Qual é o melhor turno?
        <select name="period">
          {periods.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <button className="primary">Ver recomendações</button>
    </form>
  );
}
