import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";

interface Preset {
  id: string;
  label: string;
  m: number;
  n: number;
  selected: string[];
  note: string;
}

const PRESETS: Preset[] = [
  {
    id: "k33",
    label: "K₃,₃ echilibrat",
    m: 3,
    n: 3,
    selected: ["U0", "U1", "U2"],
    note: "Acoperire minimă de cardinal 3 prin partiția U (sau V). Dualitatea dintre acoperiri și mulțimi independente devine imediat vizibilă.",
  },
  {
    id: "k25",
    label: "K₂,₅ asimetric",
    m: 2,
    n: 5,
    selected: ["U0", "U1"],
    note: "Două vârfuri din partiția minoră U acoperă toate cele 10 muchii. O alegere asimetrică micșorează drastic acoperirea necesară.",
  },
  {
    id: "k44",
    label: "K₄,₄ dens",
    m: 4,
    n: 4,
    selected: ["U0", "U1", "V0", "V1"],
    note: "Configurație mixtă de test: 4 vârfuri selectate (2 din U, 2 din V) lasă neacoperite exact muchiile dintre vârfurile rămase.",
  },
];

export function BipartiteExplorer() {
  const [m, setM] = useState(3);
  const [n, setN] = useState(4);
  const [selected, setSelected] = useState<Set<string>>(() => new Set(["U0", "U1", "U2"]));

  const width = 560;
  const height = 340;
  const leftX = 120;
  const rightX = width - 120;
  const padY = 48;

  const uNodes = useMemo(() => {
    const usable = height - padY * 2;
    return Array.from({ length: m }, (_, i) => ({
      id: `U${i}`,
      label: `u${i + 1}`,
      x: leftX,
      y: m === 1 ? height / 2 : padY + (usable * i) / (m - 1),
    }));
  }, [m]);

  const vNodes = useMemo(() => {
    const usable = height - padY * 2;
    return Array.from({ length: n }, (_, j) => ({
      id: `V${j}`,
      label: `v${j + 1}`,
      x: rightX,
      y: n === 1 ? height / 2 : padY + (usable * j) / (n - 1),
    }));
  }, [n]);

  const stats = useMemo(() => {
    const totalEdges = m * n;
    let covered = 0;
    let selectedU = 0;
    let selectedV = 0;

    for (const u of uNodes) {
      if (selected.has(u.id)) selectedU++;
    }
    for (const v of vNodes) {
      if (selected.has(v.id)) selectedV++;
    }

    for (const u of uNodes) {
      for (const v of vNodes) {
        if (selected.has(u.id) || selected.has(v.id)) {
          covered++;
        }
      }
    }

    const isCompleteCover = covered === totalEdges;
    const minCover = Math.min(m, n);
    const totalSelected = selectedU + selectedV;
    const isMinimal = isCompleteCover && totalSelected === minCover;

    return {
      totalEdges,
      covered,
      uncovered: totalEdges - covered,
      totalSelected,
      selectedU,
      selectedV,
      minCover,
      isCompleteCover,
      isMinimal,
    };
  }, [m, n, selected, uNodes, vNodes]);

  const toggleNode = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const applyPreset = (preset: Preset) => {
    setM(preset.m);
    setN(preset.n);
    setSelected(new Set(preset.selected));
  };

  const adjustSize = (side: "m" | "n", nextValue: number) => {
    const clamped = Math.min(6, Math.max(2, nextValue));
    if (side === "m") {
      setM(clamped);
      setSelected((prev) => {
        const next = new Set<string>();
        prev.forEach((id) => {
          if (id.startsWith("V") || parseInt(id.slice(1), 10) < clamped) {
            next.add(id);
          }
        });
        return next;
      });
    } else {
      setN(clamped);
      setSelected((prev) => {
        const next = new Set<string>();
        prev.forEach((id) => {
          if (id.startsWith("U") || parseInt(id.slice(1), 10) < clamped) {
            next.add(id);
          }
        });
        return next;
      });
    }
  };

  return (
    <div
      id="demonstratii"
      className="border border-[#ddd6ca] bg-[#fbf9f5]"
    >
      <div className="flex flex-col gap-4 border-b border-[#ddd6ca] px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs tracking-widest uppercase text-[#6c665e]">
            Ilustrație interactivă · Graf bipartit complet
          </p>
          <h3 className="mt-1 font-serif text-2xl font-medium text-[#1c1917]">
            Structura acoperirii în K<sub className="font-mono text-base">{m},{n}</sub>
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                m === preset.m && n === preset.n
                  ? "bg-[#1e3a8a] text-[#fbf9f5]"
                  : "bg-[#f2ede4] text-[#524d47] hover:bg-[#e7e0d4] hover:text-[#1c1917]"
              }`}
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSelected(new Set())}
            aria-label="Resetează selecția vârfurilor"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#ddd6ca] px-3 py-1.5 text-xs font-medium text-[#524d47] hover:bg-[#f2ede4] hover:text-[#1c1917] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Resetează
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col justify-between p-6 lg:border-r lg:border-[#ddd6ca]">
          <div className="w-full overflow-hidden">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="mx-auto block w-full max-w-[580px] select-none"
              role="img"
              aria-label={`Diagrama interactivă a grafului bipartit complet K ${m} pe ${n}`}
            >
              <text
                x={leftX}
                y={22}
                textAnchor="middle"
                className="fill-[#6c665e] text-[11px] font-medium"
                style={{ letterSpacing: "0.08em" }}
              >
                PARTIȚIA U ({m})
              </text>
              <text
                x={rightX}
                y={22}
                textAnchor="middle"
                className="fill-[#6c665e] text-[11px] font-medium"
                style={{ letterSpacing: "0.08em" }}
              >
                PARTIȚIA V ({n})
              </text>

              {/* Edges */}
              {uNodes.map((u) =>
                vNodes.map((v) => {
                  const isCovered = selected.has(u.id) || selected.has(v.id);
                  const doubleCovered = selected.has(u.id) && selected.has(v.id);
                  return (
                    <line
                      key={`${u.id}-${v.id}`}
                      x1={u.x}
                      y1={u.y}
                      x2={v.x}
                      y2={v.y}
                      stroke={doubleCovered ? "#8c6239" : isCovered ? "#1e3a8a" : "#c8c0b4"}
                      strokeWidth={isCovered ? 1.5 : 1}
                      strokeOpacity={doubleCovered ? 0.5 : isCovered ? 0.72 : 0.65}
                      strokeDasharray={isCovered ? undefined : "3 4"}
                    />
                  );
                })
              )}

              {/* Partition U vertices */}
              {uNodes.map((u) => {
                const active = selected.has(u.id);
                return (
                  <g
                    key={u.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Selectează sau deselectează vârful ${u.label}`}
                    aria-pressed={active}
                    onClick={() => toggleNode(u.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleNode(u.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      cx={u.x}
                      cy={u.y}
                      r={18}
                      fill={active ? "#1e3a8a" : "#fbf9f5"}
                      stroke={active ? "#1e3a8a" : "#1c1917"}
                      strokeWidth={active ? 2 : 1.5}
                    />
                    <text
                      x={u.x}
                      y={u.y + 4}
                      textAnchor="middle"
                      className="font-mono text-[11px] font-medium"
                      fill={active ? "#fbf9f5" : "#1c1917"}
                    >
                      {u.label}
                    </text>
                  </g>
                );
              })}

              {/* Partition V vertices */}
              {vNodes.map((v) => {
                const active = selected.has(v.id);
                return (
                  <g
                    key={v.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Selectează sau deselectează vârful ${v.label}`}
                    aria-pressed={active}
                    onClick={() => toggleNode(v.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleNode(v.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      cx={v.x}
                      cy={v.y}
                      r={18}
                      fill={active ? "#8c6239" : "#fbf9f5"}
                      stroke={active ? "#8c6239" : "#1c1917"}
                      strokeWidth={active ? 2 : 1.5}
                    />
                    <text
                      x={v.x}
                      y={v.y + 4}
                      textAnchor="middle"
                      className="font-mono text-[11px] font-medium"
                      fill={active ? "#fbf9f5" : "#1c1917"}
                    >
                      {v.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#ebe5da] pt-4 text-xs text-[#6c665e]">
            <span>Apasă pe orice vârf pentru a-l include sau exclude din acoperire.</span>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-0.5 w-4 bg-[#1e3a8a]" aria-hidden="true" />
                Acoperită o dată
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-0.5 w-4 bg-[#8c6239]" aria-hidden="true" />
                Acoperită dublu
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-0.5 w-4 border-t border-dashed border-[#a69d90]" aria-hidden="true" />
                Neacoperită
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between bg-[#f2ede4]/60 p-6">
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs text-[#524d47]">
                  <label htmlFor="bipartite-m">Mărimea partiției U (m)</label>
                  <span className="font-mono tabular-nums font-medium text-[#1c1917]">{m}</span>
                </div>
                <input
                  id="bipartite-m"
                  type="range"
                  min={2}
                  max={6}
                  value={m}
                  onChange={(e) => adjustSize("m", Number(e.target.value))}
                  className="mt-2 w-full accent-[#1e3a8a] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs text-[#524d47]">
                  <label htmlFor="bipartite-n">Mărimea partiției V (n)</label>
                  <span className="font-mono tabular-nums font-medium text-[#1c1917]">{n}</span>
                </div>
                <input
                  id="bipartite-n"
                  type="range"
                  min={2}
                  max={6}
                  value={n}
                  onChange={(e) => adjustSize("n", Number(e.target.value))}
                  className="mt-2 w-full accent-[#8c6239] cursor-pointer"
                />
              </div>
            </div>

            <dl className="divide-y divide-[#ddd6ca] border-t border-b border-[#ddd6ca] text-sm">
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-[#524d47]">Muchii acoperite</dt>
                <dd className="font-mono tabular-nums font-medium text-[#1c1917]">
                  {stats.covered} / {stats.totalEdges}
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-[#524d47]">Vârfuri selectate</dt>
                <dd className="font-mono tabular-nums font-medium text-[#1c1917]">
                  {stats.totalSelected} (U: {stats.selectedU}, V: {stats.selectedV})
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-[#524d47]">Acoperire minimă τ</dt>
                <dd className="font-mono tabular-nums font-medium text-[#1c1917]">
                  {stats.minCover}
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-[#524d47]">Stare acoperire</dt>
                <dd
                  className={`font-medium ${
                    stats.isMinimal
                      ? "text-[#1e3a8a]"
                      : stats.isCompleteCover
                      ? "text-[#1c1917]"
                      : "text-[#8c6239]"
                  }`}
                >
                  {stats.isMinimal
                    ? "Minimă completă"
                    : stats.isCompleteCover
                    ? "Completă"
                    : `${stats.uncovered} neacoperite`}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 space-y-3">
            <p className="text-xs leading-relaxed text-[#1c1917]">
              {PRESETS.find((p) => p.m === m && p.n === n && p.selected.length === selected.size && p.selected.every(id => selected.has(id)))?.note ??
                (stats.isMinimal
                  ? `Configurația selectată atinge exact acoperirea minimă τ(K${m},${n}) = ${stats.minCover}.`
                  : stats.isCompleteCover
                  ? `Toate cele ${stats.totalEdges} muchii sunt acoperite, dar există o acoperire mai mică de ${stats.minCover} vârfuri.`
                  : `Mai rămân ${stats.uncovered} muchii neacoperite între vârfurile neselectate din U și V.`)}
            </p>
            <p className="text-xs leading-relaxed text-[#6c665e]">
              Notă: această diagramă oferă o intuiție didactică pentru dualitatea de acoperire pe
              grafuri bipartite complete. Diagrama nu este o demonstrație formală și nu înlocuiește certificatele Lean.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
