import type { Language } from "../i18n/strings";

type LocalizedText = Record<Language, string>;

export type ProjectStatus = "wip" | "demo" | "beta" | "package";

export type ProjectMedia =
  /** A YouTube video, shown as its thumbnail until clicked */
  | { kind: "youtube"; id: string }
  /** A video file in /public, with a cover image */
  | { kind: "video"; src: string; poster: string };

export type GalleryItem = { src: string; caption: LocalizedText };

export type Project = {
  title: LocalizedText;
  description: LocalizedText;
  status: ProjectStatus;
  /** Shown next to the status badge, e.g. "v0.3.0" */
  version?: string;
  tech: string[];
  media: ProjectMedia;
  /** Optional YouTube id of an older build, shown as a secondary link */
  earlierBuildId?: string;
  /** Extra screenshots and GIFs, opened in a lightbox */
  gallery?: GalleryItem[];
  /** A short small-print line, e.g. how the art was made */
  note?: LocalizedText;
  /** Accent colour for the card */
  accent: string;
};

const VN = "/media/vn-framework";

export const projects: Project[] = [
  {
    title: {
      en: "A Moth's Touch",
      es: "A Moth's Touch",
    },
    description: {
      en: "A yuri romance visual novel about a shy streamer and one strange month, with four routes and eight endings. The story is written as scripts compiled to data, checked for dead ends and balanced by a simulator that plays thousands of runs. English and Spanish, gamepad support and over 900 automated tests.",
      es: "Novela visual de romance yuri sobre una streamer tímida y un mes muy extraño, con cuatro rutas y ocho finales. La historia se escribe como scripts que se compilan a datos, se revisa en busca de callejones sin salida y se balancea con un simulador que juega miles de partidas. En inglés y español, con soporte para control y más de 900 pruebas automatizadas.",
    },
    status: "beta",
    tech: ["Unity", "C#", "Data-driven story", "Simulation", "EN / ES", "Automated tests"],
    media: { kind: "youtube", id: "hVaOO8XzVQQ" },
    note: {
      en: "Art made with AI image tools.",
      es: "Arte creado con herramientas de IA.",
    },
    accent: "#c084fc",
  },
  {
    title: {
      en: "VN Framework",
      es: "VN Framework",
    },
    description: {
      en: "A Unity visual-novel layer that tests branching stories like code, rebuilt from A Moth's Touch. vn check walks every path for stat budgets, gates and dead ends; vn sim plays 80,000 runs in about six seconds. Minigames plug in through call nodes, and the story runs inside any Unity scene.",
      es: "Una capa de novela visual para Unity que prueba historias ramificadas como si fueran código, reconstruida a partir de A Moth's Touch. vn check recorre cada camino buscando presupuestos de stats, condiciones y callejones sin salida; vn sim juega 80,000 partidas en unos seis segundos. Los minijuegos se conectan con nodos call y la historia corre dentro de cualquier escena de Unity.",
    },
    status: "package",
    version: "v0.3.0",
    tech: ["Unity 6", "C#", "UPM package", ".NET CLI", "Simulation", "Claude Code"],
    media: { kind: "video", src: `${VN}/demo.mp4`, poster: `${VN}/architecture.png` },
    gallery: [
      {
        src: `${VN}/architecture.png`,
        caption: {
          en: "One rule set, checked outside Unity, played inside it.",
          es: "Un solo conjunto de reglas, revisado fuera de Unity y jugado dentro.",
        },
      },
      {
        src: `${VN}/vn_check_error.png`,
        caption: {
          en: "Every path checked before Unity opens: a gate typo and an unreachable ending, caught.",
          es: "Cada camino revisado antes de abrir Unity: un error en una condición y un final inalcanzable, detectados.",
        },
      },
      {
        src: `${VN}/vn_sim.png`,
        caption: {
          en: "80,000 playthroughs in about six seconds, with how often each ending happens.",
          es: "80,000 partidas en unos seis segundos, con qué tan seguido ocurre cada final.",
        },
      },
      {
        src: `${VN}/dash.gif`,
        caption: {
          en: "Story calls gameplay: the Lantern Dash minigame runs through a call node (2× speed).",
          es: "La historia llama al gameplay: el minijuego Lantern Dash corre con un nodo call (velocidad 2×).",
        },
      },
      {
        src: `${VN}/choice.gif`,
        caption: {
          en: "A choice tints the lead's hair, with a sparkle and an achievement.",
          es: "Una decisión tiñe el cabello del personaje principal, con destello y logro.",
        },
      },
    ],
    note: {
      en: "Built by directing AI coding sessions (Claude Code); I made the design calls and verified every result. Placeholder art on purpose.",
      es: "Hecho dirigiendo sesiones de programación con IA (Claude Code); yo tomé las decisiones de diseño y verifiqué cada resultado. Arte provisional a propósito.",
    },
    accent: "#a3e635",
  },
  {
    title: {
      en: "Flames of Faith",
      es: "Flames of Faith",
    },
    description: {
      en: "2D action roguelike inspired by Brotato and Vampire Survivors.",
      es: "Roguelike de acción en 2D inspirado en Brotato y Vampire Survivors.",
    },
    status: "wip",
    tech: ["Unity", "C#", "ScriptableObjects", "SQLite", "2D"],
    media: { kind: "youtube", id: "RgeFQCJBxF0" },
    earlierBuildId: "Pd9jGSP8eIQ",
    accent: "#f472b6",
  },
  {
    title: {
      en: "Kanator Falls",
      es: "Kanator Falls",
    },
    description: {
      en: "3D ARPG adventure game with exploration, questing, leveling, shop and a simple boss fight.",
      es: "Juego de aventura ARPG en 3D con elementos de exploración, misiones, subir de nivel, tienda y una simple pelea contra un jefe.",
    },
    status: "demo",
    tech: ["Unity", "C#", "ScriptableObjects", "3D"],
    media: { kind: "youtube", id: "fuu1GIiQ3dw" },
    accent: "#22d3ee",
  },
];
