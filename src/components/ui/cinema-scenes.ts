/**
 * Cenas de cinema (GSAP + Lenis). Este arquivo vira um pedaço separado do site,
 * baixado só depois de a página aparecer, para não atrasar a primeira imagem.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export function startCinema(el: HTMLElement, onLenis: (lenis: Lenis | null) => void) {
  // Rolagem suave só com mouse ou touchpad. No toque, o celular já rola macio
  // sozinho, e a rolagem nativa é a mais leve que existe.
  const lenis = window.matchMedia("(pointer: fine)").matches ? new Lenis({ anchors: true, lerp: 0.1 }) : null;
  const tick = (time: number) => lenis?.raf(time * 1000);
  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }
  onLenis(lenis);

  const cleanups: Array<() => void> = [];
  const mm = gsap.matchMedia(el);

  const ctx = gsap.context(() => {
    // Abertura → rolagem: as letras passam pela "câmera" e a foto chega mais perto.
    gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
      .to(".hero-name > div:first-child", { yPercent: -70, scale: 1.3, opacity: 0, ease: "none" }, 0)
      .to(".hero-name > div:last-child", { yPercent: 70, scale: 1.3, opacity: 0, ease: "none" }, 0)
      .to(".identity-stage", { y: 110, scale: 1.12, ease: "none" }, 0)
      .to(".hero-copy", { y: -50, opacity: 0, ease: "none" }, 0)
      .to(".scroll-link", { opacity: 0, ease: "none" }, 0);

    // Títulos sobem de dentro de uma máscara, como letreiro de filme.
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((block) => {
      gsap.from(block.querySelectorAll(".mask-line > span"), {
        yPercent: 115,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.09,
        scrollTrigger: { trigger: block, start: "top 85%", toggleActions: "play none none reverse" },
      });
    });

    // Serviços: a tela para e os serviços passam de lado, um de cada vez.
    const section = el.querySelector<HTMLElement>(".services-section");
    const track = el.querySelector<HTMLElement>(".services-track");
    const bar = el.querySelector<HTMLElement>(".services-progress i");
    if (section && track) {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const strip = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
        },
      });

      // Quem navega pelo teclado: leva a rolagem até o serviço que recebeu o foco.
      const onFocus = (event: FocusEvent) => {
        const panel = (event.target as HTMLElement).closest<HTMLElement>(".service-panel, .services-intro");
        const st = strip.scrollTrigger;
        if (!panel || !st || !distance()) return;
        const left = panel.offsetLeft - (window.innerWidth - panel.offsetWidth) / 2;
        const y = st.start + gsap.utils.clamp(0, 1, left / distance()) * (st.end - st.start);
        if (lenis) lenis.scrollTo(y, { immediate: true });
        else window.scrollTo(0, y);
      };
      section.addEventListener("focusin", onFocus);
      cleanups.push(() => section.removeEventListener("focusin", onFocus));
    }

    // Sobre: as palavras acendem conforme a leitura.
    gsap.fromTo(".about-copy > p .word", { opacity: 0.16 }, {
      opacity: 1,
      stagger: 0.05,
      ease: "none",
      scrollTrigger: { trigger: ".about-copy > p", start: "top 82%", end: "bottom 50%", scrub: true },
    });
  }, el);

  // Projetos: cada um entra em tela cheia por cima do anterior.
  // As marcas ficam no fluxo normal da página e dizem onde cada cena começa.
  mm.add({ wide: "(min-width: 851px)", narrow: "(max-width: 850px)" }, (context) => {
    const { wide } = context.conditions as { wide: boolean };
    const marks = gsap.utils.toArray<HTMLElement>(".scene-mark");
    const scenes = gsap.utils.toArray<HTMLElement>(".scene");

    scenes.forEach((scene, index) => {
      const mark = marks[index];
      const next = marks[index + 1];

      gsap.timeline({ scrollTrigger: { trigger: mark, start: "top bottom", end: "top top", scrub: true } })
        .fromTo(scene.querySelector(".scene-frame"),
          { clipPath: wide ? "inset(14% 18% 14% 18% round 10px)" : "inset(7% 7% 7% 7% round 8px)" },
          { clipPath: wide ? "inset(0% 0% 0% 0% round 6px)" : "inset(0% 0% 0% 0% round 4px)", ease: "none" }, 0)
        .fromTo(scene.querySelector(".scene-frame img"), { scale: 1.22 }, { scale: 1, ease: "none" }, 0);

      gsap.from(scene.querySelectorAll(".scene-credits > *"), {
        y: 34,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: mark, start: "top 30%", toggleActions: "play none none reverse" },
      });

      if (next) {
        gsap.timeline({ scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } })
          .to(scene.querySelector(".scene-shade"), { opacity: 0.85, ease: "none" }, 0)
          .to(scene.querySelector(".scene-inner"), { scale: 0.93, ease: "none" }, 0);
      }
    });
  });

  // Fontes e imagens mudam as medidas: recalcula as cenas quando terminam de carregar.
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  if (document.readyState === "complete") refresh();
  else window.addEventListener("load", refresh, { once: true });

  return () => {
    window.removeEventListener("load", refresh);
    cleanups.forEach((fn) => fn());
    mm.revert();
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis?.destroy();
    onLenis(null);
  };
}
