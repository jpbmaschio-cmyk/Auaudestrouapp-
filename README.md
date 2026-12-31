# AUAUDESTROU 3.1.0

Academia Auau para Porto Alegre, RS. Aplicativo React, TypeScript e Vite com armazenamento local e PWA. Publicação existente em https://auaudestrouapp.vercel.app/.

## Desenvolvimento

Use Node 24, npm ci, npm run dev e npm run build. O diretório de produção é dist. A Vercel publica a branch main do repositório existente. Teste o service worker apenas na compilação de produção, em HTTPS ou localhost.

## Verificações

- npm test percorre perfis de celular, tablet e computador em Chromium e WebKit.
- npm run test:premium valida a lógica e simula a troca de compilação com um service worker real.
- npm run test:release verifica a instalação no Chromium. npm run test:marketing verifica a página pública e os QR Codes. npm run materiais gera os materiais novamente.
- Os testes usam Chromium em /usr/bin/chromium e o WebKit da versão instalada do Playwright. Use npx playwright install --with-deps webkit em Linux com as permissões necessárias.
- Antes de cada lançamento, atualize a versão do pacote. A compilação injeta o número na interface e o Workbox gera as revisões pelo conteúdo. O registro usa o mesmo /sw.js e escopo da versão anterior. O cache só deve ser renovado depois da instalação bem-sucedida.

## Dados e segurança

A chave auau.academia.v1 contém apenas cães, registros, preferências de treino, avisos locais e revisão. A leitura de auau.poa.beta1 permite a transição sem sobrescrever o original. A preferência de tema continua em auau.theme. Não há contas, estatísticas comerciais ou base de profissionais no aplicativo ativo. O contrato Directory em data.ts é um ponto de integração futura. A publicação de cadastros depende de autenticação, autorização e controle de acesso no servidor. Não armazene credenciais no cliente.

Consulte RELATORIO-3.1.md. Os relatórios anteriores são históricos.
