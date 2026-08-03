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
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import profilePhoto from "@/assets/isac-office-portrait.png";
import flowDayImage from "@/assets/flowday-showcase.png";
import hubLinksImage from "@/assets/hub-links-showcase.png";
import bolaoImage from "@/assets/bolao-copa.png";
import advocaciaImage from "@/assets/advocacia-showcase.png";

const profile = {
  brand: "Isac Dev",
  personalName: "Isaac Rocha Sampaio",
  role: "Desenvolvedor full-stack",
  intro:
    "Transformo ideias complexas em soluções digitais elegantes, funcionais e fáceis de usar.",
  email: "isacsampa4@gmail.com",
  whatsapp:
    "https://wa.me/55086995443162?text=Ol%C3%A1%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.",
  resume:
    "https://isacsampa.github.io/Portiflio-isac.dev/Curr%C3%ADculo%20isaac%20rocha%20samapaio%20(1).pdf",
};

const projects = [
  {
    number: "01",
    name: "FlowDay",
    type: "Plataforma de produtividade que transforma tarefas soltas em um dia organizado, com blocos de foco, pausas e assistência inteligente.",
    year: "2026",
    image: flowDayImage,
    url: "https://flowday-app-ten.vercel.app/",
    external: true,
    cta: "Organizar meu dia",
    imagePosition: "center center",
    stack: "Next.js · TypeScript · IA",
  },
  {
    number: "02",
    name: "Kareen — Hub comercial",
    type: "Hub comercial para criadora de conteúdo, conectando audiência a curso, cupons e propostas de publicidade.",
    year: "2026",
    image: hubLinksImage,
    url: "https://kareenguimaraess.com.br/",
    external: true,
    cta: "Explorar experiência",
    imagePosition: "center center",
    stack: "HTML · CSS · JavaScript",
  },
  {
    number: "03",
    name: "Bolão da Copa 2026",
    type: "Plataforma de palpites com ranking ao vivo, pontuação automática e desempenho detalhado de cada participante.",
    year: "2026",
    image: bolaoImage,
    url: "https://bolaocopa-2026.onrender.com/",
    external: true,
    cta: "Acompanhar ranking",
    imagePosition: "center top",
    stack: "JavaScript · Banco de dados",
  },
  {
    number: "04",
    name: "Júnior Rêgo Advocacia",
    type: "Experiência institucional para escritório jurídico, com áreas de atuação, conteúdo estratégico e contato orientado à conversão.",
    year: "2025",
    image: advocaciaImage,
    url: "#contato",
    external: false,
    cta: "Criar projeto semelhante",
    imagePosition: "center top",
    stack: "React · TypeScript · SEO",
  },
];

function RevealText({ children, delay = 0 }: { children: string; delay?: number }) {
  return (
    <span className="reveal-text" style={{ animationDelay: `${delay}ms` }}>
      {children.split("").map((letter, index) => (
        <span key={`${letter}-${index}`} style={{ animationDelay: `${delay + index * 55}ms` }}>
          {letter === " " ? "\u00a0" : letter}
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
    <div className="site-shell">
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
          <h1 className="hero-name" aria-label={profile.brand}>
            <div><RevealText>ISAC</RevealText></div>
            <div><RevealText delay={150}>DEV</RevealText></div>
          </h1>

          <div
            className="identity-card"
            onMouseMove={handleCardMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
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

          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.intro}</p>

          <a className="scroll-link" href="#projetos">
            Ver trabalhos
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </section>

        <section className="projects-section" id="projetos">
          <div className="section-heading">
            <p><Asterisk size={17} /> Seleção</p>
            <h2>Projetos com<br />intenção.</h2>
            <span>Projetos reais que unem desenvolvimento, clareza e uma boa experiência.</span>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <a
                className="project-card"
                href={project.url}
                target={project.external ? "_blank" : undefined}
                rel={project.external ? "noreferrer" : undefined}
                aria-label={project.external
                  ? `${project.name}: abrir projeto em nova aba`
                  : `${project.name}: solicitar um projeto semelhante`}
                key={project.name}
              >
                <div className="project-art">
                  <img
                    src={project.image}
                    alt={`Tela do projeto ${project.name}`}
                    style={{ objectPosition: project.imagePosition }}
                  />
                  <span className="project-visit">{project.cta}</span>
                  <ArrowUpRight className="project-arrow" aria-hidden="true" />
                </div>
                <div className="project-meta">
                  <span>{project.number}</span>
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.type}</p>
                    <small>{project.stack}</small>
                  </div>
                  <time>{project.year}</time>
                </div>
              </a>
            ))}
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
              {["HTML5", "CSS3", "JavaScript", "Python", "Figma", "Banco de dados"].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <a className="cv-link" href={profile.resume} target="_blank" rel="noreferrer">
              Baixar currículo <FileDown size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <p>Tem uma ideia em mente?</p>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="Conversar com a Isac Dev pelo WhatsApp"
          >
            Vamos criar<br />algo marcante.<ArrowUpRight aria-hidden="true" />
          </a>
          <div className="contact-bottom">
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
