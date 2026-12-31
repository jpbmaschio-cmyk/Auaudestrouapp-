# AUAUDESTROU 3.1.0

Aplicativo existente de Porto Alegre, RS · https://auaudestrouapp.vercel.app/

## Mudanças

- O aplicativo inicia sem contas, adestradores, comentários, avaliações, conversas, agendamentos ou estatísticas simuladas. O diretório exibe a situação do cadastro em Porto Alegre. As rotas antigas de serviços indisponíveis levam a um aviso com caminho para a academia. Foram retirados os painéis e formulários que dependiam das contas de demonstração.
- A academia agora pede o perfil antes do treino. Inclui foto opcional, raça pesquisável com entrada livre e opção sem raça definida, idade em anos, porte, nível, habilidades, comportamentos e objetivos. O usuário pode trocar de cão e editar seu perfil.
- O plano ordena sugestões por objetivos, comportamentos, idade e habilidades informadas ou registradas. A raça não altera a classificação. A duração sugerida é menor para filhotes e cães mais velhos. Há 50 atividades em cinco níveis, missão diária, calendário móvel de sete dias, revisão, diário, metas semanais, gráficos, 30 medalhas e certificados educativos.
- O menu prioriza Início, Cães, Academia, Evolução e Ajustes. Foram mantidos o símbolo, a ilustração, as cores e os ícones. Melhorias de foco, contraste, área de toque e movimento reduzido acompanham os dois temas. A apresentação pública e os materiais com QR Code também foram revisados.
- O PWA mantém o mesmo endereço e escopo. Workbox gera revisões por conteúdo e limpa caches obsoletos. O registro evita o cache HTTP dos scripts do service worker. Há verificação na abertura, na volta à tela, ao recuperar a conexão e manualmente nos ajustes. A versão pronta pode ser aplicada ou adiada. Ao trocar o controlador, a página recarrega.

## Preservação de dados

O formato anterior misturava as contas de demonstração e cães criados pelas pessoas. A migração lê a gravação anterior sem alterá-la. Perfis acrescentados, renomeados ou com dados de treino são mantidos, inclusive se estavam em uma conta de exemplo. Nomes repetidos recebem um sufixo. Os três cães originais intactos são omitidos por posição, nome e ausência de alterações. Um cão recriado no mesmo lugar com o mesmo nome e sem detalhes pode ser indistinguível de um exemplo. A cópia anterior permanece local para recuperação.

O novo armazenamento não inclui as contas antigas nem o catálogo fictício. O tema é preservado. Não há envio de fotos ou perfis para uma base externa. Se a gravação falhar, o aplicativo avisa e não substitui o último estado salvo.

## Verificações

| Teste | Resultado |
| --- | --- |
| npm run build | TypeScript e Vite passaram. JavaScript principal de 83,56 kB gzip, ante 102,64 kB na 3.0. Pré-cache de 21 arquivos e 634,61 KiB. |
| npm test | Chromium em desktop, largura 320 px e Pixel 7, WebKit nos perfis iPhone 14 e iPad Pro 11. Passaram o estado vazio, validação de formulário, criação de dois cães, edição, missão, três etapas, revisão, lista de 50 instruções, diário, meta, medalhas, navegação em dois temas, consulta manual e recarga offline. |
| node training.test.mjs | Passaram 150 etapas lógicas, cinco níveis, 30 medalhas, contagem semanal, isolamento entre perfis e recomendações por idade, nível, objetivos, comportamento e habilidades. Mudar apenas a raça manteve a sequência. |
| npm run test:premium | Duas compilações servidas no mesmo endereço local. Em Pixel 7, iPhone 14 e iPad Pro 11, a verificação manual ou o evento de retorno detectou a publicação, o botão aplicou a versão e a tela recarregou. As gravações antiga e nova foram comparadas antes e depois, inclusive com um perfil criado antes da troca. |
| Transição adicional da 3.0 | A compilação anterior real recebeu um cão de teste. Após baixar o novo worker, sair da página e voltar, os três perfis móveis mostraram somente o cão acrescentado. A chave antiga permaneceu idêntica. |
| npm run test:release | O Chromium de computador instalou, abriu em janela independente e desinstalou o PWA de teste. |
| npm run materiais e npm run test:marketing | Geração e leitura dos QR Codes, página pública e entrada na academia passaram em 320, 820 e 1440 px. |
| npm audit e inspeção automatizada | Zero vulnerabilidades conhecidas nas dependências. A busca por formatos comuns de credenciais, telefone, CPF e e-mail não apontou ocorrências. Não equivale a uma auditoria de segurança. |

Em cinco carregamentos locais a 390 px durante os testes, a mediana do evento load foi 468 ms. A verificação dos atalhos e das fontes levou 968 ms na mediana. Não são medições de rede móvel em produção.

## Uso e limitações

1. Na primeira transição da 3.0, abra o aplicativo com internet e aguarde o carregamento. Se ainda vir a versão antiga, feche as janelas do aplicativo e as abas do site e abra novamente. Não desinstale nem limpe os dados.
2. Da 3.1 em diante, use Ajustes → Verificar atualizações. Salve edições pendentes antes de clicar em Atualizar agora. O sistema operacional pode adiar verificações em segundo plano. A primeira carga do cache requer internet.
3. Os perfis de iPhone, iPad e Android são emulações. Instalação física, suspensão real do iOS, VoiceOver, câmera e impressão ainda exigem teste em aparelho. Nem todas as combinações de ações foram testadas.
4. O armazenamento pertence ao navegador ou à instalação. Não há sincronização ou recuperação remota. Apagar os dados do site, trocar de aparelho ou atingir limites do navegador pode afetar a disponibilidade dos perfis.
5. O diretório possui um contrato de integração. Cadastros reais e serviços de profissionais dependem de autenticação, autorização e persistência seguras no servidor. Não há cobranças, Pix ou banco externo.
6. Recomendações usam regras locais e palavras-chave. Não interpretam todos os significados nem substituem avaliação profissional. Interrompa a atividade se o cão demonstrar medo, dor, desconforto ou recusa.
