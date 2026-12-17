import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Asterisk,
  Code2,
  FileDown,
  Menu,
  MessageCircle,
  Moon,
  MousePointer2,
  Sun,
  X,
} from "lucide-react";
import { Fragment, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import profilePhoto from "@/assets/isac-office-portrait.webp";
import flowDayImage from "@/assets/flowday-showcase.webp";
import kareenImage from "@/assets/kareen-showcase.webp";
import kareenImageSmall from "@/assets/kareen-showcase-800.webp";
import kareenNatalImage from "@/assets/kareen-natal-showcase.webp";
import kareenNatalImageSmall from "@/assets/kareen-natal-showcase-800.webp";
import advocaciaImage from "@/assets/advocacia-showcase.webp";
import advocaciaImageSmall from "@/assets/advocacia-showcase-800.webp";
import advcontrolImage from "@/assets/advcontrol-showcase.webp";
import advcontrolImageSmall from "@/assets/advcontrol-showcase-800.webp";
import unhasImage from "@/assets/unhas-de-fada-showcase.webp";
import unhasImageSmall from "@/assets/unhas-de-fada-showcase-800.webp";
import atendenteImage from "@/assets/atendente-whatsapp-showcase.webp";
import atendenteImageSmall from "@/assets/atendente-whatsapp-showcase-800.webp";
import maquiagemImage from "@/assets/maquiagem-descomplicada-showcase.webp";
import maquiagemImageSmall from "@/assets/maquiagem-descomplicada-showcase-800.webp";
import {
  ChristmasLights,
  Pines,
  SantaHat,
  Snowbank,
  Snowfall,
  isChristmasSeason,
  upcomingYear,
} from "@/components/ui/christmas";
import { allowsMotion, hasFinePointer, useCinema } from "@/components/ui/cinema";

const whatsappLink = (message: string) =>
  `https://wa.me/5586995443162?text=${encodeURIComponent(message)}`;

const profile = {
  brand: "Isac Dev",
  personalName: "Isaac Rocha Sampaio",
  role: "Desenvolvedor full-stack",
  intro:
    "Crio sites, sistemas e atendentes de WhatsApp para o seu negócio.",
  email: "isacsampa4@gmail.com",
  whatsapp: whatsappLink("Olá, vi seu portfólio e gostaria de conversar sobre um projeto."),
  resume:
    "https://isacsampa.github.io/Portiflio-isac.dev/Curr%C3%ADculo%20isaac%20rocha%20samapaio%20(1).pdf",
};

const services = [
  {
    name: "Site institucional",
    description: "Apresente sua empresa, mostre o que você faz e receba contatos direto no WhatsApp.",
  },
  {
    name: "Página de vendas",
    description: "Uma página focada em vender um curso, produto ou serviço, da primeira visita até a compra.",
  },
  {
    name: "Agendamento online",
    description: "Seu cliente escolhe o serviço e o horário sozinho, e você acompanha a agenda em um painel.",
  },
  {
    name: "Atendente com IA",
    description: "Um assistente no seu WhatsApp que responde às dúvidas dos clientes a qualquer hora.",
  },
  {
    name: "Sistema sob medida",
    description: "Clientes, tarefas e financeiro em um só lugar, do jeito que a sua empresa trabalha.",
  },
];

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "HTML e CSS",
  "Tailwind CSS",
  "Python",
  "Supabase",
  "Firebase",
  "Inteligência artificial",
  "Figma",
];

type Project = {
  name: string;
  /** Nome no letreiro, com pontos onde a palavra pode quebrar (\u00ad mostra hífen só se precisar). */
  title?: string;
  type: string;
  year: string;
  image: string;
  /** Mesma imagem com 800 px de largura, para telas pequenas. */
  imageSmall?: string;
  /** Sem endereço, o card leva direto para a conversa no WhatsApp. */
  url?: string;
  cta: string;
  imagePosition: string;
  stack: string;
};

const projects: Project[] = [
  {
    name: "AdvControl",
    type: "Sistema online para escritórios de advocacia: prazos, processos, clientes e financeiro organizados em um só lugar.",
    year: "2026",
    image: advcontrolImage,
    imageSmall: advcontrolImageSmall,
    url: "https://advcontrol-saas-v5-jet.vercel.app/",
    cta: "Conhecer o sistema",
    imagePosition: "center center",
    stack: "React · TypeScript · Supabase",
  },
  {
    name: "Unhas de Fada",
    type: "Site com agendamento online em três passos, sem cadastro, e um painel para a profissional cuidar da agenda, das clientes e do financeiro.",
    year: "2026",
    image: unhasImage,
    imageSmall: unhasImageSmall,
    // O banco de dados do site está fora do ar. Quando o agendamento voltar, acrescente:
    // url: "https://unhasdefada.vercel.app/",
    cta: "Quero agendamento online",
    imagePosition: "center center",
    stack: "Next.js · TypeScript · Supabase",
  },
  {
    name: "Atendente com IA no WhatsApp",
    type: "Assistente que responde seus clientes pelo WhatsApp com inteligência artificial e entende até quem manda várias mensagens seguidas.",
    year: "2026",
    image: atendenteImage,
    imageSmall: atendenteImageSmall,
    cta: "Quero um atendente",
    imagePosition: "center center",
    stack: "Python · Gemini · WhatsApp",
  },
  {
    name: "Maquiagem Descomplicada",
    title: "Maquiagem Descom\u00adpli\u00adcada",
    type: "Página de vendas de curso online que apresenta o conteúdo, tira dúvidas e conduz a aluna até a matrícula.",
    year: "2026",
    image: maquiagemImage,
    imageSmall: maquiagemImageSmall,
    url: "https://maquiagem-descomplicada2-0.vercel.app/",
    cta: "Ver página de vendas",
    imagePosition: "center center",
    stack: "React · TypeScript · Tailwind CSS",
  },
  {
    name: "FlowDay",
    type: "Plataforma de produtividade que transforma tarefas soltas em um dia organizado, com blocos de foco, pausas e assistência inteligente.",
    year: "2026",
    image: flowDayImage,
    url: "https://flowday-app-ten.vercel.app/",
    cta: "Organizar meu dia",
    imagePosition: "center center",
    stack: "Next.js · TypeScript · IA",
  },
  {
    name: "Kareen — Hub comercial",
    type: "Site em 3D para criadora de conteúdo de beleza: um batom pinta a tela na abertura e leva o público ao curso, aos cupons e às propostas de publicidade.",
    year: "2026",
    // O site dela também se enfeita de 1º de dezembro a 6 de janeiro.
    image: isChristmasSeason() ? kareenNatalImage : kareenImage,
    imageSmall: isChristmasSeason() ? kareenNatalImageSmall : kareenImageSmall,
    url: "https://kareenguimaraess.com.br/",
    cta: "Explorar experiência",
    imagePosition: "center center",
    stack: "Astro · React · Three.js",
  },
  {
    name: "Júnior Rêgo Advocacia",
    title: "Júnior Rêgo Advo\u00adcacia",
    type: "Site institucional para escritório de advocacia, com estátua da Justiça em 3D, áreas de atuação, dúvidas frequentes e contato direto pelo WhatsApp.",
    year: "2026",
    image: advocaciaImage,
    imageSmall: advocaciaImageSmall,
    url: "https://regojunioradv.vercel.app/",
    cta: "Visitar o site",
    imagePosition: "center center",
    stack: "Astro · Three.js · SEO",
  },
];

function RevealText({
  children,
  delay = 0,
  firstLetterTopper,
}: {
  children: string;
  delay?: number;
  firstLetterTopper?: ReactNode;
}) {
  return (
    <span className="reveal-text" style={{ animationDelay: `${delay}ms` }}>
      {children.split("").map((letter, index) => (
        <span key={`${letter}-${index}`} style={{ animationDelay: `${delay + index * 55}ms` }}>
          {letter === " " ? "\u00a0" : letter}
          {index === 0 && firstLetterTopper}
        </span>
      ))}
    </span>
  );
}

/** Título que sobe linha por linha de dentro de uma máscara. */
function MaskLines({ lines }: { lines: ReactNode[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <span className="mask-line" key={index}><span>{line}</span></span>
      ))}
    </>
  );
}

/** Separa o texto em palavras para cada uma acender durante a leitura. */
function Words({ children }: { children: string }) {
  return (
    <>
      {children.split(" ").map((word, index) => (
        <span className="word" key={index}>{word} </span>
      ))}
    </>
  );
}

function ThemeToggle({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
      aria-pressed={dark}
    >
      <Sun size={15} aria-hidden="true" />
      <span className={`theme-knob ${dark ? "is-dark" : ""}`} />
      <Moon size={15} aria-hidden="true" />
    </button>
  );
}

export default function PortfolioHero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    const saved = window.localStorage.getItem("isac-theme") ?? window.localStorage.getItem("isaac-theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [christmas] = useState(() => isChristmasSeason());
  const [cinema] = useState(allowsMotion);
  const [grain] = useState(() => allowsMotion() && hasFinePointer());
  const [showWhatsapp, setShowWhatsapp] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const lenis = useCinema(shellRef, cinema);

  // Seção fora da tela não anima: economiza bateria e deixa a rolagem leve.
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("is-offscreen", !entry.isIntersecting));
    }, { rootMargin: "100px 0px" });
    shell.querySelectorAll(".hero, .projects-title, .contact-section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Botão fixo do WhatsApp: aparece depois da abertura e sai de cena no contato,
  // onde o convite grande já está na tela.
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const inView = new Map<Element, boolean>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => inView.set(entry.target, entry.isIntersecting));
      setShowWhatsapp(![...inView.values()].some(Boolean));
    });
    shell.querySelectorAll(".hero, .contact-section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("isac-theme", dark ? "dark" : "light");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#06110b" : "#edf3ee");
  }, [dark]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) lenis.current?.stop();
    else lenis.current?.start();
    const close = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [menuOpen, lenis]);

  const handleCardMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - rect.top) / rect.height - 0.5) * -10,
      y: ((event.clientX - rect.left) / rect.width - 0.5) * 10,
    });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div
      ref={shellRef}
      className={`site-shell ${christmas ? "is-christmas" : ""} ${cinema ? "is-cinema" : ""}`}
    >
      {/* A abertura (faixas de cinema) fica no index.html, para existir desde o primeiro quadro. */}
      {grain && <div className="film-grain" aria-hidden="true" />}

      <a
        className={`float-whatsapp ${showWhatsapp && !menuOpen ? "is-visible" : ""}`}
        href={profile.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar pelo WhatsApp"
        tabIndex={showWhatsapp && !menuOpen ? 0 : -1}
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <header className={`site-header ${menuOpen ? "menu-is-open" : ""}`}>
        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
        >
          {menuOpen ? <X /> : <Menu />}
          <span>{menuOpen ? "Fechar" : "Menu"}</span>
        </button>

        <a className="signature" href="#inicio" aria-label="Isac Dev — início">
          isac<span>.dev</span>
        </a>

        <ThemeToggle dark={dark} onToggle={() => setDark((value) => !value)} />
      </header>

      <div
        id="menu-principal"
        ref={menuRef}
        className={`menu-panel ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Navegação principal">
          {[
            ["Início", "#inicio"],
            ["Serviços", "#servicos"],
            ["Projetos", "#projetos"],
            ["Sobre", "#sobre"],
            ["Contato", "#contato"],
          ].map(([label, href], index) => (
            <a href={href} onClick={closeMenu} key={label} tabIndex={menuOpen ? 0 : -1}>
              <span>0{index + 1}</span>
              {label}
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="menu-footer">
          <span>Brasil · GMT−3</span>
        </div>
      </div>

      <main>
        <section className="hero" id="inicio">
          {christmas && <><Snowfall /><ChristmasLights /><Snowbank /></>}
          <h1 className="hero-name" aria-label={profile.brand}>
            {/* Com a abertura de cinema, as letras esperam a tela clarear. */}
            <div><RevealText delay={cinema ? 450 : 0} firstLetterTopper={christmas && <SantaHat />}>ISAC</RevealText></div>
            <div><RevealText delay={cinema ? 600 : 150}>DEV</RevealText></div>
          </h1>

          <div className="identity-stage">
            <div
              className="identity-card"
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
            >
              <img className="identity-photo" src={profilePhoto} alt={profile.personalName} />
              <div className="card-shade" aria-hidden="true" />
              <div className="card-topline">
                <Code2 size={18} aria-hidden="true" />
                <span>ISAC.DEV</span>
              </div>
              <div className="card-caption">
                <span>FULL-STACK</span>
                <span>BRASIL</span>
              </div>
              <MousePointer2 className="card-cursor" size={26} fill="currentColor" aria-hidden="true" />
            </div>
          </div>

          <div className="hero-copy">
            <p className="hero-role">{profile.role}</p>
            <p className="hero-intro">{profile.intro}</p>
          </div>

          <a className="scroll-link" href="#projetos">
            Ver trabalhos
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </section>

        <section className="services-section" id="servicos">
          <div className="services-track">
            <div className="services-intro" data-reveal>
              <p><Asterisk size={17} /> Serviços</p>
              <h2><MaskLines lines={["O que eu", "crio."]} /></h2>
              <span>Escolha o que mais se parece com a sua necessidade e me chame para conversar.</span>
            </div>

            <ul className="services-list">
              {services.map((service) => (
                <li className="service-panel" key={service.name}>
                  <a
                    href={whatsappLink(`Olá! Vi seu portfólio e tenho interesse em: ${service.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <span>Pedir orçamento <ArrowUpRight size={17} aria-hidden="true" /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="services-progress" aria-hidden="true"><i /></div>
        </section>

        <section className="projects-section" id="projetos">
          <div className="projects-title" data-reveal>
            {christmas && <Snowfall />}
            <p><Asterisk size={17} /> Seleção</p>
            <h2><MaskLines lines={["Projetos com", "intenção."]} /></h2>
            <span>Projetos reais que unem desenvolvimento, clareza e uma boa experiência.</span>
          </div>

          <div className="scenes">
            {projects.map((project, index) => {
              const similarProject = whatsappLink(
                `Olá! Vi o projeto ${project.name} no seu portfólio e quero algo parecido para o meu negócio.`,
              );

              return (
                <Fragment key={project.name}>
                  <i className="scene-mark" aria-hidden="true" />
                  <article className="scene">
                    <div className="scene-inner">
                      <a
                        className="scene-frame"
                        href={project.url ?? similarProject}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={project.url
                          ? `${project.cta}: abrir ${project.name} em nova aba`
                          : `${project.cta}: conversar pelo WhatsApp`}
                      >
                        <img
                          src={project.image}
                          srcSet={project.imageSmall && `${project.imageSmall} 800w, ${project.image} 1200w`}
                          sizes="(max-width: 850px) 92vw, 56vw"
                          width={1200}
                          height={900}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          style={{ objectPosition: project.imagePosition }}
                        />
                        <span className="project-visit">
                          {project.cta} <ArrowUpRight size={15} aria-hidden="true" />
                        </span>
                      </a>
                      <div className="scene-credits">
                        <span className="scene-count">
                          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                          <time>{project.year}</time>
                        </span>
                        <h3>{project.title ?? project.name}</h3>
                        <div className="scene-about">
                          <p>{project.type}</p>
                          <small>{project.stack}</small>
                          <a
                            className="project-quote"
                            href={similarProject}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Quero um projeto como ${project.name}: conversar pelo WhatsApp`}
                          >
                            Quero um projeto assim <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                      <div className="scene-shade" aria-hidden="true" />
                    </div>
                  </article>
                </Fragment>
              );
            })}
          </div>
        </section>

        <section className="about-section" id="sobre">
          <div className="about-kicker">Um pouco sobre mim</div>
          <div className="about-copy">
            <h2 data-reveal>
              <MaskLines lines={["Design que faz sentido.", <em key="code">Código que funciona.</em>]} />
            </h2>
            <p>
              <Words>
                Sou Isaac, profissional por trás da Isac Dev. Crio experiências web completas, da interface à lógica que faz tudo funcionar, sempre buscando soluções claras e bem executadas.
              </Words>
            </p>
            <div className="skills" aria-label="Competências">
              {skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <a className="cv-link" href={profile.resume} target="_blank" rel="noreferrer">
              Baixar currículo <FileDown size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="contact-section" id="contato">
          {christmas && <Snowfall />}
          <p>{christmas ? `Boas festas! Comece ${upcomingYear()} com seu projeto no ar.` : "Tem uma ideia em mente?"}</p>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="Conversar com a Isac Dev pelo WhatsApp"
            data-reveal
          >
            <MaskLines lines={["Vamos criar", <>algo marcante.<ArrowUpRight aria-hidden="true" /></>]} />
          </a>
          <div className="contact-bottom">
            {christmas && <Pines />}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <div>
              <a href="https://github.com/isacsampa" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/isac-sampaio-4973a8210/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://www.instagram.com/oisacrocha/" target="_blank" rel="noreferrer">Instagram</a>
              <a className="back-to-top" href="#inicio">Topo <ArrowUp size={14} aria-hidden="true" /></a>
            </div>
          </div>
          <p className="copyright">© {new Date().getFullYear()} Isac Dev · Todos os direitos reservados</p>
        </section>
      </main>
    </div>
  );
}
