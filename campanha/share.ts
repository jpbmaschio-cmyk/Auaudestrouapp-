export const site = "https://auaudestrouapp.vercel.app/";
export const invitation =
  "Grandes conquistas começam com pequenas patadas. Conheça a Academia Auau e monte um plano de treino positivo para seu cão.";
export async function shareApp() {
  try {
    if (navigator.share) {
      await navigator.share({
        title: "AUAUDESTROU BETA",
        text: invitation,
        url: site,
      });
      return;
    }
    await navigator.clipboard.writeText(invitation + " " + site);
    return "Link copiado!";
  } catch (e) {
    if (e instanceof Error && e.name === "AbortError") return;
    window.prompt("Copie o endereço do aplicativo", site);
  }
}
// Sem provedor, identificadores, armazenamento ou envio de eventos.
// Uma integração futura deve exigir consentimento explícito e permitir revogação.
export type Action = "abrir_app" | "instalacao" | "compartilhar";
export function measure(
  action: Action,
  analytics?: { consent: boolean; record: (a: Action) => void },
) {
  if (analytics?.consent && navigator.doNotTrack !== "1")
    analytics.record(action);
}
