/**
 * Rastreamento gratuito de origem dos contatos.
 *
 * - Guarda a origem da visita (utm_source/utm_medium/utm_campaign, gclid, fbclid) na primeira página
 *   acessada, para saber depois se o contato veio de anúncio.
 * - Conta cliques no WhatsApp e envios de formulário no Google Analytics 4 e no Pixel do Meta,
 *   O GA4 já vem com o ID da Nova; o Pixel só carrega quando VITE_META_PIXEL_ID estiver na Vercel.
 */

const KEY = "nova_origem";

type Origem = { source: string; medium: string; campaign: string };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
    _fbq?: unknown;
  }
}

function lerOrigem(): Origem | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Origem) : null;
  } catch {
    return null;
  }
}

function capturarOrigem() {
  if (lerOrigem()) return;
  const p = new URLSearchParams(window.location.search);
  let source = p.get("utm_source") || "";
  let medium = p.get("utm_medium") || "";
  const campaign = p.get("utm_campaign") || "";
  if (!source && p.get("gclid")) { source = "google"; medium = "cpc"; }
  if (!source && p.get("fbclid")) { source = "facebook"; medium = medium || "social"; }
  if (!source) {
    const ref = document.referrer;
    if (ref && !ref.includes(window.location.hostname)) {
      try { source = new URL(ref).hostname.replace(/^www\./, ""); medium = "referral"; } catch { /* ignora */ }
    }
  }
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ source: source || "direto", medium, campaign }));
  } catch { /* navegador sem storage */ }
}

/** true quando a visita veio de anúncio pago (utm_medium cpc/paid/ads ou clique de anúncio do Google). */
export function veioDeAnuncio(): boolean {
  const o = lerOrigem();
  if (!o) return false;
  return /cpc|paid|ads|anuncio/i.test(o.medium) || /ads|anuncio/i.test(o.campaign);
}

/** Texto curto para gravar no campo "origem" dos leads (ex.: "anuncio facebook", "google", "formulario"). */
export function origemLead(padrao = "formulario"): string {
  const o = lerOrigem();
  if (!o || o.source === "direto") return padrao;
  return veioDeAnuncio() ? `anuncio ${o.source}`.slice(0, 40) : `${padrao} (${o.source})`.slice(0, 40);
}

/** Registra um evento no GA4 e no Pixel do Meta, se estiverem carregados. */
export function trackEvent(nome: "whatsapp" | "lead", detalhe?: string) {
  try {
    window.gtag?.("event", nome === "whatsapp" ? "contato_whatsapp" : "generate_lead", {
      pagina: window.location.pathname,
      detalhe,
    });
    window.fbq?.("track", nome === "whatsapp" ? "Contact" : "Lead");
  } catch { /* nunca quebra a página */ }
}

function carregarGA(id: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);
}

function carregarPixel(id: string) {
  /* Código padrão do Pixel do Meta, sem dependências. */
  const f = window;
  if (f.fbq) return;
  const n = function (...args: unknown[]) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const self = n as any;
    if (self.callMethod) self.callMethod(...args);
    else self.queue.push(args);
  } as unknown as NonNullable<Window["fbq"]>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const nn = n as any;
  nn.push = n;
  nn.loaded = true;
  nn.version = "2.0";
  nn.queue = [];
  f.fbq = n;
  f._fbq = n;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  f.fbq("init", id);
  f.fbq("track", "PageView");
}

/** Chamar uma vez, no carregamento do site (só no navegador). */
export function initTracking() {
  if (typeof window === "undefined") return;
  capturarOrigem();

  // ID público do GA4 da Nova (propriedade "Nova Imobiliária"); pode ser trocado por VITE_GA_ID na Vercel.
  const ga = (import.meta.env.VITE_GA_ID as string | undefined) || "G-WDHZE5JJNR";
  const pixel = import.meta.env.VITE_META_PIXEL_ID as string | undefined;
  if (ga) carregarGA(ga);
  if (pixel) carregarPixel(pixel);

  // Qualquer botão ou link de WhatsApp do site conta como contato.
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href*='wa.me']");
      if (a) trackEvent("whatsapp", window.location.pathname);
    },
    { capture: true }
  );
}

/** Troca de página dentro do site (SPA): o GA4 já conta sozinho; o Pixel do Meta precisa do aviso. */
export function trackPageView() {
  try {
    window.fbq?.("track", "PageView");
  } catch { /* ignora */ }
}
