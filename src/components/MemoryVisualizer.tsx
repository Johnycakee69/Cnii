import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Cpu,
  Layers,
  RotateCcw,
  StepBack,
  StepForward,
} from 'lucide-react';
import type { VisualizerType } from '../types/curriculum';

interface MemoryVisualizerProps {
  type: VisualizerType;
}

export const MemoryVisualizer: React.FC<MemoryVisualizerProps> = ({ type }) => {
  return (
    <section className="rounded-3xl border border-rose-200/90 bg-gradient-to-br from-rose-50/75 via-white to-blush-50 p-5 shadow-sm dark:border-plum-800 dark:from-[#24192a] dark:via-[#1d1624] dark:to-[#221725] sm:p-6">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-fuchsia-600 text-white shadow-sm">
          {type === 'recursion' ? (
            <Layers className="h-4.5 w-4.5" />
          ) : (
            <Cpu className="h-4.5 w-4.5" />
          )}
        </span>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            Interactive Visual Aid
          </span>
          <h3 className="text-base font-bold text-rose-950 dark:text-rose-50">
            {VISUALIZER_TITLES[type]}
          </h3>
        </div>
      </div>

      {type === 'arrays' && <ArraysVisualizer />}
      {type === 'strings' && <StringsVisualizer />}
      {type === 'memory-address' && <MemoryAddressVisualizer />}
      {type === 'pointers' && <PointersVisualizer />}
      {type === 'pass-by-reference' && <PassByReferenceVisualizer />}
      {type === 'recursion' && <RecursionVisualizer />}
    </section>
  );
};

const VISUALIZER_TITLES: Record<VisualizerType, string> = {
  arrays: 'How Contiguous Array Memory Works (Zero-Based Indexing)',
  strings: 'C Strings in RAM: Characters + Hidden Null Terminator (\\0)',
  'memory-address': 'Inside RAM: Variables, Sizes, and Hex Addresses (&)',
  pointers: 'Interactive Pointer Box-and-Arrow Model (& vs *)',
  'pass-by-reference': 'Pass by Value vs Pass by Reference (Stack Frames)',
  recursion: 'Recursion Call Stack Visualizer: factorial(n)',
};

/* 1. C ARRAYS VISUALIZER */
const ArraysVisualizer: React.FC = () => {
  const [values, setValues] = useState<number[]>([88, 95, 72, 100, 84]);
  const [selected, setSelected] = useState<number>(1);
  const [showOob, setShowOob] = useState(false);

  const baseAddr = 0x1000;
  const updateValue = (idx: number, delta: number) => {
    setValues((prev) => prev.map((v, i) => (i === idx ? v + delta : v)));
  };

  return (
    <div className="space-y-4">
      <p className="text-xs leading-relaxed text-rose-900/80 dark:text-rose-200/80">
        Click any element of <code className="font-mono font-semibold text-rose-700 dark:text-rose-300">int scores[5]</code> to inspect its index and memory address. Notice each <code className="font-mono">int</code> takes <strong>4 bytes</strong> side-by-side.
      </p>

      <div className="flex flex-wrap items-end gap-2">
        {values.map((val, i) => {
          const isSel = !showOob && selected === i;
          const addr = `0x${(baseAddr + i * 4).toString(16)}`;
          return (
            <button
              key={i}
              type="button"
              onClick={() => {
                setShowOob(false);
                setSelected(i);
              }}
              className={`group flex min-w-[84px] flex-1 flex-col items-center rounded-2xl border p-3 transition cursor-pointer ${
                isSel
                  ? 'border-rose-500 bg-rose-50 ring-2 ring-rose-300/60 dark:border-rose-400 dark:bg-rose-950/40 dark:ring-rose-500/30'
                  : 'border-rose-200 bg-white hover:border-rose-300 dark:border-plum-800 dark:bg-plum-900'
              }`}
            >
              <span className="font-mono text-[11px] font-semibold text-rose-600 dark:text-rose-300">
                scores[{i}]
              </span>
              <span className="my-1.5 font-mono text-xl font-extrabold text-rose-950 dark:text-rose-50">
                {val}
              </span>
              <span className="rounded-md bg-rose-100/80 px-1.5 py-0.5 font-mono text-[10px] text-rose-800 dark:bg-plum-800 dark:text-rose-200">
                {addr}
              </span>
            </button>
          );
        })}

        {/* Out of bounds slot */}
        <button
          type="button"
          onClick={() => setShowOob(true)}
          className={`flex min-w-[84px] flex-1 flex-col items-center rounded-2xl border border-dashed p-3 transition cursor-pointer ${
            showOob
              ? 'border-red-500 bg-red-50 ring-2 ring-red-300/60 dark:border-red-400 dark:bg-red-950/40'
              : 'border-red-300/70 bg-red-50/40 hover:bg-red-50 dark:border-red-900/60 dark:bg-red-950/15'
          }`}
        >
          <span className="font-mono text-[11px] font-semibold text-red-600 dark:text-red-400">
            scores[5] !
          </span>
          <span className="my-1.5 font-mono text-xl font-extrabold text-red-500">
            ???
          </span>
          <span className="rounded-md bg-red-100 px-1.5 py-0.5 font-mono text-[10px] text-red-700 dark:bg-red-950 dark:text-red-300">
            0x1014
          </span>
        </button>
      </div>

      {showOob ? (
        <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-900 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <div>
            <strong>Out of Bounds!</strong> For an array of length 5, valid indices are{' '}
            <code className="font-mono font-bold">0</code> through{' '}
            <code className="font-mono font-bold">4</code>. Accessing{' '}
            <code className="font-mono font-bold">scores[5]</code> reads/corrupts neighbor memory (undefined behavior!).
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200/80 bg-white px-4 py-3 text-xs dark:border-plum-800 dark:bg-plum-900">
          <div className="space-y-0.5">
            <div className="font-mono font-semibold text-rose-950 dark:text-rose-100">
              scores[{selected}] == {values[selected]} &nbsp;|&nbsp; &amp;scores[{selected}] == 0x
              {(baseAddr + selected * 4).toString(16)}
            </div>
            <div className="text-rose-800/75 dark:text-rose-200/75">
              Address math: <code className="font-mono">0x1000 + ({selected} × 4 bytes)</code>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => updateValue(selected, -1)}
              className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 font-mono font-bold text-rose-800 hover:bg-rose-100 dark:border-plum-700 dark:bg-plum-800 dark:text-rose-100 cursor-pointer"
            >
              scores[{selected}]--
            </button>
            <button
              type="button"
              onClick={() => updateValue(selected, 1)}
              className="rounded-lg bg-rose-600 px-2.5 py-1 font-mono font-bold text-white hover:bg-rose-700 cursor-pointer"
            >
              scores[{selected}]++
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* 2. C STRINGS VISUALIZER */
const StringsVisualizer: React.FC = () => {
  const [text, setText] = useState('Nita');
  const maxLen = 8;
  const capacity = 9; // 8 chars + '\0'

  const cells = Array.from({ length: capacity }, (_, i) => {
    if (i < text.length) return { kind: 'char' as const, label: `'${text[i]}'`, ascii: text.charCodeAt(i) };
    if (i === text.length) return { kind: 'null' as const, label: "'\\0'", ascii: 0 };
    return { kind: 'unused' as const, label: '·', ascii: null };
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-xs font-semibold text-rose-900 dark:text-rose-100">
          <span>Type a string (max {maxLen} chars):</span>
          <input
            type="text"
            value={text}
            maxLength={maxLen}
            onChange={(e) => setText(e.target.value)}
            className="w-36 rounded-xl border border-rose-300 bg-white px-3 py-1.5 font-mono text-sm font-semibold text-rose-950 focus:border-rose-500 focus:outline-none dark:border-plum-700 dark:bg-plum-900 dark:text-rose-50"
          />
        </label>
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          <span className="rounded-xl bg-violet-100 px-2.5 py-1 font-semibold text-violet-800 dark:bg-violet-950/60 dark:text-violet-200">
            strlen(name) = {text.length}
          </span>
          <span className="rounded-xl bg-rose-100 px-2.5 py-1 font-semibold text-rose-800 dark:bg-rose-950/60 dark:text-rose-200">
            sizeof(name) = {capacity} bytes
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-9">
        {cells.map((cell, i) => (
          <div
            key={i}
            className={`flex flex-col items-center rounded-2xl border p-2.5 transition ${
              cell.kind === 'null'
                ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-300/60 dark:border-emerald-400 dark:bg-emerald-950/40'
                : cell.kind === 'char'
                  ? 'border-rose-200 bg-white dark:border-plum-800 dark:bg-plum-900'
                  : 'border-dashed border-rose-200/70 bg-rose-50/40 opacity-60 dark:border-plum-800 dark:bg-plum-950/40'
            }`}
          >
            <span className="font-mono text-[10px] text-rose-700/70 dark:text-rose-300/70">
              [{i}]
            </span>
            <span
              className={`my-1 font-mono text-sm font-extrabold ${
                cell.kind === 'null'
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-rose-950 dark:text-rose-50'
              }`}
            >
              {cell.label}
            </span>
            <span className="font-mono text-[10px] text-rose-700/60 dark:text-rose-300/60">
              {cell.ascii !== null ? `ASCII ${cell.ascii}` : 'unused'}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs text-rose-900/80 dark:text-rose-200/80">
        Every C string ends with a hidden <code className="font-mono font-bold text-emerald-700 dark:text-emerald-300">\0</code> (ASCII 0). That’s why storing {text.length || 1} characters needs at least <strong>{(text.length || 1) + 1} bytes</strong> in your <code className="font-mono">char</code> array!
      </p>
    </div>
  );
};

/* 3. C MEMORY ADDRESS VISUALIZER */
const MemoryAddressVisualizer: React.FC = () => {
  const vars = [
    { name: 'age', type: 'int', value: '21', bytes: 4, addr: '0x7ffd1000', fmt: '%d' },
    { name: 'gpa', type: 'double', value: '3.92', bytes: 8, addr: '0x7ffd1004', fmt: '%lf' },
    { name: 'grade', type: 'char', value: "'A'", bytes: 1, addr: '0x7ffd100c', fmt: '%c' },
  ];
  const [selected, setSelected] = useState(0);
  const current = vars[selected];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {vars.map((v, i) => (
          <button
            key={v.name}
            type="button"
            onClick={() => setSelected(i)}
            className={`rounded-2xl border p-3.5 text-left transition cursor-pointer ${
              selected === i
                ? 'border-rose-500 bg-rose-50 ring-2 ring-rose-300/60 dark:border-rose-400 dark:bg-rose-950/40'
                : 'border-rose-200 bg-white hover:border-rose-300 dark:border-plum-800 dark:bg-plum-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-rose-700 dark:text-rose-300">
                {v.type} {v.name}
              </span>
              <span className="rounded-md bg-violet-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-violet-800 dark:bg-violet-950/60 dark:text-violet-200">
                {v.bytes}B
              </span>
            </div>
            <div className="my-2 font-mono text-2xl font-extrabold text-rose-950 dark:text-rose-50">
              {v.value}
            </div>
            <div className="font-mono text-[11px] text-rose-800/75 dark:text-rose-200/75">
              Address: <strong>{v.addr}</strong>
            </div>
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-rose-200 bg-[#231928] p-3.5 font-mono text-xs text-rose-50 dark:border-plum-800">
        <div>
          <span className="text-rose-300">{current.name}</span> → value is{' '}
          <span className="text-emerald-300">{current.value}</span>
        </div>
        <div className="mt-1">
          <span className="text-violet-300">&amp;{current.name}</span> → memory address is{' '}
          <span className="text-amber-300">{current.addr}</span> (printed with <code className="text-rose-200">%p</code>)
        </div>
        <div className="mt-1">
          <span className="text-sky-300">sizeof({current.name})</span> → occupies{' '}
          <span className="text-emerald-300">{current.bytes} byte{current.bytes > 1 ? 's' : ''}</span> in RAM
        </div>
      </div>
    </div>
  );
};

/* 4. C POINTERS VISUALIZER */
const PointersVisualizer: React.FC = () => {
  const [x, setX] = useState(42);
  const [y, setY] = useState(99);
  const [target, setTarget] = useState<'x' | 'y'>('x');

  const pointedAddr = target === 'x' ? '0x7ffd20' : '0x7ffd24';
  const pointedVal = target === 'x' ? x : y;

  const setViaPointer = (delta: number) => {
    if (target === 'x') setX((v) => v + delta);
    else setY((v) => v + delta);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
        {/* Pointer Box */}
        <div className="rounded-2xl border-2 border-violet-400 bg-violet-50/70 p-4 dark:border-violet-500/70 dark:bg-violet-950/30">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="font-bold text-violet-800 dark:text-violet-200">int *ptr</span>
            <span className="text-[11px] text-violet-700/70 dark:text-violet-300/70">addr: 0x7ffd30</span>
          </div>
          <div className="my-2 rounded-xl bg-white px-3 py-2 text-center font-mono text-lg font-extrabold text-violet-900 shadow-xs dark:bg-plum-900 dark:text-violet-200">
            {pointedAddr}
          </div>
          <div className="flex items-center justify-between font-mono text-[11px] text-violet-800 dark:text-violet-200">
            <span>ptr == &amp;{target}</span>
            <span>*ptr == {pointedVal}</span>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex flex-col items-center justify-center text-rose-600 dark:text-rose-400">
          <span className="font-mono text-[11px] font-bold">points to</span>
          <ArrowRight className="h-6 w-6 rotate-90 md:rotate-0" />
        </div>

        {/* Target Variable Boxes */}
        <div className="grid grid-cols-2 gap-2.5">
          <div
            className={`rounded-2xl border-2 p-3.5 transition ${
              target === 'x'
                ? 'border-emerald-500 bg-emerald-50/80 shadow-sm dark:border-emerald-400 dark:bg-emerald-950/30'
                : 'border-rose-200 bg-white opacity-75 dark:border-plum-800 dark:bg-plum-900'
            }`}
          >
            <div className="font-mono text-xs font-bold text-rose-900 dark:text-rose-100">int x</div>
            <div className="my-1.5 font-mono text-2xl font-extrabold text-rose-950 dark:text-rose-50">{x}</div>
            <div className="font-mono text-[10px] text-rose-700/80 dark:text-rose-300/80">0x7ffd20</div>
          </div>

          <div
            className={`rounded-2xl border-2 p-3.5 transition ${
              target === 'y'
                ? 'border-emerald-500 bg-emerald-50/80 shadow-sm dark:border-emerald-400 dark:bg-emerald-950/30'
                : 'border-rose-200 bg-white opacity-75 dark:border-plum-800 dark:bg-plum-900'
            }`}
          >
            <div className="font-mono text-xs font-bold text-rose-900 dark:text-rose-100">int y</div>
            <div className="my-1.5 font-mono text-2xl font-extrabold text-rose-950 dark:text-rose-50">{y}</div>
            <div className="font-mono text-[10px] text-rose-700/80 dark:text-rose-300/80">0x7ffd24</div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setViaPointer(10)}
          className="rounded-xl bg-rose-600 px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-rose-700 cursor-pointer"
        >
          *ptr += 10
        </button>
        <button
          type="button"
          onClick={() => setViaPointer(-5)}
          className="rounded-xl border border-rose-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-rose-900 transition hover:bg-rose-50 dark:border-plum-700 dark:bg-plum-900 dark:text-rose-100 cursor-pointer"
        >
          *ptr -= 5
        </button>
        <button
          type="button"
          onClick={() => setTarget((t) => (t === 'x' ? 'y' : 'x'))}
          className="rounded-xl border border-violet-300 bg-violet-50 px-3 py-1.5 font-mono text-xs font-semibold text-violet-900 transition hover:bg-violet-100 dark:border-violet-700 dark:bg-violet-950/50 dark:text-violet-200 cursor-pointer"
        >
          ptr = &amp;{target === 'x' ? 'y' : 'x'}; (Re-aim pointer)
        </button>
        <button
          type="button"
          onClick={() => {
            setX(42);
            setY(99);
            setTarget('x');
          }}
          className="ml-auto inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:text-rose-300 dark:hover:bg-plum-800 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};

/* 5. PASS BY REFERENCE VISUALIZER */
const PassByReferenceVisualizer: React.FC = () => {
  const [step, setStep] = useState(0);
  const steps = [
    {
      label: '1. Before Calling Function',
      desc: 'In main(), score is 50 at address 0x7ff0.',
      mainValByVal: 50,
      fnValByVal: null as number | null,
      mainValByRef: 50,
      fnPtr: null as string | null,
    },
    {
      label: '2. Inside Function: addTen(...)',
      desc: 'Pass-by-value gets a COPY (60). Pass-by-reference receives &score and updates *p directly to 60!',
      mainValByVal: 50,
      fnValByVal: 60,
      mainValByRef: 60,
      fnPtr: '0x7ff0 → main.score',
    },
    {
      label: '3. After Function Returns',
      desc: 'The value copy is destroyed—main() still has 50. With a pointer, main() keeps the updated 60!',
      mainValByVal: 50,
      fnValByVal: null,
      mainValByRef: 60,
      fnPtr: null,
    },
  ];
  const s = steps[step];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-xl bg-rose-100 px-3 py-1 text-xs font-bold text-rose-900 dark:bg-rose-950/60 dark:text-rose-200">
          {s.label}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((p) => Math.max(0, p - 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-white px-2.5 py-1 text-xs font-semibold text-rose-900 disabled:opacity-40 dark:border-plum-700 dark:bg-plum-900 dark:text-rose-100 cursor-pointer"
          >
            <StepBack className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>
          <button
            type="button"
            disabled={step === steps.length - 1}
            onClick={() => setStep((p) => Math.min(steps.length - 1, p + 1))}
            className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-1 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
          >
            <span>Next Step</span>
            <StepForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <p className="text-xs text-rose-900/85 dark:text-rose-200/85">{s.desc}</p>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {/* Pass by Value */}
        <div className="rounded-2xl border border-rose-200 bg-white p-4 dark:border-plum-800 dark:bg-plum-900">
          <div className="mb-2 font-mono text-xs font-bold text-rose-700 dark:text-rose-300">
            Pass by Value: void addTen(int n)
          </div>
          <div className="space-y-2 font-mono text-xs">
            <div className="rounded-xl border border-rose-100 bg-blush-50 p-2.5 dark:border-plum-800 dark:bg-plum-950">
              main() → score = <strong>{s.mainValByVal}</strong> (0x7ff0)
            </div>
            <div
              className={`rounded-xl border p-2.5 transition ${
                s.fnValByVal !== null
                  ? 'border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30'
                  : 'border-dashed border-rose-200 opacity-50 dark:border-plum-800'
              }`}
            >
              {s.fnValByVal !== null
                ? `addTen() copy → n = ${s.fnValByVal} (0x7fc0 — separate!)`
                : 'addTen() frame not active'}
            </div>
          </div>
        </div>

        {/* Pass by Reference */}
        <div className="rounded-2xl border border-emerald-300/80 bg-emerald-50/40 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/15">
          <div className="mb-2 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
            Pass by Reference: void addTen(int *p)
          </div>
          <div className="space-y-2 font-mono text-xs">
            <div className="rounded-xl border border-emerald-200 bg-white p-2.5 dark:border-emerald-900/60 dark:bg-plum-900">
              main() → score ={' '}
              <strong className="text-emerald-700 dark:text-emerald-300">
                {s.mainValByRef}
              </strong>{' '}
              (0x7ff0)
            </div>
            <div
              className={`rounded-xl border p-2.5 transition ${
                s.fnPtr
                  ? 'border-emerald-400 bg-emerald-100/70 dark:border-emerald-700 dark:bg-emerald-950/40'
                  : 'border-dashed border-emerald-200 opacity-50 dark:border-emerald-900/50'
              }`}
            >
              {s.fnPtr
                ? `addTen() → p holds ${s.fnPtr} (*p += 10!)`
                : 'addTen() frame not active'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 6. RECURSION CALL STACK VISUALIZER */
interface StackStep {
  phase: 'push' | 'base' | 'unwind';
  caption: string;
  frames: { call: string; status: string; active?: boolean }[];
}

function buildFactorialSteps(n: number): StackStep[] {
  const steps: StackStep[] = [];
  for (let cur = n; cur >= 1; cur--) {
    const frames = [];
    for (let k = n; k >= cur; k--) {
      frames.push({
        call: `fact(${k})`,
        status:
          k === 1
            ? 'Base case! Returns 1'
            : k === cur
              ? `Needs ${k} * fact(${k - 1})`
              : `Waiting for fact(${k - 1})`,
        active: k === cur,
      });
    }
    steps.push({
      phase: cur === 1 ? 'base' : 'push',
      caption:
        cur === 1
          ? 'Base case reached: fact(1) stops recursing and returns 1.'
          : `Push frame fact(${cur}): pauses to call fact(${cur - 1}).`,
      frames,
    });
  }

  let acc = 1;
  for (let cur = 2; cur <= n; cur++) {
    acc *= cur;
    const frames = [];
    for (let k = n; k >= cur; k--) {
      frames.push({
        call: `fact(${k})`,
        status:
          k === cur
            ? `Computed ${cur} * ${acc / cur} = ${acc} → returns ${acc}`
            : `Waiting for fact(${k - 1})`,
        active: k === cur,
      });
    }
    steps.push({
      phase: 'unwind',
      caption: `Unwind: fact(${cur - 1}) returned ${acc / cur}, so fact(${cur}) returns ${acc}.`,
      frames,
    });
  }
  return steps;
}

const RecursionVisualizer: React.FC = () => {
  const [n, setN] = useState(4);
  const [stepIdx, setStepIdx] = useState(0);
  const steps = buildFactorialSteps(n);
  const current = steps[Math.min(stepIdx, steps.length - 1)];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-rose-900 dark:text-rose-100">
            Compute fact(n) with n =
          </span>
          {[2, 3, 4, 5].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setN(val);
                setStepIdx(0);
              }}
              className={`h-7 w-7 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
                n === val
                  ? 'bg-rose-600 text-white'
                  : 'border border-rose-200 bg-white text-rose-900 hover:bg-rose-50 dark:border-plum-700 dark:bg-plum-900 dark:text-rose-100'
              }`}
            >
              {val}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            className="rounded-xl border border-rose-200 bg-white p-1.5 text-rose-800 hover:bg-rose-50 dark:border-plum-700 dark:bg-plum-900 dark:text-rose-200 cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-white px-2.5 py-1 text-xs font-semibold text-rose-900 disabled:opacity-40 dark:border-plum-700 dark:bg-plum-900 dark:text-rose-100 cursor-pointer"
          >
            <StepBack className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            disabled={stepIdx >= steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-1 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
          >
            <span>Step ({stepIdx + 1}/{steps.length})</span>
            <StepForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div
        className={`rounded-2xl border px-3.5 py-2.5 text-xs font-medium ${
          current.phase === 'base'
            ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200'
            : current.phase === 'unwind'
              ? 'border-violet-300 bg-violet-50 text-violet-900 dark:border-violet-800 dark:bg-violet-950/30 dark:text-violet-200'
              : 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-plum-800 dark:bg-plum-900 dark:text-rose-100'
        }`}
      >
        {current.caption}
      </div>

      {/* Stack frames rendered top-of-stack first */}
      <div className="space-y-2">
        {[...current.frames].reverse().map((frame, idx) => (
          <div
            key={frame.call}
            className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 font-mono text-xs transition ${
              frame.active
                ? 'border-rose-500 bg-white shadow-sm ring-2 ring-rose-300/60 dark:border-rose-400 dark:bg-plum-900 dark:ring-rose-500/30'
                : 'border-rose-200/80 bg-white/70 opacity-75 dark:border-plum-800 dark:bg-plum-900/60'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-800 dark:bg-plum-800 dark:text-rose-200">
                {idx === 0 ? 'TOP' : `Frame ${current.frames.length - idx}`}
              </span>
              <span className="font-bold text-rose-950 dark:text-rose-50">
                {frame.call}
              </span>
            </div>
            <span className="text-rose-800/85 dark:text-rose-200/85">
              {frame.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
