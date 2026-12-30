import {ResearchAtlas} from "./components/ResearchAtlas";
import {ResearchLibrary} from "./components/ResearchLibrary";
import {ResearchLab} from "./components/ResearchLab";
import { useState } from "react";
import { ArrowDownRight, BookOpen } from "lucide-react";
import { Header } from "./components/Header";
import { ResilientImage } from "./components/ResilientImage";
import { BipartiteExplorer } from "./components/BipartiteExplorer";
import { AdditionChainExplorer } from "./components/AdditionChainExplorer";
import { VideoStudio } from "./components/VideoStudio";
import { CitationModal } from "./components/CitationModal";
import { IMAGES, KEY_FACTS, SIAM_PAPER } from "./data/research";

export default function App() {
  const [citationOpen, setCitationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fbf9f5] text-[#1c1917] flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Editorial Split */}
        <section id="introducere" className="border-b border-[#ddd6ca]">
          <div className="mx-auto max-w-6xl px-6 pt-12 pb-14 lg:pt-16 lg:pb-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs tracking-widest uppercase text-[#6c665e]">
                    Cercetare matematică independentă · XILONAI
                  </p>
                  <h1 className="mt-5 font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-medium leading-[1.08] tracking-tight text-[#1c1917]">
                    De la dezvoltator autodidact la cercetare matematică internațională.
                  </h1>
                  <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#524d47] sm:text-lg">
                    Fără studii universitare, dar cu pasiune pentru matematică, informatică și
                    inteligență artificială, am reușit să transform curiozitatea în rezultate
                    concrete de cercetare — prin experimentare, formalizare și verificare.
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <a
                    href="#lucrari"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#1e3a8a] px-6 py-3 text-sm font-medium text-[#fbf9f5] transition-colors hover:bg-[#172e6e] whitespace-nowrap"
                  >
                    Explorează lucrările
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#studio-video"
                    className="text-sm font-medium text-[#1c1917] underline underline-offset-4 decoration-[#a69d90] transition-colors hover:decoration-[#1e3a8a] hover:text-[#1e3a8a] whitespace-nowrap"
                  >
                    Deschide studioul video
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="h-full flex flex-col">
                  <div className="relative flex-1 overflow-hidden border border-[#ddd6ca] bg-[#f2ede4] aspect-[4/5] lg:aspect-auto lg:min-h-[460px]">
                    <ResilientImage
                      src={IMAGES.heroMonograph}
                      alt="Schițe geometrice de grafuri bipartite, compas din alamă și stilou pe hârtie de arhivă"
                      fallbackTitle="Monografie matematică"
                      loading="eager"
                      className="h-full w-full object-cover lg:h-full"
                    />
                  </div>
                  <figcaption className="mt-2.5 font-serif text-xs italic text-[#6c665e]">
                    Pl. 1 — Note de lucru privind dualitatea de acoperire și structuri bipartite.
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Quantitative Proof Strip directly below the split */}
            <dl className="mt-14 grid grid-cols-1 gap-8 border-t border-[#ddd6ca] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {KEY_FACTS.map((item) => (
                <div key={item.value} className="space-y-1.5">
                  <dt className="font-mono text-2xl font-medium tracking-tight tabular-nums text-[#1c1917] sm:text-3xl">
                    {item.value}
                  </dt>
                  <dd className="text-xs leading-relaxed text-[#524d47]">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Chapter 01 — Graph Theory & Lean 4 */}
        <section id="lucrari" className="border-b border-[#ddd6ca] py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs tracking-widest uppercase text-[#6c665e]">
                  Capitolul 01 · Teoria grafurilor și matematica discretă
                </p>
                <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-[#1c1917] sm:text-4xl lg:text-[2.75rem]">
                  „{SIAM_PAPER.title}”
                </h2>

                <p className="drop-cap max-w-2xl text-base leading-[1.78] text-[#3f3a34]">
                  Cercetarea mea explorează teoria grafurilor bipartite complete, dualitatea acoperirilor și metode de verificare formală.
                </p>

                <p className="max-w-2xl text-base leading-[1.78] text-[#3f3a34]">
                  Lucrările în curs combină raționamente matematice, experimente computaționale și formalizare în Lean 4.
                </p>

                <p className="max-w-2xl text-base leading-[1.78] text-[#3f3a34]">
                  Detaliile manuscriselor, rezultatele nepublicate și corespondența rămân private până la autorizarea publicării lor.
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setCitationOpen(true)}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#1c1917] px-5 py-2.5 text-xs font-medium tracking-wide text-[#1c1917] transition-colors hover:bg-[#1c1917] hover:text-[#fbf9f5] cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Vezi citarea BibTeX
                  </button>
                </div>
              </div>

              {/* Museum Accession Metadata Grid */}
              <aside className="lg:col-span-5 space-y-6">
                <figure>
                  <div className="overflow-hidden border border-[#ddd6ca] bg-[#f2ede4] aspect-[4/3]">
                    <ResilientImage
                      src={IMAGES.graphDualityPlate}
                      alt="Sculptură geometrică minimalistă cu fire indigo întinse între două bare de alamă, evocând un graf bipartit complet"
                      fallbackTitle="Graf bipartit complet"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 font-serif text-xs italic text-[#6c665e]">
                    Pl. 2 — Model spațial simbolic al conexiunilor dintr-un graf bipartit complet.
                  </figcaption>
                </figure>

                <dl className="divide-y divide-[#ddd6ca] border-t border-b border-[#ddd6ca] text-sm">
                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-[#6c665e]">Autor portal</dt>
                    <dd className="mt-1 text-[#1c1917]">{SIAM_PAPER.authors}</dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-[#6c665e]">Tip de resursă</dt>
                    <dd className="mt-1 text-[#1c1917]">
                      {SIAM_PAPER.journal} ·{" "}
                      <span className="font-mono text-xs">{SIAM_PAPER.manuscriptId}</span>
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-[#6c665e]">
                      Domeniu de studiu
                    </dt>
                    <dd className="mt-1 text-[#1c1917]">{SIAM_PAPER.conjecture}</dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-[#6c665e]">
                      Verificare formală
                    </dt>
                    <dd className="mt-1 text-[#1c1917]">{SIAM_PAPER.formalization}</dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-[#6c665e]">Statut</dt>
                    <dd className="mt-1 text-[#1e3a8a] font-medium">{SIAM_PAPER.status}</dd>
                  </div>
                </dl>
              </aside>
            </div>

            {/* Interactive Bipartite Graph Cover Duality Explorer */}
            <div className="mt-16">
              <BipartiteExplorer />
            </div>
          </div>
        </section>

        {/* Chapter 02 — Addition Chains Theory */}
        <section id="lanturi" className="border-b border-[#ddd6ca] bg-[#f2ede4]/65 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <figure>
                  <div className="overflow-hidden border border-[#ddd6ca] bg-[#f2ede4] aspect-[4/3]">
                    <ResilientImage
                      src={IMAGES.additionChainPlate}
                      alt="Prisme din ardezie și alamă dispuse în progresie binară pe hârtie de arhivă"
                      fallbackTitle="Proporții binare"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 font-serif text-xs italic text-[#6c665e]">
                    Pl. 3 — Dublări succesive și echilibru structural în reprezentarea binară.
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                <p className="text-xs tracking-widest uppercase text-[#6c665e]">
                  Capitolul 02 · Teoria lanțurilor de adunare — Addition Chains
                </p>
                <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-[#1c1917] sm:text-4xl lg:text-[2.6rem]">
                  Limite structurale și reprezentarea binară a numerelor
                </h2>

                <p className="max-w-2xl text-base leading-[1.78] text-[#3f3a34]">
                  Am elaborat alte două manuscrise matematice privind limitele structurale ale
                  lanțurilor de adunare și reprezentarea binară a numerelor — un domeniu fundamental
                  cu aplicații directe în informatică, criptografie și optimizarea calculelor
                  aritmetice.
                </p>

                <p className="max-w-2xl text-base leading-[1.78] text-[#3f3a34]">
                  Studiul include explorarea limitelor și generalizărilor. Detaliile dialogului științific rămân private.
                </p>

                {/* Editorial pull quote with hairline top/bottom dividers */}
                <blockquote className="mt-8 border-t border-b border-[#ccc3b5] py-6">
                  <p className="font-serif text-xl italic leading-relaxed text-[#1c1917] sm:text-2xl">
                    Dialogul științific direct cu specialiști consacrați ajută la evaluarea nu doar a
                    rezultatelor punctuale, ci și a direcției de generalizare a cercetării independente.
                  </p>
                  <footer className="mt-3 text-xs tracking-wider uppercase text-[#6c665e]">
                    Cercetare independentă · Lanțuri de adunare
                  </footer>
                </blockquote>
              </div>
            </div>

            {/* Interactive Addition Chain Explorer */}
            <div className="mt-16">
              <AdditionChainExplorer />
            </div>
          </div>
        </section>

        {/* Chapter 03 — Dark Obsidian Video Generation Studio */}
        <ResearchAtlas />
        <ResearchLab />
        <ResearchLibrary />
        <VideoStudio />
        <section className="max-w-5xl mx-auto px-6 py-10"><h2 className="font-serif text-2xl">Transparență și verificare</h2><p className="mt-3">Informațiile academice din acest portal provin din materialul de prezentare al autorului. Statutul editorial și verificările independente trebuie confirmate prin documentele originale. Calculatoarele interactive sunt instrumente demonstrative, nu certificate Lean.</p><a className="underline mt-3 inline-block" href="https://github.com/Xilonalpha" rel="noopener noreferrer">Depozite publice XILONAI</a></section>

        {/* Chapter 04 — The Journey Continues */}
        <section id="parcurs" className="border-t border-[#ddd6ca] py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs tracking-widest uppercase text-[#6c665e]">
                  Capitolul 04 · Cercetarea continuă
                </p>
                <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-[#1c1917] sm:text-4xl lg:text-[2.6rem]">
                  Cunoașterea și tehnologia deschid drumuri dincolo de tiparele clasice
                </h2>

                <p className="max-w-2xl text-base leading-[1.78] text-[#3f3a34]">
                  Pentru mine, ca dezvoltator și cercetător independent autodidact, aceste realizări
                  reprezintă începutul unei noi etape. Nu am urmat o facultate de matematică sau
                  informatică. Am învățat independent, am experimentat, am greșit, am perseverat și
                  am folosit inteligența artificială ca instrument de cercetare.
                </p>

                <p className="max-w-2xl text-base leading-[1.78] text-[#3f3a34]">
                  Cred că accesul la cunoaștere și tehnologie poate deschide oportunități
                  extraordinare, indiferent de parcursul educațional al unei persoane.
                </p>

                <div className="pt-4 border-t border-[#ddd6ca] max-w-md">
                  <p className="font-serif text-2xl font-semibold text-[#1c1917]">
                    Calin Zagor — XILONAI
                  </p>
                  <p className="mt-1 text-sm text-[#6c665e]">Independent Developer &amp; Researcher</p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure>
                  <div className="overflow-hidden border border-[#ddd6ca] bg-[#f2ede4] aspect-[4/3]">
                    <ResilientImage
                      src={IMAGES.autodidactDeskPlate}
                      alt="Birou liniștit de cercetător independent în lumina dimineții, caiet deschis, laptop și ceașcă de cafea"
                      fallbackTitle="Atelierul de cercetare"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 font-serif text-xs italic text-[#6c665e]">
                    Pl. 4 — Spațiu de lucru independent: disciplină, experimentare și verificare.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#ddd6ca] bg-[#f2ede4]/55 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-lg font-semibold text-[#1c1917]">
              Calin Zagor — XILONAI
            </p>
            <p className="mt-0.5 text-xs text-[#6c665e]">
              Independent Developer &amp; Researcher · Teoria grafurilor &amp; lanțuri de adunare
            </p>
          </div>
          <nav aria-label="Linkuri subsol" className="flex flex-wrap items-center gap-6 text-xs text-[#524d47]">
            <a href="#lucrari" className="hover:text-[#1c1917] transition-colors">
              Teoria grafurilor
            </a>
            <a href="#lanturi" className="hover:text-[#1c1917] transition-colors">
              Lanțuri binare
            </a>
            <a href="#studio-video" className="hover:text-[#1c1917] transition-colors">
              Studio video
            </a>
            <button
              type="button"
              onClick={() => setCitationOpen(true)}
              className="hover:text-[#1c1917] transition-colors cursor-pointer"
            >
              Citare BibTeX
            </button>
          </nav>
        </div>
      </footer>

      <CitationModal open={citationOpen} onClose={() => setCitationOpen(false)} />
    </div>
  );
}
