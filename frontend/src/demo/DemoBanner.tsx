import { Code2 } from "lucide-react";

export const IS_DEMO = import.meta.env.VITE_DEMO === "true";
export const REPO_URL = "https://github.com/castillokfirex/keystreet-rag";

/** Aviso fijo de la demo pública: datos de ejemplo y enlace al código. */
export function DemoBanner() {
  if (!IS_DEMO) return null;
  return (
    <a
      href={REPO_URL}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 left-4 z-[70] inline-flex items-center gap-2 bg-ink px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-canvas shadow-[0_10px_30px_-12px_rgb(17_17_17/0.6)] transition-transform duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.97]"
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#c9e265]" />
      Demo de portafolio · datos de ejemplo
      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}
