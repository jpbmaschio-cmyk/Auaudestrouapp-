# AUAUDESTROU 3.0 PREMIUM BETA

## Escopo

Atualização do mesmo aplicativo de Porto Alegre, no repositório Auaudestrouapp- e no domínio https://auaudestrouapp.vercel.app/. O logotipo e os arquivos de ícones foram preservados. Todos os perfis, planos, reservas, conversas, assinaturas e valores são demonstrativos. Nenhum meio de pagamento foi adicionado.

## Testes progressivos

| Etapa | Cenários e resultado |
| --- | --- |
| 11 | Aprovado. Leitura de estado sem perfis da versão anterior, segundo cão, edição de nome, idade, raça e meta, foto de teste convertida em JPEG local e atualização do vínculo com a aula. |
| 12 | Aprovado. Diário, observação em porcentagem, seleção no gráfico, meta semanal, lista de 30 medalhas e primeiras conquistas. O teste de lógica percorreu 150 etapas, os cinco níveis e o desbloqueio das 30 medalhas. |
| 13 | Aprovado. Abertura das 50 instruções, dez por nível. Conclusão das três etapas das dez primeiras atividades pela interface e emissão de um certificado. As demais conclusões foram exercitadas na lógica. A prática não atribui domínio automaticamente. |
| 14 | Aprovado. Acesso ao aluno com aula, criação e conclusão do plano, registro profissional e identificação de autoria. A agenda e os horários permanecem no painel original. |
| 15 | Aprovado. Plano visível na central, agenda por cão e notificação da evolução. Favoritos, recomendação e comparação reutilizam os recursos existentes. |
| 16 | Aprovado. Verificação de largura das sete telas novas nos modos claro e escuro. Carregamento sob demanda da academia e suporte à preferência por movimento reduzido. |
| 17 | Aprovado em Chromium e WebKit com perfil de iPad. O teste passou após aguardar a ativação do service worker e a montagem da interface antes de navegar. Bloqueio de nome duplicado e formato de contato. Recarga offline, abertura da academia e conferência dos 32 registros do cão. A política de imagens aceita prévias locais sem permitir servidores de imagens externos. |

## Regressão e instalação

- npm run build passou com TypeScript e Vite. O Vite ignorou diretivas de cliente da biblioteca de ícones. O JavaScript principal ficou em 102,64 kB gzip e o módulo da academia em 4,54 kB gzip. O pré-cache inclui 22 recursos, cerca de 688 KiB.
- npm test passou nas larguras 320, 390, 820 e 1440 px. A suíte cobre busca, filtros, perfis, favoritos, comparação, cadastros, aulas, mensagens, avaliação, disponibilidade, moderação, navegação e restauração dos dados.
- npm run materiais e npm run test:marketing passaram na geração e leitura dos QR Codes, páginas de divulgação e layouts compacto e desktop. Nenhuma campanha foi iniciada.
- Instalação, abertura em janela independente e desinstalação automatizadas no Chromium de desktop. Um teste local adicional serviu a compilação 2.0, marcou favorito, mudou o tema, atualizou o service worker para 3.0 e recarregou offline. O conteúdo salvo na chave original permaneceu idêntico e o tema escuro foi mantido.
- npm audit indicou zero vulnerabilidades conhecidas. A varredura por padrões de e-mail, CPF, telefone, tokens e chaves nos fontes e na compilação não encontrou ocorrências. Isso não equivale a uma auditoria de segurança.
- npm run test:release passou em 38 rotas por tema nos perfis de desktop e Pixel 7 com Chromium 156, iPhone 14 e iPad Pro 11 com WebKit 27.2. Incluiu fluxos comerciais simulados, administração, navegação e recarga offline.
- Em cinco carregamentos locais a 390 px, a mediana do evento load foi 222 ms e a da verificação automatizada de cartões e fontes foi 759 ms. São medições do servidor local sem simulação de rede móvel.

## Limitações e cuidados

- Os perfis móveis usam emulação. Instalação física, câmera, impressão de certificados, leitor de tela e desempenho em aparelhos antigos ainda precisam de conferência manual. Não foram exercitadas todas as combinações de botões e dados.
- A primeira visita requer internet e tempo para preencher o cache. Recursos de divulgação para download podem exigir conexão. No iPad, abra o endereço no Safari e use Compartilhar → Adicionar à Tela de Início. Para atualizar, abra com internet e reabra depois. Evite apagar os dados do site.
- O armazenamento é local por navegador e instalação. Não há sincronização nem recuperação se os dados forem apagados. Fotos ocupam espaço. Se faltar cota, o aplicativo avisa que as alterações permanecem temporárias. A busca de formatos pessoais é parcial. Use somente exemplos fictícios.
- O acesso entre papéis é simulado. Não há isolamento seguro entre pessoas que usam a mesma instalação. Antes de usar dados reais, será necessário autenticar e autorizar no servidor, revisar privacidade e consentimento e proteger os arquivos.
- As porcentagens são registros manuais. Certificados e conquistas são ilustrativos. O conteúdo educativo usa reforço positivo e deve ser interrompido diante de desconforto. Não substitui acompanhamento profissional.
