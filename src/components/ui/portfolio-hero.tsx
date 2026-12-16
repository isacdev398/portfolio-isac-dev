import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Asterisk,
  Code2,
  FileDown,
  Menu,
  Moon,
  MousePointer2,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import profilePhoto from "@/assets/isac-office-portrait.webp";
import flowDayImage from "@/assets/flowday-showcase.webp";
import hubLinksImage from "@/assets/hub-links-showcase.png";
import bolaoImage from "@/assets/bolao-copa.webp";
import advocaciaImage from "@/assets/advocacia-showcase.webp";
import advcontrolImage from "@/assets/advcontrol-showcase.webp";
import unhasImage from "@/assets/unhas-de-fada-showcase.webp";
import atendenteImage from "@/assets/atendente-whatsapp-showcase.webp";
import maquiagemImage from "@/assets/maquiagem-descomplicada-showcase.webp";
import {
  ChristmasLights,
  Pines,
  SantaHat,
  Snowbank,
  SnowCap,
  Snowfall,
  isChristmasSeason,
  upcomingYear,
} from "@/components/ui/christmas";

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
  type: string;
  year: string;
  image: string;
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
    cta: "Quero um atendente",
    imagePosition: "center center",
    stack: "Python · Gemini · WhatsApp",
  },
  {
    name: "Maquiagem Descomplicada",
    type: "Página de vendas de curso online que apresenta o conteúdo, tira dúvidas e conduz a aluna até a matrícula.",
    year: "2026",
    image: maquiagemImage,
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
    type: "Hub comercial para criadora de conteúdo, conectando audiência a curso, cupons e propostas de publicidade.",
    year: "2026",
    image: hubLinksImage,
    url: "https://kareenguimaraess.com.br/",
    cta: "Explorar experiência",
    imagePosition: "center center",
    stack: "HTML · CSS · JavaScript",
  },
  {
    name: "Júnior Rêgo Advocacia",
    type: "Site institucional para escritório de advocacia, com estátua da Justiça em 3D, áreas de atuação, dúvidas frequentes e contato direto pelo WhatsApp.",
    year: "2026",
    image: advocaciaImage,
    url: "https://regojunioradv.vercel.app/",
    cta: "Visitar o site",
    imagePosition: "center center",
    stack: "Astro · Three.js · SEO",
  },
  {
    name: "Bolão da Copa 2026",
    type: "Plataforma de palpites com ranking ao vivo, pontuação automática e desempenho detalhado de cada participante.",
    year: "2026",
    image: bolaoImage,
    url: "https://bolaocopa-2026.onrender.com/",
    cta: "Acompanhar ranking",
    imagePosition: "center top",
    stack: "JavaScript · Banco de dados",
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
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("isac-theme", dark ? "dark" : "light");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#06110b" : "#edf3ee");
  }, [dark]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const close = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleCardMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - rect.top) / rect.height - 0.5) * -10,
      y: ((event.clientX - rect.left) / rect.width - 0.5) * 10,
    });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`site-shell ${christmas ? "is-christmas" : ""}`}>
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
            <div><RevealText firstLetterTopper={christmas && <SantaHat />}>ISAC</RevealText></div>
            <div><RevealText delay={150}>DEV</RevealText></div>
          </h1>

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
          <div className="section-heading">
            <p><Asterisk size={17} /> Serviços</p>
            <h2>O que eu<br />crio.</h2>
            <span>Escolha o que mais se parece com a sua necessidade e me chame para conversar.</span>
          </div>

          <ul className="services-list">
            {services.map((service) => (
              <li key={service.name}>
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
        </section>

        <section className="projects-section" id="projetos">
          <div className="section-heading">
            <p><Asterisk size={17} /> Seleção</p>
            <h2>Projetos com<br />intenção.</h2>
            <span>Projetos reais que unem desenvolvimento, clareza e uma boa experiência.</span>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => {
              const similarProject = whatsappLink(
                `Olá! Vi o projeto ${project.name} no seu portfólio e quero algo parecido para o meu negócio.`,
              );

              return (
                <article className="project-card" key={project.name}>
                  {christmas && <SnowCap />}
                  <a
                    className="project-art"
                    href={project.url ?? similarProject}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={project.url
                      ? `${project.cta}: abrir ${project.name} em nova aba`
                      : `${project.cta}: conversar pelo WhatsApp`}
                  >
                    <img
                      src={project.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: project.imagePosition }}
                    />
                    <span className="project-visit">{project.cta}</span>
                    <ArrowUpRight className="project-arrow" aria-hidden="true" />
                  </a>
                  <div className="project-meta">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{project.name}</h3>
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
                    <time>{project.year}</time>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="about-section" id="sobre">
          <div className="about-kicker">Um pouco sobre mim</div>
          <div className="about-copy">
            <h2>Design que faz sentido.<br /><em>Código que funciona.</em></h2>
            <p>
              Sou Isaac, profissional por trás da Isac Dev. Crio experiências web completas, da
              interface à lógica que faz tudo funcionar, sempre buscando soluções claras e bem executadas.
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
          >
            Vamos criar<br />algo marcante.<ArrowUpRight aria-hidden="true" />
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
