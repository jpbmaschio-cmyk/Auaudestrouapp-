const form = document.querySelector("form"),
  field = document.querySelector("#senha"),
  toggle = document.querySelector("#ver"),
  submit = document.querySelector("[type=submit]"),
  warning = document.querySelector("[role=alert]");
toggle.onclick = () => {
  const show = field.type === "password";
  field.type = show ? "text" : "password";
  toggle.textContent = show ? "Ocultar" : "Mostrar";
  toggle.setAttribute("aria-pressed", String(show));
};
form.onsubmit = async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  submit.disabled = true;
  warning.textContent = "";
  try {
    const r = await fetch("/api/access", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", password: field.value }),
      cache: "no-store",
    });
    field.value = "";
    if (r.ok) {
      location.reload();
      return;
    }
    warning.textContent =
      r.status === 401
        ? "Senha incorreta. Tente novamente."
        : r.status === 429
          ? "Muitas tentativas. Aguarde um minuto."
          : "Acesso indisponível. Tente novamente mais tarde.";
    field.focus();
  } catch {
    warning.textContent = "Confira a conexão e tente novamente.";
  } finally {
    submit.disabled = false;
  }
};
