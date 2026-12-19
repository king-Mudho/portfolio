import type { Project } from '../data/content';
import { domainIcon } from '../data/icons';

/** Small illustrated UI previews, so each featured project has a picture of what it does. */
export default function ProjectVisual({ p }: { p: Project }) {
  const inner = (() => {
    switch (p.slug) {
      case 'legume-doctor':
        return <Scan />;
      case 'respondent-portal':
        return <Table />;
      case 'abi':
        return <Gauge />;
      case 'billing':
        return <Invoice />;
      case 'fishlink':
        return <ColdChain />;
      case 'transcripts':
        return <Tracker />;
      default: {
        const Icon = domainIcon[p.domain];
        return (
          <div className="grid h-14 w-14 place-items-center rounded-2xl border border-line bg-surface text-accent shadow-sm">
            <Icon size={24} />
          </div>
        );
      }
    }
  })();
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden bg-ink/[.03] p-6" aria-hidden>
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative w-full max-w-[20rem] transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]">{inner}</div>
    </div>
  );
}

const panel = 'rounded-xl border border-line bg-surface shadow-[0_12px_30px_-18px_rgb(0_0_0/.5)]';

function Scan() {
  const rows = [
    ['Bean Rust', 97],
    ['Angular Leaf Spot', 2],
    ['Healthy', 1],
  ] as const;
  return (
    <div className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
      <div className={`${panel} relative grid aspect-square place-items-center`}>
        <svg viewBox="0 0 64 64" className="h-14 w-14 text-accent">
          <path d="M32 6C14 18 12 40 32 58 52 40 50 18 32 6Z" fill="currentColor" opacity=".25" />
          <path d="M32 10v46M32 24l-9-6M32 32l11-7M32 42l-10-6" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <circle cx="24" cy="30" r="2.4" fill="#b45309" />
          <circle cx="40" cy="38" r="2" fill="#b45309" />
          <circle cx="37" cy="22" r="1.6" fill="#b45309" />
        </svg>
        <span className="absolute inset-2 rounded-md border border-dashed border-accent" />
      </div>
      <div className={`${panel} p-3`}>
        <p className="font-mono text-[9px] uppercase tracking-widest text-muted">Diagnosis</p>
        {rows.map(([label, v]) => (
          <div key={label} className="mt-2">
            <div className="flex justify-between text-[10px]">
              <span>{label}</span>
              <span className="font-mono text-muted">{v}%</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-line">
              <div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(v, 3)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Table() {
  const rows = [
    ['ORG-0142', 'Submitted', 100],
    ['ORG-0217', 'Consented', 60],
    ['ORG-0388', 'Invited', 25],
    ['ORG-0051', 'Submitted', 100],
  ] as const;
  return (
    <div className={`${panel} overflow-hidden`}>
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted">Main-400 sample</span>
        <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[9px] text-accent">sync ok</span>
      </div>
      {rows.map(([id, st, pct]) => (
        <div key={id} className="grid grid-cols-[4.2rem_4.4rem_1fr] items-center gap-2 border-b border-line px-3 py-2 last:border-0">
          <span className="font-mono text-[10px]">{id}</span>
          <span className={`text-[10px] ${pct === 100 ? 'text-accent' : 'text-muted'}`}>● {st}</span>
          <span className="h-1.5 rounded-full bg-line">
            <span className="block h-full rounded-full bg-accent/80" style={{ width: `${pct}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}

function Gauge() {
  const score = 72;
  const r = 40;
  const len = Math.PI * r;
  return (
    <div className={`${panel} p-4`}>
      <div className="flex items-end gap-4">
        <svg viewBox="0 0 100 56" className="w-28 shrink-0">
          <path d="M10 50a40 40 0 0 1 80 0" stroke="rgb(var(--line))" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M10 50a40 40 0 0 1 80 0" stroke="rgb(var(--accent))" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray={`${(len * score) / 100} ${len}`} />
          <text x="50" y="48" textAnchor="middle" fontSize="18" fill="rgb(var(--ink))" fontWeight="500">
            {score}
          </text>
        </svg>
        <div className="flex-1 space-y-1.5 pb-1">
          {[80, 64, 90, 55, 70, 62].map((v, i) => (
            <div key={i} className="h-1.5 rounded-full bg-line">
              <div className="h-full rounded-full bg-accent/80" style={{ width: `${v}%` }} />
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 font-mono text-[9px] uppercase tracking-widest text-muted">Financing readiness · 6 dimensions</p>
    </div>
  );
}

function Invoice() {
  // Fixed QR-like pattern.
  const cells = '1110101101001011101110001010101100101001111101011'.split('').map(Number);
  return (
    <div className={`${panel} relative p-4`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium">Invoice INV-2026-0412</p>
          <p className="font-mono text-[9px] text-muted">USD · due in 14 days</p>
        </div>
        <span className="rotate-[-8deg] rounded-md border border-accent px-1.5 py-0.5 font-mono text-[9px] uppercase text-accent">Verified ✓</span>
      </div>
      <div className="mt-3 space-y-1.5">
        {[72, 58, 64].map((w, i) => (
          <div key={i} className="flex items-center justify-between gap-3">
            <span className="h-1.5 rounded-full bg-line" style={{ width: `${w}%` }} />
            <span className="h-1.5 w-8 rounded-full bg-line" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-end justify-between border-t border-line pt-3">
        <div className="grid grid-cols-7 gap-px rounded bg-surface p-1 ring-1 ring-line">
          {cells.map((c, i) => (
            <span key={i} className={`h-1.5 w-1.5 ${c ? 'bg-ink' : 'bg-transparent'}`} />
          ))}
        </div>
        <p className="text-right">
          <span className="block font-mono text-[9px] text-muted">Total</span>
          <span className="text-lg font-medium">$1,240.00</span>
        </p>
      </div>
    </div>
  );
}

function ColdChain() {
  const pts = [3.1, 3.4, 3.0, 3.8, 4.6, 5.4, 4.2, 3.5, 3.2, 3.3];
  const x = (i: number) => 8 + (i * 184) / (pts.length - 1);
  const y = (v: number) => 70 - (v - 2) * 14;
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ');
  return (
    <div className={`${panel} p-4`}>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted">Cold chain · truck 07</span>
        <span className="text-xs font-medium">3.3°C</span>
      </div>
      <svg viewBox="0 0 200 80" className="mt-2 w-full">
        <line x1="0" x2="200" y1={y(5)} y2={y(5)} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth="1" />
        <path d={`${d} L${x(pts.length - 1)},80 L8,80 Z`} fill="rgb(var(--accent) / .12)" />
        <path d={d} fill="none" stroke="rgb(var(--accent))" strokeWidth="2" strokeLinejoin="round" />
        <circle cx={x(5)} cy={y(5.4)} r="3.5" fill="#f59e0b" />
      </svg>
      <p className="mt-1 text-[10px] text-muted">
        <span className="text-amber-500">▲ Warning</span> at 5.4°C · resolved in 12 min
      </p>
    </div>
  );
}

function Tracker() {
  const steps = ['Request received', 'Collected from MSU', 'Out for delivery', 'Handed over'];
  const current = 2;
  return (
    <div className={`${panel} p-4`}>
      <p className="font-mono text-[9px] uppercase tracking-widest text-muted">Tracking · MSU-26-0193</p>
      <ol className="mt-3 space-y-2.5">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2.5 text-[11px]">
            <span
              className={`grid h-4 w-4 shrink-0 place-items-center rounded-full text-[8px] ${
                i < current ? 'bg-accent text-accent-ink' : i === current ? 'border-2 border-accent' : 'border border-line'
              }`}
            >
              {i < current ? '✓' : ''}
            </span>
            <span className={i <= current ? 'text-ink' : 'text-muted'}>{s}</span>
            {i === current && <span className="ml-auto h-1.5 w-1.5 animate-pulseDot rounded-full bg-accent" />}
          </li>
        ))}
      </ol>
    </div>
  );
}
