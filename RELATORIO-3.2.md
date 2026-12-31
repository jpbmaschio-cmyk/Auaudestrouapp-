# AUAUDESTROU 3.2.0 BETA

**AUAUDESTROU — Uma nova era do adestramento.**

Grandes conquistas começam com pequenas patadas.

## Acesso e distribuição

- [Aplicativo](https://auaudestrouapp.vercel.app/) no endereço original
- [Página oficial para compartilhar](https://auaudestrouapp.vercel.app/conheca.html)
- [Central de marketing](https://auaudestrouapp.vercel.app/marketing.html)
- [Pacote com 38 arquivos](https://auaudestrouapp.vercel.app/campanha/kit.zip)
- [Plano de lançamento e checklist](https://auaudestrouapp.vercel.app/kit/plano-30-dias.pdf)

A central é pública e separada dos menus principais. Não contém dados de clientes ou funções administrativas. A indicação de não indexação reduz a visibilidade nos buscadores, sem restringir acesso.

## Identidade e materiais

O ícone e a assinatura existentes foram preservados. A campanha usa Nunito, verde #006954, pinho #123E34, creme #FFEBCD, menta #DFF4EB e laranja #ED7338. O cão caramelo com lenço verde é uma imagem publicitária gerada para a campanha. A ilustração original continua no aplicativo. As quatro capturas da academia vieram da interface real com dados de treino de exemplo em navegador isolado. Nenhuma conta foi criada.

| Materiais | Quantidade | Entrega |
| --- | ---: | --- |
| Publicações para Instagram | 10 | PNG de 1080 × 1350 px com legendas em TXT e na central |
| Stories | 5 | PNG de 1080 × 1920 px com instruções de postagem |
| Banners | 5 | PNG de 1200 × 630 px |
| Cartazes | 3 | PDF A4 |
| Panfletos | 3 | PDF A5 |
| Cartões de visita da marca | 2 | PDF de 90 × 50 mm, com endereço e QR |
| Roteiros | 6 | Um PDF com cinco vídeos curtos e um comercial de 30 segundos, cenas e falas |
| Apresentação para adestradores | 1 | Seis slides em PDF e PowerPoint editável |
| Propostas | 2 | Um PDF para pet shops e outro para clínicas veterinárias |
| Manual de identidade | 1 | PDF com aplicações, tipografia, cores, margens e tom de voz |
| Plano de campanha | 1 | PDF e calendário CSV editável |
| Textos | 1 | TXT com legendas, orientação de stories e quatro mensagens de WhatsApp |
| QR oficial | 1 | PNG para acesso à raiz do aplicativo |

A contagem de 38 arquivos considera documentos agrupados e formatos alternativos. Os PDFs de impressão estão no tamanho final, em RGB, sem marcas de corte ou sangria adicional. Antes de uma tiragem, conferir contraste, tamanho de leitura, margens, acabamento e requisitos da gráfica. Testar o QR na prova física.

## Produto e descoberta

A landing page mostra os benefícios, quatro etapas selecionáveis da Academia, instalações para Safari e Chrome, perguntas frequentes e acesso ao aplicativo. A área profissional convida à avaliação do conteúdo e explica que o cadastro permanece fechado. Não há promessa de clientes, avaliações ou parcerias.

O compartilhamento no aplicativo fica em Ajustes. A página pública oferece compartilhamento nativo, cópia alternativa e link para WhatsApp. A central permite baixar, filtrar e copiar, sem disparos automáticos. No iPad, se o navegador abrir um PDF diretamente, use Compartilhar → Salvar em Arquivos.

As duas páginas indexáveis receberam títulos próprios, descrição, URL canônica, Open Graph, cartões para redes e dados estruturados. O sitemap lista apenas o app e a página pública. O robots.txt orienta os rastreadores a evitar os arquivos do kit. A camada opcional de eventos não tem provedor instalado, não coleta dados nesta versão e prevê consentimento e respeito ao sinal de não rastreamento. A ativação futura exige revisão de privacidade.

O PWA mantém a origem, a chave de armazenamento, as verificações de atualização e o aceite pelo botão Atualizar agora. O pacote e as imagens promocionais não entram no pré-cache de treino. É necessária conexão para acessar a biblioteca completa.

## Campanha de 30 dias

O calendário começa no dia escolhido pelo responsável adulto. A primeira fase apresenta o produto, a segunda propõe atividades de rotina e a terceira convida profissionais e avalia o alcance. As ações começam em Porto Alegre e incluem Canoas, Gravataí e Viamão.

As metas de teste são 100 cliques na bio, 30 salvamentos, cinco conversas com adestradores e duas avaliações de propostas por estabelecimentos. São objetivos de planejamento. Cliques não medem instalações nem usuários únicos. Registrar somente totais agregados disponíveis nos canais e revisar nos dias 7, 14, 21 e 30.

## Verificações e limites

- TypeScript e Vite compilaram o site e o service worker. O pré-cache tem 26 entradas e cerca de 658 KiB. O aviso de diretivas de cliente ignoradas na biblioteca de ícones não impediu a compilação.
- A central foi exercitada em Chromium e WebKit com perfis de desktop, celular compacto, Pixel 7, iPhone 14 e iPad Pro 11. Foram verificados largura, capturas, alternância das etapas, FAQ, seis filtros, 38 destinos de download, quatro links de WhatsApp e chamadas de cópia e compartilhamento em ambiente controlado.
- O teste de apresentação em 320, 820 e 1440 px confirmou acesso ao formulário. Os metadados, endereços canônicos, JSON-LD e sitemap foram verificados na compilação.
- Leitura digital dos QR Codes em 32 arquivos do kit, incluindo os PDFs rasterizados. O destino é https://auaudestrouapp.vercel.app/. A integridade do ZIP e do PPTX e a presença dos seis slides foram verificadas. Os PDFs foram renderizados para revisão visual. A ferramenta Spaces recusou a criação por restrição de idade. A versão editável foi gerada no ambiente local e não foi testada em todas as versões do PowerPoint.
- A regressão passou nos cinco perfis de tela, incluindo criação e edição de cães, missão, diário, evolução, temas e uso offline. A lógica percorreu 150 etapas e 30 medalhas. Nos perfis Pixel 7, iPhone 14 e iPad Pro 11, a troca de compilação preservou as gravações locais. O Chromium de computador instalou o PWA e abriu a janela independente.
- Os testes móveis usam emulação. Permanecem pendentes a conferência em aparelhos físicos, a leitura por câmeras reais, os diálogos nativos de envio e a aparência efetiva das prévias em cada rede. Nenhuma mensagem foi enviada para teste.

## Próximas ações do responsável adulto

1. Aprovar o calendário e escolher canais, data de início e link da bio. Revisar as permissões de uso e a acessibilidade das peças.
2. Se desejar acompanhar a busca orgânica, verificar a propriedade do endereço no Google Search Console e enviar https://auaudestrouapp.vercel.app/sitemap.xml. A indexação e a posição nos resultados dependem do Google.
3. Antes de publicar, conferir a prévia do link no canal oficial. Algumas redes mantêm cópias antigas temporariamente. Inserir os adesivos de link ou enquetes dos stories no momento da postagem.
4. Gravar e editar os vídeos a partir dos roteiros, com autorização para vozes, cenários e imagens. Os arquivos entregues são roteiros.
5. Obter autorização dos estabelecimentos antes de expor peças ou usar marcas. O piloto de 14 dias é uma sugestão de proposta. Não há acordos firmados.
6. Manter sob supervisão adulta as contas das redes, contatos, publicações e negociações. Nenhum anúncio pago, cobrança, Pix, integração financeira ou campanha automática foi criado.
