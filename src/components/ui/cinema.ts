import { useEffect, useRef, type RefObject } from "react";
import type Lenis from "lenis";

/**
 * Movimento de cinema. Fica desligado para quem pediu ao aparelho para reduzir
 * animações: essa pessoa vê o mesmo conteúdo, só que parado.
 */
export const allowsMotion = () => window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

/** Só computador com mouse ou touchpad: no celular, efeitos extras pesam mais do que aparecem. */
export const hasFinePointer = () => window.matchMedia("(pointer: fine)").matches;

export function useCinema(root: RefObject<HTMLElement | null>, enabled: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!enabled || !el) return;
    let stop: (() => void) | undefined;
    let cancelled = false;

    // As cenas (GSAP e Lenis) chegam depois: a página aparece primeiro.
    import("./cinema-scenes").then(({ startCinema }) => {
      if (!cancelled) stop = startCinema(el, (lenis) => { lenisRef.current = lenis; });
    });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, [enabled, root]);

  return lenisRef;
}
