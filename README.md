# AUAUDESTROU 3.0 PREMIUM BETA

PWA de demonstração para Porto Alegre, RS. A interface usa React, TypeScript, Vite e recursos locais. Executa em hospedagem estática HTTPS sem API, chaves, Supabase ou conta do ChatGPT.

## Teste no mesmo navegador

- A conta inicial é Bia Machado. Use Conta → Sair para simular outro login ou Conta → Cadastrar novo tutor para criar uma conta e cadastrar um cão.
- Pesquise Rafael Prado. Solicite uma aula, abra Adestrador → Gerenciar aulas, confirme e conclua a aula. Volte a Agenda e avalie. Veja o aviso no sino.
- Use Adestrador para trocar de profissional, editar serviços, adicionar horários e abrir conversas. Novos profissionais devem ativar o plano simulado de R$ 20 e receber aprovação em Conta → Painel administrativo → Profissionais e assinaturas. Adicione horários para receber reservas.
- A administração também modera avaliações e denúncias. Os dados de exemplo incluem 30 adestradores ilustrados, 3 tutores, conversas, avaliações e aulas.
- As funções são simulações abertas. Não há autenticação segura, cobrança, envio de mensagens externas ou sincronização entre aparelhos. Use nomes inventados. Limpar os dados do site restaura a demonstração. Ao instalar no iOS, os dados podem ficar separados dos do Safari.

## Execução

Node 22.12+ e npm. Execute npm ci, depois npm run dev. Para produção, use npm run build. Execute npm start para visualizar dist em localhost:3000. O service worker é gerado para produção. Depois do build, npm test inicia o servidor de teste na porta 4191. Instale Chromium com npx playwright install chromium caso necessário ou indique o caminho em CHROMIUM.

data.ts define os modelos, cidade, dados iniciais e a interface Repository. Para um backend futuro, substitua a persistência local por uma camada assíncrona com permissões por papel e validação de conflitos de agenda no servidor. main.tsx contém as telas e os fluxos. As rotas usam fragmentos de URL.

## Publicação gratuita pelo iPad

1. Salve o ZIP de publicação em Arquivos, sem descompactar. Se for gerar outro, compacte o conteúdo de dist com index.html na raiz do ZIP.
2. Entre em https://dash.cloudflare.com no Safari. Abra Workers & Pages → Create application → Pages → Direct Upload ou Upload assets.
3. Escolha um nome disponível, por exemplo auaudestrou-poa-beta. Selecione o ZIP em Arquivos e toque em Deploy site. Use a URL pages.dev exibida depois do deploy. Para atualizar, use Create deployment no mesmo projeto.
4. Alternativa com implantação automática no Cloudflare Pages: crie um projeto do tipo Connect to Git, autorize o repositório privado, escolha main, comando npm run build e diretório dist. Projetos Direct Upload e Git são modalidades diferentes.
5. Na Vercel, abra https://vercel.com/new, conecte GitHub, autorize Auaudestrouapp-, escolha Import, Vite e Deploy. vercel.json define build e saída. Confira se a URL de produção abre em aba privada sem login. Verifique os termos do plano escolhido antes de qualquer uso comercial.
6. No Safari, abra a URL HTTPS de produção e toque em Compartilhar → Adicionar à Tela de Início → Adicionar. Ative Abrir como App da Web se disponível. No Android, use o menu do Chrome → Instalar aplicativo. Abra online antes de testar offline.

## Novidades da versão 1.1

- Mapa local ilustrativo de Porto Alegre com 15 bairros. Os números acompanham a busca e os filtros. Não há geolocalização.
- Comparação de até três perfis ativos, com preços, serviços e próxima vaga. O questionário considera objetivo, faixa de preço e turno disponível. A ordem favorece o bairro escolhido, a nota e o preço.
- Na página inicial, use o ícone de lua ou sol para alternar o tema. A preferência fica em auau.theme. O aplicativo respeita a opção de reduzir movimento do sistema.
- Tutorial interativo, dicas de reforço positivo, ajuda e planos demonstrativos acessíveis pela conta.
- Conta → Restaurar dados de demonstração exige confirmação. Repõe os exemplos na chave auau.poa.beta1 sem apagar o tema ou outras chaves do navegador. Dados existentes da BETA continuam disponíveis na mesma origem.
- Segurança na hospedagem com restrições de conteúdo, permissões do navegador e política de referência. São medidas adicionais para a demonstração local. Não habilitam contas privadas reais.

## Versão 1.2 BETA

- Abra Adestrador → Conhecer benefícios para experimentar a apresentação. Planos compara os dois públicos. A FAQ, o suporte local e os textos legais são demonstrativos. Não há atendimento externo.
- Em Administração → Simulador e relatório de receitas, o número de planos elegíveis inicia a projeção de janeiro. A variação líquida em unidades se aplica de fevereiro a dezembro, com piso zero. A receita não inclui aulas. A simulação não altera os cadastros.
- Para reproduzir os testes adicionais, após npm ci e npm run build instale os navegadores e dependências do Playwright com npx playwright install --with-deps chromium webkit. Rode npm test e npm run test:release. O segundo comando usa a porta 4193 e um perfil temporário para instalar e remover a PWA no Chromium. A configuração de janela independente é explícita no teste. A emulação de navegadores móveis não cobre a instalação em dispositivos físicos.
- Consulte RELATORIO-1.2.md para o escopo e as limitações do teste.

## Lançamento 3.0 PREMIUM BETA

O endereço oficial permanece https://auaudestrouapp.vercel.app/. A página comercial em /conheca.html é gerada no mesmo build estático. A página inicial continua abrindo a busca. O link do WhatsApp abre uma mensagem editável com o endereço oficial, sem destinatário predefinido nem envio automático. O aplicativo não solicita informações de contato.

- O QR Code e as imagens PNG são locais. Para regenerar o kit, rode npm run materiais com Chromium instalado. O script verifica se os cinco códigos são legíveis e apontam para o endereço oficial.
- O service worker inclui a página comercial e o QR Code. As quatro peças em /divulgacao/ são baixadas sob demanda com internet.
- O site contém metadados por página, títulos, descrição, URL canônica, cartão de compartilhamento, JSON-LD, sitemap.xml e robots.txt. Não foram criados dados estruturados de pessoas ou avaliações fictícias.
- Após npm run build, rode npm test, npm run test:release e npm run test:marketing. A última suíte usa a porta 4189 e verifica os códigos, metadados, link de compartilhamento, navegação offline e adaptação ao tamanho de tela. Não envia mensagens.
- Nenhum pagamento, serviço financeiro, armazenamento externo ou campanha automática foi implementado.

## Treinamento na versão 3.0

- Na Central do tutor, selecione o cão, acesse o diário e registre uma observação com a porcentagem estimada. O gráfico mostra os registros recentes. As porcentagens são informadas pelo usuário.
- A Academia Auau registra preparação, prática e conclusão. A prática conta uma vez para a meta semanal. Cada nível completo libera um certificado ilustrativo em Evolução e conquistas.
- Em Adestrador → Alunos e planos, selecione o cão, crie o plano e registre a evolução. Volte à Central do tutor na mesma instalação para consultar o plano e as notificações.
- Após a compilação, execute npm run test:premium com Chromium disponível. Para WebKit, use WEBKIT=1 DEVICE="iPad Pro 11" npm run test:premium. Consulte RELATORIO-3.0.md.
- A chave auau.poa.beta1 foi mantida. O repositório de dados em data.ts completa os perfis ausentes na leitura e os salva na próxima alteração. A camada de acesso em training.ts é demonstrativa. Uma versão multiusuário exigirá identidade verificada e autorização no servidor para cada vínculo e operação.
