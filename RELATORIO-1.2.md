# AUAUDESTROU 1.2 BETA
## Relatório de testes e preparação comercial

**Resultado** — Aprovado para demonstração local em Porto Alegre, RS. O produto ainda requer validação em aparelhos físicos e revisão jurídica antes do lançamento comercial. A versão mantém o ícone e o endereço [auaudestrouapp.vercel.app](https://auaudestrouapp.vercel.app).

### Cobertura funcional

| Área | Verificação | Resultado |
|---|---|---|
| Compilação | TypeScript, Vite, manifest, geração de service worker e verificação do arquivo de dependências | Passou |
| Navegação | 38 rotas nos dois temas e em quatro perfis de navegador. Verificação adicional em 320 px de largura, 102 destinos distintos dos links, menu, sino e retorno do perfil ao painel | Passou |
| Tutores | Cadastro fictício, entrada e saída simuladas, ajustes, cadastro e remoção de cão, bloqueio de remoção com aula ativa | Passou |
| Busca | Nome, acentos, especialidade, bairro, faixa de preço, nota, experiência, data, turno, ordenação, combinação, nenhum resultado e limpeza | Passou |
| Perfis e descoberta | 30 páginas com serviços e horários. Marcação e desmarcação de favoritos nos 30 cartões. Comparação limitada a três, questionário com e sem resultados, mapa com 15 marcadores | Passou |
| Aulas e contato | Solicitação, cancelamento, confirmação, conclusão, histórico, publicação de avaliação, mensagens simuladas nos dois papéis e leitura de avisos | Passou |
| Profissionais | Cadastro, seleção e edição, serviços e preços, abertura e remoção de horários, clientes, agenda, estatísticas, ativação e pausa | Passou |
| Administração | Aprovação, controle de perfis, assinaturas, moderação de avaliações, resolução e reabertura de denúncias e gestão de aulas | Passou |
| Comercial | Apresentação, comparativo, seis respostas da FAQ, cinco opções de suporte local, textos legais, simulador e tabela de 12 meses | Passou |
| Orientação | Tutorial, avançar, voltar e pular, dicas, ajuda, restauração com cancelamento e confirmação | Passou |
| PWA | Instalação, abertura em janela independente e desinstalação no Chromium em perfil isolado. Recarga offline nos quatro perfis de teste | Passou no ambiente testado |
| Segurança | Auditoria de dependências, revisão dos arquivos e varredura por padrões de dados pessoais e credenciais | Sem indícios nos padrões verificados |

A suíte de regressão usou larguras de 320, 390, 820 e 1440 px. O roteiro mais detalhado de cadastros, mensagens e moderação rodou em 390 px. A suíte de lançamento percorreu as 38 rotas nos temas claro e escuro em Chromium 156 para computador e Pixel 7 emulado e WebKit 27.2 com perfis de iPhone 14 e iPad Pro 11. Foram 304 combinações de rota, perfil e tema. A verificação mediu transbordamento horizontal e erros de execução, com inspeção visual amostral. Foram exercitadas as ações por tipo de controle e estado representativo. As combinações possíveis de textos livres, horários e cópias repetidas de cada botão não foram esgotadas.

### Conferência financeira

A mensalidade futura é de R$ 20,00 por perfil aprovado, ativo e com plano ativo. Acesso de tutores gratuito e comissão de 0%. O simulador parte da base atual e permite variar a quantidade líquida a partir de fevereiro. O saldo mínimo é zero. Nenhuma projeção registra recebimento real ou muda os perfis.

| Cenário | Resultado anual conferido |
|---|---:|
| 30 planos constantes | R$ 7.200,00 |
| 10 iniciais e acréscimo de 2 por mês | R$ 5.040,00 |
| 10 iniciais e redução de 3 por mês | R$ 440,00 |
| 29 planos após pausar uma assinatura | R$ 6.960,00 |
| 28 planos após segunda pausa | R$ 6.720,00 |

A entrada negativa de planos iniciais foi rejeitada. Restaurar a base trouxe de volta o cálculo original. O relatório anual demonstra cenários, sem histórico contábil real.

### Desempenho e correções

Em cinco aberturas locais do build de produção em contextos novos do Chromium, a mediana do evento de carregamento foi de **186 ms** (171 a 468 ms). A mediana até o teste detectar cartões visíveis e fontes prontas foi de **623 ms** (564 a 1.206 ms). A segunda medição inclui o tempo da automação. Os valores não representam a velocidade de uma rede móvel real.

- A pré-carga offline caiu de 740,90 para 633,69 KiB entre as duas compilações da 1.2, preservando a fonte latina da interface.
- O botão Voltar considera o caminho percorrido, inclusive quando o mesmo perfil é acessado pelo painel profissional.
- O aviso da BETA explicita que perfis são fictícios e assinaturas e agendamentos são simulados. Os campos de nome pedem dados inventados.
- A auditoria completa inicialmente indicou quatro alertas moderados na cadeia de compilação. Após atualizar glob no Workbox e repetir o build e os testes, npm audit retornou zero vulnerabilidades conhecidas. A auditoria das dependências de produção também retornou zero.
- O Vite ignorou diretivas de componentes de servidor da biblioteca de ícones no build de cliente. Isso não impediu a compilação nem a exibição dos ícones.

### Privacidade e limites

A revisão cobriu os arquivos atuais do projeto e os textos do pacote compilado. Foram procurados e-mails, telefones brasileiros, CPF formatado, chaves privadas, segredos atribuídos no código, tokens conhecidos e credenciais em URLs. Não foram encontrados dados pessoais reais ou credenciais nesses padrões. Nomes e conversas são exemplos sintéticos. A varredura não constitui auditoria independente nem cobre credenciais da infraestrutura ou todos os formatos possíveis.

A instalação foi feita em Chromium para computador via protocolo de automação, com janela independente selecionada explicitamente. O WebKit usou bibliotecas temporárias locais. A verificação automática de bibliotecas do Playwright foi dispensada após instalar os componentes necessários no diretório de testes. O motor iniciou e executou os fluxos. Permanecem pendentes instalação pela tela inicial, teclado, gestos, acessibilidade assistiva e comportamento de cache em aparelhos físicos.

Login e administração são abertos para demonstração. Quem usa o mesmo navegador pode consultar e editar os registros. Não existem autenticação segura, sincronização, atendimento humano, pagamentos, banco externo ou envio de campanhas. Não insira dados reais. Os termos e a política de privacidade são provisórios.

### Reprodução

Use o procedimento do README. Execute npm run build, npm test, npm run test:release e npm audit. A suíte de lançamento também aceita o filtro DEVICE com desktop, Pixel 7, iPhone 14, iPad Pro 11 ou pwa e a porta TEST_PORT. Nesta rodada, esses cinco grupos foram executados em portas distintas.
