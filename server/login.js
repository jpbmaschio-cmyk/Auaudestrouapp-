export const login = (
  ready,
) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#006954"><title>Acesso restrito | AUAUDESTROU</title><link rel="manifest" href="/manifest.json"><link rel="apple-touch-icon" href="/cao-v2-180.png"><link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/entrar.css"><script defer src="/entrar.js"></script></head><body>
<main><div class="brand"><img src="/cao-v2-192.png" alt="">AUAU<span>DESTROU</span></div>
<small>ÁREA RESTRITA · BETA</small><h1>Boas-vindas!</h1>
<p>Digite a senha de acesso para continuar.</p>
<form method="post"><label for="senha">Senha de acesso</label>
<div class="field"><input required maxlength="1024" id="senha" type="password" autocomplete="current-password" autocapitalize="none" spellcheck="false" placeholder="Digite a senha"><button id="ver" type="button" aria-controls="senha" aria-pressed="false">Mostrar</button></div>
<p role="alert">${ready ? "" : "Acesso temporariamente indisponível. A configuração da senha está pendente."}</p>
<button type="submit" ${ready ? "" : "disabled"}>Entrar <span aria-hidden="true">→</span></button></form>
<noscript>Ative o JavaScript para entrar.</noscript></main>
<footer>Grandes conquistas começam com pequenas patadas.</footer></body></html>`;
