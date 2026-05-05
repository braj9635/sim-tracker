import React, { useState, useEffect } from "react";

interface SimCard {
  id: number;
  label: string;
  phoneNumber: string;
  operator: string;
  startDate: string;
  expiryDate: string;
  color: string;
}

// ── Operator logos ──────────────────────────────────────────
const OPERATOR_META: Record<string, { bg: string; logo: React.ReactNode }> = {
  Airtel: {
    bg: "#E40000",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#E40000" />
        <path d="M22 34 Q36 10 50 34" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <text x="58" y="31" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="17" fill="#fff">airtel</text>
      </svg>
    ),
  },
  Jio: {
    bg: "#1A3799",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#1A3799" />
        <circle cx="30" cy="24" r="14" fill="#fff" />
        <text x="22" y="29" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="14" fill="#1A3799">jio</text>
        <text x="52" y="30" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="20" fill="#fff">Jio</text>
      </svg>
    ),
  },
  BSNL: {
    bg: "#003087",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#003087" />
        <rect x="14" y="28" width="5" height="10" rx="1" fill="#FF6600" />
        <rect x="22" y="22" width="5" height="16" rx="1" fill="#FF6600" />
        <rect x="30" y="15" width="5" height="23" rx="1" fill="#FF6600" />
        <text x="44" y="31" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="17" fill="#fff">BSNL</text>
      </svg>
    ),
  },
  "Vi (Vodafone Idea)": {
    bg: "#5C2D91",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#EE1C25" />
        <rect x="60" y="0" width="60" height="48" rx="8" fill="#5C2D91" />
        <rect x="60" y="0" width="4" height="48" fill="#5C2D91" />
        <text x="16" y="32" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="26" fill="#fff">Vi</text>
        <text x="68" y="22" fontFamily="Arial,sans-serif" fontSize="8" fill="#fff" opacity="0.8">Vodafone</text>
        <text x="68" y="34" fontFamily="Arial,sans-serif" fontSize="8" fill="#fff" opacity="0.8">Idea</text>
      </svg>
    ),
  },
  Dialog: {
    bg: "#E2001A",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#E2001A" />
        <rect x="10" y="10" width="24" height="20" rx="4" fill="#fff" />
        <polygon points="14,30 24,30 19,38" fill="#fff" />
        <text x="42" y="31" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="16" fill="#fff">Dialog</text>
      </svg>
    ),
  },
  Mobitel: {
    bg: "#009900",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#009900" />
        <path d="M12 36 L12 16 L22 28 L32 16 L32 36" stroke="#fff" strokeWidth="4" strokeLinejoin="round" fill="none" strokeLinecap="round" />
        <text x="40" y="31" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="14" fill="#fff">Mobitel</text>
      </svg>
    ),
  },
  Etisalat: {
    bg: "#008000",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#008000" />
        <circle cx="26" cy="24" r="12" stroke="#fff" strokeWidth="4" fill="none" />
        <line x1="14" y1="24" x2="38" y2="24" stroke="#fff" strokeWidth="4" />
        <text x="46" y="31" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="13" fill="#fff">Etisalat</text>
      </svg>
    ),
  },
  Ooredoo: {
    bg: "#E4003B",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#E4003B" />
        <circle cx="26" cy="24" r="12" stroke="#fff" strokeWidth="5" fill="none" />
        <text x="46" y="31" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="14" fill="#fff">Ooredoo</text>
      </svg>
    ),
  },
  Zain: {
    bg: "#C8102E",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#C8102E" />
        <text x="12" y="34" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="30" fill="#fff">Z</text>
        <text x="42" y="31" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="20" fill="#fff">ain</text>
      </svg>
    ),
  },
  MTN: {
    bg: "#FFCB00",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#FFCB00" />
        <polygon points="15,36 30,14 45,36" fill="#000" opacity="0.85" />
        <polygon points="35,36 47,20 59,36" fill="#000" opacity="0.6" />
        <text x="66" y="31" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="20" fill="#000">MTN</text>
      </svg>
    ),
  },
  Safaricom: {
    bg: "#4CAF50",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#4CAF50" />
        <circle cx="16" cy="18" r="3" fill="#fff" />
        <circle cx="26" cy="12" r="3" fill="#fff" />
        <circle cx="36" cy="18" r="3" fill="#fff" />
        <circle cx="21" cy="28" r="3" fill="#fff" />
        <circle cx="31" cy="28" r="3" fill="#fff" />
        <text x="46" y="31" fontFamily="Arial Black,Arial" fontWeight="800" fontSize="12" fill="#fff">Safaricom</text>
      </svg>
    ),
  },
  Other: {
    bg: "#6B7280",
    logo: (
      <svg viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="120" height="48" rx="8" fill="#6B7280" />
        <circle cx="24" cy="24" r="12" stroke="#fff" strokeWidth="3" fill="none" strokeDasharray="4 3" />
        <text x="44" y="31" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="15" fill="#fff">Other</text>
      </svg>
    ),
  },
};

const OPERATORS = Object.keys(OPERATOR_META);

const SIM_COLORS = [
  { name: "Slate",  value: "from-slate-600 to-slate-800",   badge: "bg-slate-600"   },
  { name: "Violet", value: "from-violet-500 to-purple-700", badge: "bg-violet-500"  },
  { name: "Blue",   value: "from-blue-500 to-indigo-700",   badge: "bg-blue-500"    },
  { name: "Green",  value: "from-emerald-400 to-teal-600",  badge: "bg-emerald-500" },
  { name: "Orange", value: "from-orange-400 to-red-500",    badge: "bg-orange-500"  },
  { name: "Pink",   value: "from-pink-500 to-rose-600",     badge: "bg-pink-500"    },
];

const DEFAULT_SIMS: SimCard[] = [
  { id: 1, label: "Personal",  phoneNumber: "", operator: "Airtel",             startDate: "", expiryDate: "", color: "from-slate-600 to-slate-800"   },
  { id: 2, label: "Work",      phoneNumber: "", operator: "Jio",                startDate: "", expiryDate: "", color: "from-blue-500 to-indigo-700"   },
  { id: 3, label: "Family",    phoneNumber: "", operator: "Vi (Vodafone Idea)", startDate: "", expiryDate: "", color: "from-violet-500 to-purple-700" },
  { id: 4, label: "Data SIM",  phoneNumber: "", operator: "BSNL",               startDate: "", expiryDate: "", color: "from-emerald-400 to-teal-600"  },
];

// ── Helpers ─────────────────────────────────────────────────
function getDaysLeft(expiryDate: string): number | null {
  if (!expiryDate) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDate); expiry.setHours(0, 0, 0, 0);
  return Math.ceil((expiry.getTime() - today.getTime()) / 86400000);
}

function getStatusInfo(days: number | null) {
  if (days === null) return { label: "Not Set",        short: "—",    color: "text-slate-500",  bg: "bg-slate-100/80 border border-slate-200/60",   dot: "bg-slate-400",   pulse: false };
  if (days < 0)      return { label: "Expired",        short: "EXP",  color: "text-red-700",   bg: "bg-red-100/80 border border-red-200/60",    dot: "bg-red-500",    pulse: true  };
  if (days === 0)    return { label: "Expires Today!", short: "0d",   color: "text-red-700",   bg: "bg-red-100/80 border border-red-200/60",    dot: "bg-red-500",    pulse: true  };
  if (days <= 7)     return { label: `${days} days`,   short:`${days}d`, color: "text-orange-700", bg: "bg-orange-100/80 border border-orange-200/60", dot: "bg-orange-500", pulse: true  };
  if (days <= 30)    return { label: `${days} days`,   short:`${days}d`, color: "text-amber-700", bg: "bg-amber-100/80 border border-amber-200/60", dot: "bg-amber-500", pulse: false };
  return               { label: `${days} days`,   short:`${days}d`, color: "text-emerald-700",  bg: "bg-emerald-100/80 border border-emerald-200/60",  dot: "bg-emerald-500",  pulse: false };
}

function formatDate(d: string) {
  if (!d) return "--/--/--";
  return new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

// ── Operator Logo ────────────────────────────────────────────
function OperatorLogo({ operator }: { operator: string }) {
  const meta = OPERATOR_META[operator] ?? OPERATOR_META["Other"];
  return (
    <div className="w-14 h-7 rounded-md overflow-hidden shadow-sm flex-shrink-0 ring-1 ring-black/5">
      {meta.logo}
    </div>
  );
}

// ── Edit Modal ───────────────────────────────────────────────
function EditModal({ sim, onSave, onClose }: { sim: SimCard; onSave: (u: SimCard) => void; onClose: () => void }) {
  const [form, setForm] = useState<SimCard>({ ...sim });
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSave(form); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4 animate-fadeIn">
      <div className="bg-white/90 backdrop-blur-xl border border-white/40 rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-popIn">
        {/* Header */}
        <div className={`bg-gradient-to-r ${form.color} px-5 py-4 flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg p-0.5 shadow-md">
              <OperatorLogo operator={form.operator} />
            </div>
            <div>
              <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest font-outfit">Editing Card</p>
              <h2 className="text-white font-black text-lg leading-tight font-outfit">{form.label || "New SIM"}</h2>
            </div>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-1.5 transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Label + Phone in a row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-outfit">Label</label>
              <input type="text" value={form.label}
                onChange={e => setForm({ ...form, label: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all"
                placeholder="e.g. Personal" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-outfit">Phone</label>
              <input type="tel" value={form.phoneNumber}
                onChange={e => setForm({ ...form, phoneNumber: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all"
                placeholder="+91 98765…" />
            </div>
          </div>

          {/* Operator */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-outfit">Operator</label>
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <select value={form.operator}
                  onChange={e => setForm({ ...form, operator: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all appearance-none pr-10">
                  {OPERATORS.map(op => <option key={op} value={op}>{op}</option>)}
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {/* live logo preview */}
              <div className="bg-white border border-slate-200 rounded-xl p-1.5 shadow-sm flex-shrink-0">
                <OperatorLogo operator={form.operator} />
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-outfit">Start Date</label>
              <input type="date" value={form.startDate || ""}
                onChange={e => setForm({ ...form, startDate: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all text-slate-700" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-outfit">Expiry Date</label>
              <input type="date" value={form.expiryDate || ""}
                onChange={e => setForm({ ...form, expiryDate: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all text-slate-700" />
            </div>
          </div>

          {/* Color swatches */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-outfit">Card Color</label>
            <div className="flex gap-3">
              {SIM_COLORS.map(c => (
                <button key={c.value} type="button" onClick={() => setForm({ ...form, color: c.value })}
                  className={`w-8 h-8 rounded-full ${c.badge} transition-all duration-200 shadow-sm ${
                    form.color === c.value ? "ring-2 ring-offset-2 ring-slate-800 scale-110" : "opacity-60 hover:opacity-100 hover:scale-105"
                  }`} title={c.name} />
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-3">
            <button type="button" onClick={onClose}
              className="flex-1 bg-white border border-slate-200 text-slate-600 rounded-xl py-2.5 text-sm font-bold hover:bg-slate-50 hover:text-slate-900 transition-all active:scale-[0.98]">
              Cancel
            </button>
            <button type="submit"
              className={`flex-1 bg-gradient-to-r ${form.color} text-white rounded-xl py-2.5 text-sm font-bold hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.98]`}>
              Save Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Compact SIM Row ──────────────────────────────────────────
function SimRow({ sim, index, onEdit, deleteMode, onDelete }: { sim: SimCard; index: number; onEdit: () => void; deleteMode?: boolean; onDelete?: () => void }) {
  const days = getDaysLeft(sim.expiryDate);
  const status = getStatusInfo(days);

  let progress = 0;
  if (sim.startDate && sim.expiryDate) {
    const start = new Date(sim.startDate).getTime();
    const expiry = new Date(sim.expiryDate).getTime();
    const today = new Date().getTime();
    
    if (today <= start) progress = 100;
    else if (today >= expiry) progress = 0;
    else {
      // Remaining percentage
      progress = Math.round(((expiry - today) / (expiry - start)) * 100);
    }
  } else {
    // Fallback if no start date
    progress = days === null || days < 0 ? 0 : days > 365 ? 100 : Math.round((days / 365) * 100);
  }

  return (
    <div className="group relative bg-white/70 backdrop-blur-lg rounded-2xl shadow-sm hover:shadow-xl border border-white/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      {/* Decorative gradient blur in background */}
      <div className={`absolute -inset-2 bg-gradient-to-r ${sim.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300 pointer-events-none rounded-3xl blur-md`} />

      <div className="relative flex items-center gap-0">
        {/* Left accent strip */}
        <div className={`bg-gradient-to-b ${sim.color} w-2 self-stretch flex-shrink-0`} />

        {/* SIM number badge */}
        <div className={`bg-gradient-to-b ${sim.color} flex-shrink-0 flex items-center justify-center w-12 self-stretch relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black/10" />
          <span className="text-white font-black text-lg font-outfit relative drop-shadow-md">0{index + 1}</span>
        </div>

        {/* Main content */}
        <div className="flex-1 flex items-center gap-4 px-4 py-3 min-w-0">

          {/* Operator Logo */}
          <div className="transition-transform duration-300 group-hover:scale-105">
            <OperatorLogo operator={sim.operator} />
          </div>

          {/* Label + number */}
          <div className="min-w-0 flex-shrink-0 w-28">
            <p className="text-slate-900 font-bold text-base leading-tight truncate font-outfit">{sim.label}</p>
            <p className="text-slate-500 font-medium text-[11px] truncate mt-0.5 tracking-wide">{sim.phoneNumber || "No number"}</p>
          </div>

          {/* Expiry date */}
          <div className="hidden sm:block flex-shrink-0 w-24">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest font-outfit mb-0.5">Expiry</p>
            <p className="text-slate-700 font-semibold text-xs bg-slate-100/50 inline-block px-1.5 py-0.5 rounded-md border border-slate-200/50">{formatDate(sim.expiryDate)}</p>
          </div>

          {/* Progress bar — hidden on mobile */}
          <div className="hidden md:flex flex-col justify-center flex-1 min-w-0 px-4">
            <div className="w-full bg-slate-100/80 border border-slate-200/50 rounded-full h-2 overflow-hidden shadow-inner">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${sim.color} transition-all duration-1000 ease-out relative`}
                style={{ width: `${progress}%` }}
              >
                {/* Glossy overlay */}
                <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/20 rounded-t-full" />
              </div>
            </div>
            <div className="flex justify-between items-center mt-1">
              <p className="text-[10px] font-bold text-slate-400 font-outfit tracking-wider uppercase">{formatDate(sim.startDate)}</p>
              <p className="text-[10px] font-bold text-slate-400 font-outfit tracking-wider uppercase">{formatDate(sim.expiryDate)}</p>
            </div>
          </div>

          {/* Status badge */}
          <div className="flex-shrink-0 text-right">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold font-outfit shadow-sm ${status.bg} ${status.color}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${status.dot} ${status.pulse ? "animate-pulse" : ""} shadow-sm`} />
              <span className="hidden sm:inline tracking-wide">{status.label}</span>
              <span className="sm:hidden tracking-wide">{status.short}</span>
            </span>
          </div>
        </div>

        {/* Edit/Delete button */}
        {deleteMode ? (
          <button onClick={onDelete}
            className="flex-shrink-0 self-stretch px-4 flex items-center justify-center text-red-400 hover:text-white hover:bg-red-500 transition-colors border-l border-slate-100/50 group-hover:bg-red-500 group-hover:text-white"
            title="Delete Card">
            <div className="bg-white/90 shadow-sm border border-red-200 rounded-full p-2 group-hover:scale-110 transition-transform duration-200 text-red-500 group-hover:text-red-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
          </button>
        ) : (
          <button onClick={onEdit}
            className="flex-shrink-0 self-stretch px-4 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50/50 transition-colors border-l border-slate-100/50 group-hover:bg-slate-50/50"
            title="Edit Card">
            <div className="bg-white shadow-sm border border-slate-200 rounded-full p-2 group-hover:scale-110 transition-transform duration-200">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 012.828 2.828L11.828 15.828a4 4 0 01-1.414.828l-3 1 1-3a4 4 0 01.828-1.414z" />
              </svg>
            </div>
          </button>
        )}
      </div>

      {/* Mobile expiry row */}
      <div className="sm:hidden flex items-center gap-3 px-4 pb-3 ml-14">
        {sim.expiryDate ? (
          <div className="flex-1 flex items-center gap-3">
            <span className="text-[10px] font-bold text-slate-400 font-outfit uppercase whitespace-nowrap">{formatDate(sim.startDate)}</span>
            <div className="flex-1 bg-slate-100/80 shadow-inner rounded-full h-1.5 overflow-hidden">
              <div className={`h-full rounded-full bg-gradient-to-r ${sim.color}`} style={{ width: `${progress}%` }} />
            </div>
            <span className="text-[10px] font-bold text-slate-400 font-outfit uppercase whitespace-nowrap">{formatDate(sim.expiryDate)}</span>
          </div>
        ) : (
          <div className="bg-slate-100/50 px-2 py-1 rounded-md border border-slate-200/50 flex items-center gap-1.5">
            <span className="text-[10px]">📅</span>
            <span className="text-[10px] font-semibold text-slate-600">Not Set</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ── App ──────────────────────────────────────────────────────
export default function App() {
  const [sims, setSims] = useState<SimCard[]>(() => {
    try { const s = localStorage.getItem("sim-tracker-v2"); if (s) return JSON.parse(s); } catch {}
    return DEFAULT_SIMS;
  });
  const [editingSim, setEditingSim] = useState<SimCard | null>(null);
  const [deleteMode, setDeleteMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("sim-tracker-v2", JSON.stringify(sims));
  }, [sims]);

  const handleSave = (updated: SimCard) => {
    setSims(prev => {
      const exists = prev.find(s => s.id === updated.id);
      if (exists) {
        return prev.map(s => s.id === updated.id ? updated : s);
      }
      return [...prev, updated];
    });
    setEditingSim(null);
  };

  const handleAdd = () => {
    const newId = sims.length > 0 ? Math.max(...sims.map(s => s.id)) + 1 : 1;
    setEditingSim({
      id: newId,
      label: "",
      phoneNumber: "",
      operator: "Airtel",
      startDate: "",
      expiryDate: "",
      color: "from-slate-600 to-slate-800"
    });
  };

  const handleDelete = (id: number) => {
    setSims(prev => prev.filter(s => s.id !== id));
  };

  const expiredCount  = sims.filter(s => { const d = getDaysLeft(s.expiryDate); return d !== null && d < 0; }).length;
  const criticalCount = sims.filter(s => { const d = getDaysLeft(s.expiryDate); return d !== null && d >= 0 && d <= 7; }).length;
  const activeCount   = sims.filter(s => { const d = getDaysLeft(s.expiryDate); return d !== null && d > 7; }).length;
  const notSetCount   = sims.filter(s => !s.expiryDate).length;

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long", day: "2-digit", month: "long", year: "numeric",
  });

  return (
    <div className="min-h-screen relative text-slate-800">
      
      {/* ── Header ── */}
      <div className="sticky top-0 z-40 bg-white/60 backdrop-blur-xl border-b border-white shadow-[0_4px_30px_rgba(0,0,0,0.03)] supports-[backdrop-filter]:bg-white/40">
        <div className="max-w-3xl mx-auto px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-xl p-2.5 shadow-lg shadow-purple-500/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <rect x="5" y="2" width="14" height="20" rx="3" />
                <path d="M12 18h.01" strokeLinecap="round" /><path d="M9 6h6" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h1 className="text-slate-900 font-black text-xl leading-none font-outfit tracking-tight">SIM Tracker</h1>
              <p className="text-slate-500 font-medium text-xs mt-1">{today}</p>
            </div>
          </div>
          {/* mini stat pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 hide-scrollbar">
            <span className="bg-emerald-50/80 border border-emerald-200/60 text-emerald-700 text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap shadow-sm font-outfit tracking-wide">{activeCount} ACTIVE</span>
            {criticalCount > 0 && <span className="bg-orange-50/80 border border-orange-200/60 text-orange-600 text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap shadow-sm font-outfit tracking-wide animate-pulse">{criticalCount} SOON</span>}
            {expiredCount  > 0 && <span className="bg-red-50/80 border border-red-200/60 text-red-700 text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap shadow-sm font-outfit tracking-wide">{expiredCount} EXP</span>}
            {notSetCount   > 0 && <span className="bg-slate-100/80 border border-slate-200/60 text-slate-500 text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap shadow-sm font-outfit tracking-wide">{notSetCount} UNSET</span>}
          </div>
        </div>
      </div>

      {/* ── Action Bar ── */}
      <div className="max-w-3xl mx-auto px-5 pt-6 pb-1 flex justify-between items-center">
        <div>
          <h2 className="text-slate-800 font-bold font-outfit text-lg">Your Cards</h2>
        </div>
        <div className="flex gap-2.5">
          <button onClick={() => setDeleteMode(!deleteMode)} className={`flex items-center gap-1.5 text-[11px] font-bold px-3.5 py-2 rounded-full transition-all border shadow-sm font-outfit tracking-wide ${deleteMode ? 'bg-red-500 border-red-600 text-white hover:bg-red-600' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-red-500'}`}>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            {deleteMode ? 'DONE' : 'DELETE'}
          </button>
          <button onClick={handleAdd} className="flex items-center gap-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white text-[11px] font-bold px-4 py-2 rounded-full shadow-sm transition-all font-outfit tracking-wide">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
            ADD SIM
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 pb-8 space-y-4">

        {/* ── Alert banner ── */}
        {(expiredCount > 0 || criticalCount > 0) && (
          <div className={`rounded-2xl px-5 py-4 flex items-center gap-4 text-sm font-bold shadow-sm animate-fadeIn ${
            expiredCount > 0
              ? "bg-gradient-to-r from-red-50 to-rose-50 border border-red-100/80 text-red-800"
              : "bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100/80 text-orange-800"
          }`}>
            <div className={`p-2 rounded-full ${expiredCount > 0 ? "bg-red-100" : "bg-orange-100"}`}>
              <span className="text-xl leading-none block">{expiredCount > 0 ? "🚨" : "⏰"}</span>
            </div>
            <div>
              <p className="font-outfit tracking-wide uppercase text-[11px] mb-0.5 opacity-80">{expiredCount > 0 ? "Action Required" : "Upcoming Expiry"}</p>
              <p className="text-base">
                {expiredCount > 0
                  ? `${expiredCount} SIM${expiredCount > 1 ? "s" : ""} expired — recharge immediately`
                  : `${criticalCount} SIM${criticalCount > 1 ? "s" : ""} expiring within 7 days`}
              </p>
            </div>
          </div>
        )}

        {/* ── SIM list ── */}
        <div className="space-y-3.5 relative">
          {sims.map((sim, i) => (
            <SimRow key={sim.id} sim={sim} index={i} onEdit={() => setEditingSim(sim)} deleteMode={deleteMode} onDelete={() => handleDelete(sim.id)} />
          ))}
          {sims.length === 0 && (
            <div className="text-center py-10 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm">
              <p className="text-slate-500 font-medium text-sm">No SIM cards added yet.</p>
              <button onClick={handleAdd} className="mt-3 text-indigo-600 font-bold font-outfit text-sm hover:underline">
                + Add your first SIM
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-center pt-8 pb-4">
          <p className="text-slate-400 text-xs font-medium flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-white">
            <span>Tap <strong className="font-outfit text-slate-600 px-1">edit</strong> to update</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span>Saved locally securely</span>
          </p>
        </div>
      </div>

      {editingSim && (
        <EditModal sim={editingSim} onSave={handleSave} onClose={() => setEditingSim(null)} />
      )}
    </div>
  );
}
