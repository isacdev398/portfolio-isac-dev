import "./christmas.css";

/**
 * A decoração aparece sozinha de 1º de dezembro a 6 de janeiro (Dia de Reis).
 * Para testar fora da época, abra o site com ?natal=1. Para esconder, ?natal=0.
 */
export function isChristmasSeason(date = new Date()) {
  const forced = new URLSearchParams(window.location.search).get("natal");
  if (forced === "1") return true;
  if (forced === "0") return false;
  return date.getMonth() === 11 || (date.getMonth() === 0 && date.getDate() <= 6);
}

/** Ano que o cliente está planejando: em dezembro, já é o próximo. */
export function upcomingYear(date = new Date()) {
  return date.getMonth() === 11 ? date.getFullYear() + 1 : date.getFullYear();
}

/**
 * Neve leve: em vez de um elemento animado por floco, são 3 camadas com flocos
 * desenhados num ladrilho que se repete. Cada camada desce numa velocidade
 * (fundo devagar, frente mais rápido) e o navegador só desliza a camada pronta.
 */
function flakeTile(size: number, count: number, rMin: number, rMax: number, seed: number) {
  let state = seed;
  const random = () => (state = (state * 9301 + 49297) % 233280) / 233280;
  const dots = Array.from({ length: count }, () => {
    const r = rMin + random() * (rMax - rMin);
    const cx = r + random() * (size - 2 * r);
    const cy = r + random() * (size - 2 * r);
    return `<circle cx='${cx.toFixed(1)}' cy='${cy.toFixed(1)}' r='${r.toFixed(1)}'/>`;
  }).join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>${dots}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const snowLayers = [
  { tile: 360, flakes: 5, r: [1.2, 2], seconds: 30, opacity: 0.5, seed: 7 },
  { tile: 430, flakes: 4, r: [1.8, 3], seconds: 19, opacity: 0.75, seed: 21 },
  { tile: 540, flakes: 3, r: [2.6, 4], seconds: 13, opacity: 0.95, seed: 42 },
].map(({ tile, flakes, r, seconds, opacity, seed }) => ({
  "--flakes": flakeTile(tile, flakes, r[0], r[1], seed),
  "--tile": `${tile}px`,
  animationDuration: `${seconds}s`,
  opacity,
}) as React.CSSProperties);

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {snowLayers.map((style, index) => <i key={index} style={style} />)}
    </div>
  );
}

const SWAGS = 16;
const bulbPositions = [0.1, 0.3, 0.5, 0.7, 0.9];
const bulbs = Array.from({ length: SWAGS }, (_, swag) => bulbPositions.map((t, index) => ({
  order: swag * bulbPositions.length + index,
  transform: `translate(${swag * 240 + 240 * t} ${4 + 144 * t * (1 - t)}) rotate(${(0.5 - t) * -34})`,
}))).flat();
const lightsView = `0 0 ${SWAGS * 240} 74`;

/**
 * Cordão de luzes: o fio fica parado numa camada e as lâmpadas de cada cor
 * ficam numa camada própria que pisca inteira, como um pisca-pisca de verdade.
 * Piscar uma camada inteira é barato; piscar 80 lâmpadas soltas obrigava a
 * redesenhar o cordão a cada quadro.
 */
export function ChristmasLights() {
  return (
    <div className="lights" aria-hidden="true">
      <svg className="lights-layer" viewBox={lightsView}>
        {Array.from({ length: SWAGS }, (_, swag) => (
          <path className="wire" key={swag} d={`M${swag * 240} 4Q${swag * 240 + 120} 76 ${swag * 240 + 240} 4`} />
        ))}
        {bulbs.map(({ order, transform }) => (
          <rect className="socket" key={order} transform={transform} x="-3.5" y="-2" width="7" height="7" rx="1.5" />
        ))}
      </svg>
      {[0, 1, 2].map((color) => (
        <svg className={`lights-layer bulb-layer bulb-${color}`} viewBox={lightsView} key={color}>
          {bulbs.filter(({ order }) => order % 3 === color).map(({ order, transform }) => (
            <path key={order} transform={transform} d="M-3.5 5C-9 11-7 18 0 23C7 18 9 11 3.5 5Z" />
          ))}
        </svg>
      ))}
    </div>
  );
}

export function SantaHat() {
  return (
    <svg className="santa-hat" viewBox="0 0 120 92" aria-hidden="true">
      <path fill="#e2503a" d="M16 70C20 34 42 8 70 9C92 10 106 26 109 48C98 38 90 37 86 41C92 50 95 60 96 70Z" />
      <path fill="#b93a28" d="M86 41C90 37 98 38 109 48C106 26 92 10 70 9C84 17 88 29 86 41Z" />
      <circle cx="109" cy="54" r="11" fill="#fff" />
      <rect x="6" y="64" width="100" height="23" rx="11.5" fill="#fff" />
      <path fill="#d5e6dc" d="M8 79C30 86 82 86 104 79A11.5 11.5 0 0 1 94.500 87H17.500A11.500 11.500 0 0 1 8 79Z" />
    </svg>
  );
}

export function Snowbank() {
  return (
    <svg className="snowbank" viewBox="0 0 1440 26" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 26V13C120 2 250 4 390 14S640 22 780 11S1060 1 1190 10S1370 17 1440 8V26Z" />
    </svg>
  );
}

export function SnowCap() {
  return (
    <svg className="snowcap" viewBox="0 0 600 25" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 14C0 5 12 4 30 5C120 0 210 6 300 3S500 1 572 5C590 4 600 6 600 14C600 22 588 23 582 16C574 10 566 14 556 13C540 12 536 22 522 21C510 20 508 12 490 12C440 10 420 15 380 13C362 12 360 24 344 23C330 22 330 13 312 12C260 10 220 16 176 13C160 12 158 20 144 20C132 20 130 12 112 12C80 11 60 13 46 13C34 13 32 25 18 25C6 25 0 22 0 14Z" />
    </svg>
  );
}

export function Pines() {
  return (
    <svg className="pines" viewBox="0 0 350 170" aria-hidden="true">
      <g className="tree-back">
        <path d="M60 62L84 102H74L98 138H84L104 162H16L36 138H22L46 102H36Z" />
        <path d="M306 48L332 92H321L346 132H332L350 162H262L280 132H266L291 92H280Z" />
      </g>
      <path className="trunk" d="M52 162H68V170H52ZM298 162H314V170H298ZM176 156H196V170H176Z" />
      <path className="tree" d="M186 22L218 68H205L238 110H222L256 158H116L150 110H134L167 68H154Z" />
      <path className="snow" d="M186 22L204 48C196 46 194 54 186 50C178 54 176 46 168 48ZM60 62L73 84C66 82 64 89 60 86C55 89 53 82 47 84ZM306 48L320 72C313 70 311 77 306 74C301 77 299 70 292 72Z" />
      <path className="star" d="M186 2L190.500 13L202 14L193 21.500L196 33L186 26.500L176 33L179 21.500L170 14L181.500 13Z" />
      {[[176, 66], [200, 80], [168, 94], [190, 104], [216, 122], [150, 138], [182, 136], [226, 148], [202, 146]].map(([cx, cy], index) => (
        <circle
          className={`bulb bulb-${index % 3}`}
          style={{ animationDelay: `${-index * 0.7}s` }}
          cx={cx} cy={cy} r="4.500" key={`${cx}-${cy}`}
        />
      ))}
    </svg>
  );
}
