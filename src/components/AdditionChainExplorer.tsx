import { useMemo, useState } from "react";
import { computeBinaryChain, computeOptimalChain, hammingWeight } from "../lib/additionChains";

const EXAMPLE_TARGETS = [15, 23, 31, 55, 87, 191] as const;

export function AdditionChainExplorer() {
  const [rawInput, setRawInput] = useState("23");
  const [activeView, setActiveView] = useState<"optimal" | "binary">("optimal");

  const target = useMemo(() => {
    const parsed = parseInt(rawInput, 10);
    if (!Number.isFinite(parsed)) return 23;
    return Math.min(255, Math.max(2, parsed));
  }, [rawInput]);

  const analysis = useMemo(() => {
    const binary = computeBinaryChain(target);
    const optimal = computeOptimalChain(target);
    const bits = target.toString(2);
    const weight = hammingWeight(target);
    const saved = binary.length - optimal.length;
    return { binary, optimal, bits, weight, saved };
  }, [target]);

  const displayed = activeView === "optimal" ? analysis.optimal : analysis.binary;

  return (
    <div className="border border-[#ddd6ca] bg-[#fbf9f5]">
      <div className="flex flex-col gap-5 border-b border-[#ddd6ca] px-6 py-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs tracking-widest uppercase text-[#6c665e]">
            Calculator interactiv · Lanțuri de adunare exacte
          </p>
          <h3 className="mt-1 font-serif text-2xl font-medium text-[#1c1917]">
            Comparație: metoda binară vs. lanț optimizat
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="chain-target" className="text-xs font-medium text-[#524d47]">
            Număr țintă (2–255)
          </label>
          <input
            id="chain-target"
            type="number"
            min={2}
            max={255}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            className="w-24 rounded-sm border border-[#ccc3b5] bg-white px-3 py-1.5 font-mono text-sm tabular-nums text-[#1c1917]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ebe5da] bg-[#f2ede4]/55 px-6 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs text-[#6c665e]">Exemple clasice:</span>
          {EXAMPLE_TARGETS.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setRawInput(String(num))}
              className={`rounded-sm px-2.5 py-1 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                target === num
                  ? "bg-[#1e3a8a] text-[#fbf9f5]"
                  : "bg-[#fbf9f5] text-[#524d47] border border-[#ddd6ca] hover:text-[#1c1917]"
              }`}
            >
              {num}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1 bg-[#e9e2d6] p-1 rounded-sm" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "optimal"}
            onClick={() => setActiveView("optimal")}
            className={`rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === "optimal"
                ? "bg-[#fbf9f5] text-[#1c1917]"
                : "text-[#524d47] hover:text-[#1c1917]"
            }`}
          >
            Lanț optim ({analysis.optimal.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "binary"}
            onClick={() => setActiveView("binary")}
            className={`rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === "binary"
                ? "bg-[#fbf9f5] text-[#1c1917]"
                : "text-[#524d47] hover:text-[#1c1917]"
            }`}
          >
            Metoda binară ({analysis.binary.length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-[#ddd6ca] sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-[#fbf9f5] px-6 py-4">
          <p className="text-xs text-[#6c665e]">Reprezentare binară</p>
          <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[#1c1917]">
            {analysis.bits}
            <sub className="ml-0.5 text-xs text-[#6c665e]">2</sub>
          </p>
        </div>
        <div className="bg-[#fbf9f5] px-6 py-4">
          <p className="text-xs text-[#6c665e]">Greutate Hamming ν(n)</p>
          <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[#1c1917]">
            {analysis.weight} biți de 1
          </p>
        </div>
        <div className="bg-[#fbf9f5] px-6 py-4">
          <p className="text-xs text-[#6c665e]">Lungime optimă vs. binară</p>
          <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[#1c1917]">
            {analysis.optimal.length} <span className="text-sm text-[#6c665e]">față de</span>{" "}
            {analysis.binary.length}
          </p>
        </div>
        <div className="bg-[#fbf9f5] px-6 py-4">
          <p className="text-xs text-[#6c665e]">Operații economisite</p>
          <p
            className={`mt-1 font-mono text-lg font-medium tabular-nums ${
              analysis.saved > 0 ? "text-[#1e3a8a]" : "text-[#524d47]"
            }`}
          >
            {analysis.saved > 0 ? `−${analysis.saved} adunări` : "Identice"}
          </p>
        </div>
      </div>

      <div className="border-t border-[#ddd6ca] px-6 py-5">
        <p className="text-xs text-[#6c665e]">
          Secvență {activeView === "optimal" ? "optimizată" : "binară"} ({displayed.values.length}{" "}
          termeni, {displayed.length} pași):
        </p>
        <p className="mt-2 font-mono text-sm leading-relaxed tabular-nums text-[#1c1917]">
          {displayed.values.join("  →  ")}
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[460px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ddd6ca] text-xs font-medium text-[#6c665e]">
                <th className="py-2 pr-4">Pas</th>
                <th className="py-2 pr-4">Termen</th>
                <th className="py-2 pr-4">Descompunere</th>
                <th className="py-2">Tip operație</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebe5da] font-mono text-xs tabular-nums">
              {displayed.steps.map((step) => (
                <tr key={`${activeView}-${step.index}`} className="text-[#1c1917]">
                  <td className="py-2.5 pr-4 text-[#6c665e]">a{step.index}</td>
                  <td className="py-2.5 pr-4 font-medium">{step.value}</td>
                  <td className="py-2.5 pr-4 text-[#524d47]">
                    {step.leftValue} + {step.rightValue} = {step.value}{" "}
                    <span className="text-[#78716c]">
                      (a{step.leftIndex} + a{step.rightIndex})
                    </span>
                  </td>
                  <td className="py-2.5 font-sans text-xs text-[#524d47]">
                    {step.operation === "dublare" ? "Dublare" : "Adunare mixtă"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
