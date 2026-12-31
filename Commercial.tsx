import { useState } from "react";
import {
  CalendarDays,
  MessageCircle,
  MapPin,
  ChevronRight,
  Store,
  BadgePercent,
  ChartColumn,
} from "lucide-react";
import { money, day } from "./data";
export const fee = 20;
const benefits = [
  [
    "Divulgação",
    "Compare profissionais por bairro.",
    "Exiba especialidades e preços na busca e no mapa.",
  ],
  [
    "Agenda",
    "Escolha um horário para cada cão.",
    "Abra horários e acompanhe pedidos de aula.",
  ],
  [
    "Atendimento",
    "Converse e avalie a experiência.",
    "Organize conversas e clientes no painel.",
  ],
  [
    "Custo da plataforma",
    "Grátis, sem mensalidade.",
    "R$ 20,00 por mês. Comissão de 0% nas aulas.",
  ],
];
const questions = [
  [
    "Quanto custa anunciar?",
    "A mensalidade prevista é de R$ 20,00 por perfil profissional. O acesso dos tutores continua gratuito. Esta BETA não cobra, não renova e não coleta dados financeiros.",
  ],
  [
    "Existe comissão por aula?",
    "Não. A comissão é de 0%. O profissional define os preços. Uma aula de R$ 100,00 representa R$ 0,00 de comissão para a plataforma.",
  ],
  [
    "Quando meu perfil aparece?",
    "Na demonstração, complete o cadastro, ative o plano simulado e aprove o perfil na administração. Perfis aprovados, ativos e com plano ativo aparecem em Porto Alegre. Adicione horários para receber pedidos simulados.",
  ],
  [
    "Posso pausar e voltar depois?",
    "Sim. Em Adestrador → Minha assinatura, pause ou reative o plano. A pausa retira o perfil da busca e mantém os registros locais, inclusive aulas já agendadas. Não há multa nem cobrança nesta simulação.",
  ],
  [
    "O anúncio garante clientes?",
    "Não há garantia de contatos ou faturamento. Os tutores, anúncios e pedidos da BETA são fictícios e ficam no navegador.",
  ],
  [
    "O que acontece no lançamento?",
    "Esta demonstração não se transforma em assinatura real. Condições comerciais, termos e privacidade serão revisados antes do lançamento.",
  ],
];
function jump(path: string, label: string) {
  return (
    <a className="view" href={"#" + path}>
      {label}
      <ChevronRight size={17} />
    </a>
  );
}
export function Intro() {
  return (
    <>
      <div className="promo">
        <small>PORTO ALEGRE • RS</small>
        <h2>Seu trabalho, do primeiro contato à próxima aula</h2>
        <p>
          Por apenas R$ 20 por mês, divulgue seu trabalho e alcance novos
          clientes!
        </p>
        {jump("proregistro", "Experimentar cadastro fictício")}
      </div>
      <article className="perks">
        {benefits.map(([label, , value], i) => {
          const Icon = [MapPin, CalendarDays, MessageCircle, BadgePercent][i];
          return (
            <div key={label}>
              <Icon />
              <div>
                <strong>{label}</strong>
                <p>{value}</p>
              </div>
            </div>
          );
        })}
      </article>
      <p>
        Preço futuro. Na BETA, os anúncios, as assinaturas e as reservas são
        simulações locais, sem cobrança.
      </p>
      {jump("planos", "Comparar benefícios")}
      {jump("assinatura", "Perguntas sobre a assinatura")}
      {jump("pro", "Acessar painel demonstrativo")}
    </>
  );
}
export function ComparePlans() {
  return (
    <>
      <h2>Planos do AUAUDESTROU</h2>
      <div className="planGrid">
        <article>
          <small>Tutores</small>
          <strong>Grátis</strong>
        </article>
        <article>
          <small>Adestradores</small>
          <strong>R$ 20 por mês</strong>
        </article>
      </div>
      <article className="comparePlans">
        <div className="columns">
          <b>Tutores</b>
          <b>Adestradores</b>
        </div>
        {benefits.map(([label, t, p]) => (
          <div key={label}>
            <small>{label}</small>
            <div className="columns">
              <div>{t}</div>
              <div>{p}</div>
            </div>
          </div>
        ))}
      </article>
      <p>
        Preço futuro do plano profissional. Sem pagamentos ou comissões na BETA.
        As aulas têm preços ilustrativos definidos pelos profissionais.
      </p>
      {jump("conta", "Conta do tutor")}
      {jump("anunciar", "Conheça o plano profissional")}
      {jump("proregistro", "Cadastrar profissional")}
      {jump("proplano", "Gerenciar assinatura simulada")}
      {jump("assinatura", "Perguntas sobre a assinatura")}
    </>
  );
}
export function FAQ() {
  return (
    <>
      <h2>Perguntas sobre a assinatura</h2>
      {questions.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      {jump("proplano", "Minha assinatura")}
      {jump("suporte", "Suporte")}
    </>
  );
}
const topics = [
  [
    "Perfil fora da busca",
    "Confira o perfil selecionado em Adestrador. Verifique se foi aprovado, se está ativo e se o plano está ativo. Limpe os filtros de busca.",
    "pro",
    "Ver perfil selecionado",
  ],
  [
    "Dúvida sobre assinatura",
    "Não há cobranças na BETA. A pausa e a ativação só afetam os dados locais.",
    "assinatura",
    "Consultar dúvidas do plano",
  ],
  [
    "Problema com a aula",
    "Em Agenda, confira o status e cancele aulas futuras. Se o horário estiver ocupado, escolha outro.",
    "agenda",
    "Abrir agenda",
  ],
  [
    "Instalação ou atualização",
    "Abra o endereço no navegador com internet, recarregue e confira a versão. No Safari, use Compartilhar → Adicionar à Tela de Início. No Android, use Instalar aplicativo no menu do Chrome.",
    "ajuda",
    "Central de ajuda",
  ],
  [
    "Dados locais",
    "Ao trocar de navegador ou aparelho, os dados não são sincronizados. A restauração em Conta apaga alterações locais e repõe os exemplos.",
    "legal",
    "Ler termos e privacidade",
  ],
];
export function Support() {
  const [topic, change] = useState(0),
    [, body, path, label] = topics[topic];
  return (
    <>
      <h2>Suporte</h2>
      <p>
        Orientação automática da BETA. Nenhuma mensagem é enviada a terceiros.
        Não informe dados reais.
      </p>
      <label>
        Em que podemos ajudar?
        <select value={topic} onChange={(e) => change(+e.target.value)}>
          {topics.map(([s], i) => (
            <option value={i} key={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <article aria-live="polite">
        <strong>{topics[topic][0]}</strong>
        <p>{body}</p>
        {jump(path, label)}
      </article>
      {jump("ajuda", "Mais perguntas frequentes")}
    </>
  );
}
export function Legal() {
  return (
    <>
      <h2>Termos de uso provisórios</h2>
      <p>
        Versão 3.0 PREMIUM BETA • Termos e política sujeitos a revisão antes do
        lançamento comercial.
      </p>
      <article>
        <strong>Finalidade e limites</strong>
        <p>
          Esta demonstração de Porto Alegre, RS, usa perfis fictícios. Cadastro,
          aprovação, mensagens, assinatura, avaliações, denúncias e agendamentos
          são simulados. Nenhuma ação contrata aulas, confirma qualificações ou
          gera pagamentos.
        </p>
        <p>
          O tutor usa a plataforma gratuitamente. O preço profissional previsto
          é R$ 20,00 mensais, sem comissão. Não há contratação automática ao fim
          da BETA.
        </p>
        <strong>Uso responsável</strong>
        <p>
          Use apenas dados inventados. Não publique informações pessoais,
          financeiras ou de terceiros. As dicas não substituem avaliação
          veterinária ou orientação individual. Priorize o bem-estar do cão.
        </p>
      </article>
      <h2>Política de privacidade provisória</h2>
      <article>
        <strong>O que fica salvo</strong>
        <p>
          O navegador armazena o tema e os dados da demonstração, incluindo
          contas, cães, conversas, favoritos e aulas, para retomar seu teste.
          Arquivos do aplicativo ficam em cache para uso offline. O simulador
          não envia dados nem guarda cenários após sair da página.
        </p>
        <strong>Acesso e conservação</strong>
        <p>
          Os papéis não têm controle de acesso real. Qualquer pessoa com acesso
          a este navegador pode consultar ou alterar registros. A hospedagem
          pode processar dados técnicos, como IP e horário de acesso, ao servir
          o site.
        </p>
        <strong>Como apagar</strong>
        <p>
          Use Conta → Restaurar dados de demonstração para repor os exemplos.
          Para remover também configurações e cache, apague os dados deste site
          no navegador. Não há cópia de segurança externa.
        </p>
      </article>
      {jump("suporte", "Consultar suporte local")}
    </>
  );
}
export function Forecast({ active }: { active: number }) {
  const [initial, setInitial] = useState(String(active)),
    [delta, setDelta] = useState("0");
  const valid = /^\d{1,5}$/.test(initial) && /^-?\d{1,4}$/.test(delta);
  const year = day().slice(0, 4);
  const rows = Array.from({ length: 12 }, (_, m) => {
    const n = Math.max(0, Number(initial) + Number(delta) * m);
    return {
      month: new Date(2020, m, 1).toLocaleString("pt-BR", { month: "long" }),
      n,
      total: n * fee,
    };
  });
  const annual = rows.reduce((s, r) => s + r.total, 0);
  return (
    <>
      <h2>Faturamento simulado</h2>
      <article>
        <strong>
          <Store size={20} /> Base da demonstração
        </strong>
        <p>
          {active} perfis ativos, aprovados e com plano ativo × {money(fee)} ={" "}
          <b>{money(active * fee)} por mês</b>.
        </p>
        <p>Sem comissão. As aulas não entram na receita.</p>
      </article>
      <article className="scenario">
        <strong>
          <ChartColumn size={20} /> Simulador anual
        </strong>
        <label>
          Assinaturas em janeiro
          <input
            type="number"
            min="0"
            max="99999"
            value={initial}
            onChange={(e) => setInitial(e.target.value)}
          />
        </label>
        <label>
          Variação líquida mensal
          <input
            type="number"
            min="-9999"
            max="9999"
            value={delta}
            onChange={(e) => setDelta(e.target.value)}
          />
        </label>
        <small>
          Use um número negativo para simular queda. O mínimo é zero
          assinaturas. O cenário não altera os perfis.
        </small>
        <button
          onClick={() => {
            setInitial(String(active));
            setDelta("0");
          }}
        >
          Usar base atual
        </button>
      </article>
      {valid ? (
        <>
          <h2>Relatório de receitas • {year}</h2>
          <p>
            Projeção fictícia de janeiro a dezembro, sem despesas ou impostos. O
            cenário usa a mesma variação a partir de fevereiro.
          </p>
          <article className="ledger">
            <small>Total anual projetado</small>
            <strong aria-live="polite">{money(annual)}</strong>
            <p>Média mensal de {money(annual / 12)}</p>
            <table>
              <thead>
                <tr>
                  <th>Mês</th>
                  <th>Planos</th>
                  <th>Receita</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.month}>
                    <th scope="row">{r.month}</th>
                    <td>{r.n}</td>
                    <td>{money(r.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
        </>
      ) : (
        <p role="alert">
          Use números inteiros. Informe de 0 a 99.999 assinaturas e variação
          entre −9.999 e 9.999.
        </p>
      )}
    </>
  );
}
