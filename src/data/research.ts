export const IMAGES = {
  heroMonograph: new URL("../assets/images/hero_monograph_1798660426369.jpg", import.meta.url).href,
  graphDualityPlate: new URL("../assets/images/graph_duality_plate_1798660428466.jpg", import.meta.url).href,
  additionChainPlate: new URL("../assets/images/addition_chain_plate_1798660427467.jpg", import.meta.url).href,
  videoPosterMath: new URL("../assets/images/video_poster_math_1798660427495.jpg", import.meta.url).href,
  autodidactDeskPlate: new URL("../assets/images/autodidact_desk_plate_1798660429479.jpg", import.meta.url).href,
} as const;

export const KEY_FACTS = [
  {value:"254",label:"Ținte numerice pentru laboratorul lanțurilor"},
  {value:"3",label:"Limbi disponibile în atlasul proiectelor"},
  {value:"2",label:"Exploratoare matematice interactive"},
  {value:"0 €",label:"Cost API al funcțiilor locale"}
] as const;
export const SIAM_PAPER = {
  title:"Teoria grafurilor și acoperirile bipartite",
  authors:"Calin Zagor — XILONAI",
  journal:"Portal de cercetare independentă",
  manuscriptId:"Ediție publică",
  status:"Cercetare în curs; manuscrise nepublicate",
  conjecture:"Acoperiri, structuri bipartite și matematică discretă",
  formalization:"Lean 4 — direcție de cercetare",
} as const;
export const SIAM_BIBTEX = `@misc{zagor2026xilonai,
  author = {Zagor, Calin},
  title = {XILONAI Research},
  year = {2026},
  url = {https://xilonalpha.github.io/XILONAI-Research/},
  note = {Independent research portal}
}`;
export interface VideoPreset {
  id: string;
  label: string;
  aspectRatio: "16:9" | "9:16";
  prompt: string;
}

export const VIDEO_PRESETS: VideoPreset[] = [
  {
    id: "bipartite",
    label: "Dualitatea grafurilor bipartite",
    aspectRatio: "16:9",
    prompt:
      "Cinematic slow-motion architectural film inside a quiet dark obsidian gallery. Fine brushed brass pins stand in two parallel rows while luminous deep Prussian-blue and warm ivory silk threads weave smoothly between them, forming a complete bipartite graph lattice. Soft grazing window light, shallow depth of field, authentic 35mm film grain, calm scholarly atmosphere, no text or watermarks.",
  },
  {
    id: "addition-chains",
    label: "Lanțuri de adunare binare",
    aspectRatio: "16:9",
    prompt:
      "Macro editorial cinema shot of milled dark slate and satin brass geometric prisms sliding cleanly together on warm textured stone paper, combining in exact doubling and addition proportions like a physical mechanical abacus of binary arithmetic. Warm directional side light, crisp shadows, serene museum monograph aesthetic, subtle 35mm grain, no text or numbers.",
  },
  {
    id: "lean-verification",
    label: "Verificare formală Lean 4",
    aspectRatio: "9:16",
    prompt:
      "Vertical editorial film frame of stacked translucent smoked-glass plates in a quiet charcoal studio, each plate etched with delicate intersecting geometric proof lines aligning simultaneously into one crisp optical focus as a single beam of soft ivory light rises through them. Minimalist architectural cinematography, 35mm grain, no text.",
  },
  {
    id: "autodidact-journey",
    label: "Parcursul autodidact",
    aspectRatio: "16:9",
    prompt:
      "Quiet documentary 35mm film pan across a researcher's oak desk at dawn: morning sunlight moving gently over an open cream linen notebook filled with delicate geometric sketches, a brass compass, and a ceramic espresso cup. Reflective, inspiring tone, natural shadows, muted archival color grading, no text.",
  },
];
