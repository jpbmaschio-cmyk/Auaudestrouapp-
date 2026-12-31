import { plan } from "./plan";
import { dateLabel } from "./data";
import { useState } from "react";
import { BookOpen, CheckCircle2, Clock, ChevronRight } from "lucide-react";
import { day } from "./data";
import { levels, skillNames, summary, type ViewProps } from "./training";
import { DogHead } from "./Progress";

const course = [
  [
    [
      "Olhou, ganhou",
      "Em um cômodo calmo, diga o nome uma vez. Marque com “isso” quando o cão olhar e ofereça uma recompensa.",
    ],
    [
      "A palavra que anuncia",
      "Diga “isso” suavemente e entregue uma porção pequena da alimentação habitual. Repita com pausas para criar uma associação agradável.",
    ],
    [
      "Quatro patas no chão",
      "Ao cumprimentar o cão, observe quando as quatro patas estiverem apoiadas. Recompense junto ao chão e faça uma pausa.",
    ],
    [
      "Conhecer o peitoral",
      "Mostre um peitoral confortável à distância. Recompense qualquer olhar ou aproximação voluntária. Deixe o cão decidir se quer cheirar.",
    ],
    [
      "Conhecer o tapete",
      "Em piso firme, coloque um tapete antiderrapante. Recompense quando o cão se aproximar ou colocar uma pata nele.",
    ],
    [
      "Uma pessoa tranquila",
      "Peça a uma pessoa conhecida que se sente de lado, sem tocar. Recompense o cão por observar à distância que escolher.",
    ],
    [
      "Farejar à vista",
      "Deixe um pouco da alimentação habitual à vista sobre uma superfície limpa. Convide o cão a procurar e elogie quando encontrar.",
    ],
    [
      "Alvo na palma",
      "Apresente a palma aberta ao lado do focinho, sem tocar. Recompense quando o cão se aproximar para cheirar.",
    ],
    [
      "Explorar um tecido",
      "Estenda uma toalha bem presa ao piso. Deixe o cão investigar livremente e recompense a curiosidade, mesmo que apenas olhe.",
    ],
    [
      "Duas opções",
      "Coloque dois brinquedos seguros e adequados ao porte no chão. Deixe o cão escolher e inicie uma brincadeira curta com o preferido.",
    ],
  ],
  [
    [
      "Nome em outro lugar",
      "Em outro cômodo tranquilo, diga o nome uma vez. Recompense o olhar e permita que volte a explorar.",
    ],
    [
      "Sinal de liberação",
      "Ao terminar uma interação, diga “livre” e indique um espaço seguro para explorar. Elogie o primeiro passo espontâneo.",
    ],
    [
      "Pausa antes da brincadeira",
      "Mostre um brinquedo conhecido. Assim que o cão fizer uma breve pausa por vontade própria, marque e ofereça o brinquedo.",
    ],
    [
      "Um passo junto",
      "Com peitoral ajustado e guia frouxa, caminhe um passo em casa. Recompense o cão perto de você e faça uma pausa.",
    ],
    [
      "Deitar por escolha",
      "Observe o cão no tapete. Quando se deitar espontaneamente, deposite uma recompensa ao lado das patas sem interromper o descanso.",
    ],
    [
      "Sons suaves",
      "Em volume quase imperceptível, reproduza um som doméstico familiar por um segundo. Ofereça uma recompensa e desligue. Pare se houver sobressalto.",
    ],
    [
      "Procura simples",
      "Deixe o cão ver você colocar uma pequena recompensa ao lado da caminha. Diga “procure” e celebre a descoberta.",
    ],
    [
      "Escova à vista",
      "Apresente a escova sem aproximá-la do corpo. Recompense a investigação voluntária e retire a escova antes que haja desconforto.",
    ],
    [
      "Caminho aberto",
      "Disponha duas almofadas afastadas em piso firme. Convide o cão a caminhar entre elas e recompense cada aproximação. Deixe outra saída aberta.",
    ],
    [
      "Escolher onde descansar",
      "Prepare dois espaços tranquilos com água acessível. Observe a escolha e ofereça carinho apenas se o cão pedir aproximação.",
    ],
  ],
  [
    [
      "Olhar com distração leve",
      "Deixe um brinquedo parado ao fundo. Recompense o cão quando escolher olhar para você. Aumente a distância se for difícil.",
    ],
    [
      "Voltar até você",
      "Dentro de casa, a dois passos do cão, faça um convite alegre com “vem”. Recompense ao chegar e libere para explorar novamente.",
    ],
    [
      "Esperar um instante",
      "Antes de iniciar um jogo familiar, observe uma pausa de um segundo. Diga “vamos” e comece a brincadeira como recompensa.",
    ],
    [
      "Mudança de direção",
      "Em local cercado, com guia frouxa, anuncie “aqui” antes de uma curva ampla. Recompense o cão por acompanhar sem puxar a guia.",
    ],
    [
      "Pausa depois do jogo",
      "Após uma brincadeira leve, ofereça o tapete e um ambiente silencioso. Recompense uma postura relaxada e dê tempo para descansar.",
    ],
    [
      "Visita sem contato",
      "Combine com uma visita que ignore o cão ao entrar. Mantenha espaço para recuar e recompense a observação tranquila.",
    ],
    [
      "Duas pistas",
      "Coloque uma porção pequena de alimento perto de uma de duas toalhas presas ao chão. Deixe o cão descobrir pelo cheiro sem mover os tecidos.",
    ],
    [
      "Queixo na mão",
      "Apresente a mão aberta abaixo do queixo. Marque um apoio espontâneo, recompense e retire a mão. Nunca segure o focinho.",
    ],
    [
      "Contorno amplo",
      "Em piso livre, convide o cão a seguir a palma em volta de uma cadeira estável. Recompense o percurso lento sem exigir uma volta completa.",
    ],
    [
      "Pausa por iniciativa",
      "Durante um jogo calmo, pare por alguns segundos. Se o cão voltar a convidar, retome. Se ele se afastar, respeite o fim da atividade.",
    ],
  ],
  [
    [
      "Retomar o foco",
      "Em local familiar e seguro, permita alguns segundos de exploração. Marque o olhar espontâneo e recompense liberando outra exploração.",
    ],
    [
      "Dois sinais conhecidos",
      "Convide o cão a tocar a palma e depois a ir ao tapete. Recompense cada ação separadamente e pare se ele precisar de ajuda.",
    ],
    [
      "Passagem tranquila",
      "Com uma porta interna aberta e segura, recompense uma pausa ao seu lado. Convide o cão a atravessar com você, sem bloquear sua passagem.",
    ],
    [
      "Passeio com farejo",
      "Em trecho calmo, recompense alguns passos de guia frouxa com acesso a um ponto seguro para cheirar. Acompanhe o ritmo do cão.",
    ],
    [
      "Tapete em novo cômodo",
      "Leve o tapete a um ambiente familiar diferente. Recompense a aproximação e uma pausa tranquila. Mantenha uma rota de saída.",
    ],
    [
      "Movimento à distância",
      "Peça a uma pessoa conhecida que caminhe devagar ao longe. Recompense o cão por observar com corpo relaxado. Encerre se ele quiser se afastar.",
    ],
    [
      "Trilha curta",
      "Em área limpa, faça uma linha de três porções minúsculas de alimento habitual. Dê o sinal de busca e deixe o cão seguir o cheiro no próprio ritmo.",
    ],
    [
      "Consentimento para escovar",
      "Se o cão já procura a escova, faça um movimento leve no ombro e recompense. Afaste a escova e só repita se ele quiser se aproximar.",
    ],
    [
      "Percurso em curva",
      "Posicione três objetos grandes e estáveis bem afastados. Guie com um alvo de mão em curvas suaves, recompensando cada trecho em piso plano.",
    ],
    [
      "Solicitar uma pausa",
      "Ofereça o tapete como opção durante um exercício conhecido. Recompense se o cão decidir ir até lá e encerre a sessão para descansar.",
    ],
  ],
  [
    [
      "Foco em dois ambientes",
      "Em dois ambientes seguros, capture um olhar espontâneo em cada um. Recompense e dê uma pausa longa entre as tentativas.",
    ],
    [
      "Convite entre pessoas",
      "Duas pessoas conhecidas ficam perto em ambiente fechado. Uma por vez convida o cão com “vem” e recompensa a aproximação. Não chame se ele estiver descansando.",
    ],
    [
      "Alternância de turnos",
      "Em um jogo com dois brinquedos equivalentes, ofereça o segundo quando o cão soltar o primeiro espontaneamente. Não retire objetos da boca.",
    ],
    [
      "Rota com escolhas",
      "Em espaço cercado, caminhe com guia frouxa até uma bifurcação segura. Deixe o cão escolher a direção e recompense ao retomar o contato.",
    ],
    [
      "Descanso em companhia",
      "Em ambiente tranquilo, sente-se perto do tapete enquanto outra pessoa conhecida lê à distância. Recompense sinais de relaxamento e permita sair.",
    ],
    [
      "Observar sem interagir",
      "Em passeio tranquilo com guia e peitoral, observe pessoas ao longe. Recompense o cão por voltar a atenção ao tutor ou escolher se afastar. Evite aproximações.",
    ],
    [
      "Busca em três pontos",
      "Com o cão presente, deixe três porções pequenas em locais baixos e acessíveis de um cômodo livre. Convide à busca e ajude apontando se necessário.",
    ],
    [
      "Rotina de cuidados",
      "Convide o cão a apoiar o queixo na palma. Se continuar relaxado, aproxime a escova conhecida e recompense. Ao levantar a cabeça, interrompa imediatamente.",
    ],
    [
      "Mapa de texturas",
      "Disponha dois tapetes seguros lado a lado, sem desnível. Convide o cão a explorar no próprio ritmo, recompensando a direção que escolher.",
    ],
    [
      "Sessão escolhida pelo cão",
      "Ofereça a escolha entre um alvo de mão conhecido e o tapete. Reforce a decisão com brincadeira ou descanso e encerre enquanto o cão estiver confortável.",
    ],
  ],
];
export const activities = course.flatMap((group, level) =>
  group.map(([title, instruction], skill) => ({
    title,
    instruction,
    level,
    skill,
    minutes: 1 + Math.min(3, Math.floor((level + (skill % 3)) / 2)),
  })),
);
export function Academy({ d, route, update }: ViewProps) {
  const i = Number(route.split("/")[1]) || 0,
    t = d,
    dog = t.profiles[i];
  const m = dog && summary(dog, day());
  const [level, choose] = useState(dog ? Math.max(dog.level, m.level) : 0);
  if (!dog) return <a href="#caes">Cadastre um cão para iniciar</a>;
  const name = t.dogs[i],
    week = plan(dog),
    short = +dog.age < 1 || +dog.age >= 8;
  const done = dog.entries.some(
    (e) => e.date === day() && (e.stage === 2 || e.activity === undefined),
  );
  function openActivity(id: number) {
    choose(activities[id].level);
    requestAnimationFrame(() => {
      const box = document.getElementById(
        "exercise" + id,
      ) as HTMLDetailsElement;
      if (box) {
        box.open = true;
        box.querySelector("summary")?.focus();
        box.scrollIntoView({ block: "center" });
      }
    });
  }
  return (
    <>
      <DogHead d={d} route={route} />
      <div className="premiumSummary">
        <small>
          <BookOpen size={18} /> ACADEMIA AUAU
        </small>
        <h2>Plano de {name}</h2>
        <p>
          {m.count} de 50 atividades concluídas por {t.dogs[i]}
        </p>
      </div>
      <a href={"#editar/" + i}>Editar perfil e objetivos</a>
      <article className="mission">
        <small>MISSÃO DE HOJE · {dateLabel(day())}</small>
        <h2>{activities[week[0].id].title}</h2>
        <p>
          {done
            ? name + " já treinou hoje. Que tal descansar?"
            : "Convide " +
              name +
              " para uma prática curta. Se preferir, escolha outra atividade."}
        </p>
        <p>
          Meta semanal · {m.weekly} de {dog.weekly} práticas
        </p>
        <progress
          max={dog.weekly}
          value={Math.min(dog.weekly, m.weekly)}
          aria-label="Meta semanal"
        />
        <button onClick={() => openActivity(week[0].id)}>Ver missão</button>
      </article>
      <details className="week">
        <summary>Calendário dos próximos 7 dias</summary>
        <p>
          Objetivo de {name} · {dog.goal}. As sugestões se adaptam às
          habilidades e aos registros. Respeite os dias de descanso.
        </p>
        {week.map(({ date, id }) => (
          <button key={date} onClick={() => openActivity(id)}>
            {dateLabel(date).slice(0, 5)} · {activities[id].title}
          </button>
        ))}
      </details>
      <p>
        {short ? "Prefira sessões de até um minuto com " + name + ". " : ""}
        Ajuste os materiais ao porte {dog.size.toLowerCase()} e mantenha o piso
        firme.
      </p>
      <p>
        Reforce escolhas voluntárias com elogios, brincadeira ou alimento
        habitual adequado. Use um local seguro e permita pausas. Encerre se
        houver medo, cansaço, dor ou recusa. Para dificuldades persistentes,
        procure orientação profissional.
      </p>
      <label>
        Dificuldade
        <select value={level} onChange={(e) => choose(+e.target.value)}>
          {levels.map((s, j) => (
            <option key={j} value={j}>
              {s} • {m.totals[j]}/10
            </option>
          ))}
        </select>
      </label>
      <a className="view" href={"#evolucao/" + i}>
        Evolução e certificados <ChevronRight />
      </a>
      {activities.map((a, j) => {
        if (a.level !== level) return null;
        const n = m.progress[j];
        return (
          <details id={"exercise" + j} className="lesson" key={j}>
            <summary>
              {j + 1}. {a.title}
              <small>
                <Clock size={14} />
                {short ? 1 : a.minutes} min • {levels[level]} •{" "}
                {n === 3 ? "Concluída" : n + "/3 etapas"}
              </small>
            </summary>
            <p>
              <b>
                {skillNames[a.skill]} com {name}
              </b>{" "}
              • {a.instruction}
            </p>
            <ol>
              {[
                "Prepare o ambiente e a recompensa.",
                "Pratique sem pressa, aceitando pausas.",
                "Encerre com uma experiência agradável.",
              ].map((s, k) => (
                <li key={s} className={n > k ? "checked" : ""}>
                  {s}
                </li>
              ))}
            </ol>
            <progress aria-label={"Etapas de " + a.title} max="3" value={n} />
            {n < 3 ? (
              <button
                className="primary"
                onClick={() =>
                  update(
                    (x) => {
                      const dog = x.profiles[i];
                      const before =
                        dog.entries.find((e) => e.activity === j)?.stage || 0;
                      if (before !== n) return;
                      dog.entries.unshift({
                        date: day(),
                        percent: m.values[a.skill],
                        skill: a.skill,
                        activity: j,
                        stage: n + 1,
                        note:
                          a.title +
                          " • " +
                          (n === 2 ? "Concluída" : "Etapa " + (n + 1)),
                      });
                      if (n === 2)
                        x.alerts.unshift({
                          text: t.dogs[i] + " concluiu " + a.title + "!",
                          read: false,
                        });
                    },
                    name +
                      (n === 2
                        ? " concluiu a atividade!"
                        : " • Etapa registrada"),
                  )
                }
              >
                {
                  [
                    "Ambiente pronto",
                    "Prática realizada",
                    "Concluir atividade",
                  ][n]
                }
              </button>
            ) : (
              <>
                <strong>
                  <CheckCircle2 />
                  Concluída
                </strong>
                <button
                  onClick={() =>
                    update(
                      (x) => {
                        x.profiles[i].entries.unshift({
                          date: day(),
                          skill: a.skill,
                          note: "Revisão • " + a.title,
                          percent: m.values[a.skill],
                        });
                      },
                      "Revisão de " + name + " registrada",
                    )
                  }
                >
                  Registrar revisão
                </button>
              </>
            )}
          </details>
        );
      })}
      <p>
        As etapas acompanham a prática. Atualize a porcentagem observada de cada
        habilidade no diário.
      </p>
      <a href={"#diario/" + i}>Abrir diário</a>
    </>
  );
}
