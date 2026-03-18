import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from "recharts";

// ── Palette & tokens ─────────────────────────────────────────────────────────
const C = {
  bg: "#080808", surface: "#111111", border: "rgba(255,255,255,0.07)",
  text: "#f0f0f0", muted: "#555", subtle: "#333",
  orange: "#f97316", blue: "#60a5fa", green: "#4ade80",
  yellow: "#facc15", red: "#f43f5e",
};

// ── Data ─────────────────────────────────────────────────────────────────────
const RUNS = [
  { date: "2025-11-04", name: "Sortie facile", distance: 8.2,  duration: 3060, pace: "6:13", hr: 138, type: "easy",     rpe: 5 },
  { date: "2025-11-06", name: "10×400m",        distance: 10.1, duration: 3120, pace: "5:09", hr: 168, type: "interval", rpe: 8 },
  { date: "2025-11-09", name: "Long run",        distance: 18.4, duration: 6300, pace: "5:42", hr: 148, type: "long",     rpe: 7 },
  { date: "2025-11-12", name: "Tempo 6km",       distance: 9.8,  duration: 2940, pace: "5:00", hr: 162, type: "tempo",    rpe: 8 },
  { date: "2025-11-15", name: "Récup active",    distance: 6.0,  duration: 2520, pace: "7:00", hr: 128, type: "easy",     rpe: 4 },
  { date: "2025-11-19", name: "6×800m",          distance: 11.2, duration: 3480, pace: "5:10", hr: 170, type: "interval", rpe: 9 },
  { date: "2025-11-22", name: "Long run prog.",  distance: 20.0, duration: 6720, pace: "5:36", hr: 152, type: "long",     rpe: 7 },
  { date: "2025-11-26", name: "3×2km allure",   distance: 10.5, duration: 3180, pace: "5:03", hr: 165, type: "tempo",    rpe: 8 },
  { date: "2025-11-30", name: "Sortie facile",   distance: 9.1,  duration: 3300, pace: "6:03", hr: 135, type: "easy",     rpe: 5 },
  { date: "2025-12-03", name: "12×400m",         distance: 12.0, duration: 3540, pace: "4:55", hr: 172, type: "interval", rpe: 9 },
  { date: "2025-12-07", name: "Long run 22km",   distance: 22.0, duration: 7380, pace: "5:35", hr: 154, type: "long",     rpe: 8 },
  { date: "2025-12-10", name: "Tempo 8km",       distance: 11.2, duration: 3240, pace: "4:48", hr: 164, type: "tempo",    rpe: 8 },
  { date: "2025-12-14", name: "Récup active",    distance: 7.0,  duration: 2940, pace: "7:00", hr: 125, type: "easy",     rpe: 3 },
  { date: "2025-12-17", name: "10km × 2",        distance: 13.0, duration: 3780, pace: "4:50", hr: 168, type: "tempo",    rpe: 9 },
  { date: "2025-12-21", name: "Long run 24km",   distance: 24.1, duration: 7980, pace: "5:32", hr: 156, type: "long",     rpe: 8 },
  { date: "2025-12-28", name: "Sortie fêtes",    distance: 10.0, duration: 3840, pace: "6:24", hr: 140, type: "easy",     rpe: 5 },
  { date: "2026-01-04", name: "Reprise fraction.",distance:9.5,  duration: 3000, pace: "5:15", hr: 166, type: "interval", rpe: 7 },
  { date: "2026-01-08", name: "Long run 20km",   distance: 20.0, duration: 6600, pace: "5:30", hr: 153, type: "long",     rpe: 7 },
  { date: "2026-01-12", name: "Tempo 10km",      distance: 13.0, duration: 3720, pace: "4:46", hr: 165, type: "tempo",    rpe: 9 },
  { date: "2026-01-18", name: "5×1km VMA",       distance: 12.0, duration: 3480, pace: "4:52", hr: 171, type: "interval", rpe: 9 },
  { date: "2026-01-22", name: "Long run prog.",  distance: 23.0, duration: 7560, pace: "5:28", hr: 157, type: "long",     rpe: 8 },
  { date: "2026-01-26", name: "4×2km allure",   distance: 13.5, duration: 3900, pace: "4:49", hr: 167, type: "tempo",    rpe: 9 },
  { date: "2026-02-01", name: "Récup longue",    distance: 12.0, duration: 4800, pace: "6:40", hr: 132, type: "easy",     rpe: 5 },
  { date: "2026-02-05", name: "8×600m",          distance: 11.0, duration: 3240, pace: "4:50", hr: 173, type: "interval", rpe: 9 },
  { date: "2026-02-08", name: "🏁 Fleurbaix 10km",distance:10.0, duration: 2457, pace: "4:06", hr: 178, type: "race",     rpe: 10},
  { date: "2026-02-12", name: "Récup post-course",distance:6.0,  duration: 2760, pace: "7:40", hr: 122, type: "easy",     rpe: 3 },
  { date: "2026-02-17", name: "Reprise qualité", distance: 10.5, duration: 3180, pace: "5:02", hr: 163, type: "tempo",    rpe: 7 },
  { date: "2026-02-22", name: "Long run 21km",   distance: 21.0, duration: 6840, pace: "5:26", hr: 155, type: "long",     rpe: 8 },
  { date: "2026-02-26", name: "10×400m",         distance: 11.0, duration: 3300, pace: "5:00", hr: 170, type: "interval", rpe: 9 },
  { date: "2026-03-03", name: "3×3km allure",   distance: 13.0, duration: 3660, pace: "4:42", hr: 169, type: "tempo",    rpe: 9 },
  { date: "2026-03-08", name: "Long run 22km",   distance: 22.0, duration: 7140, pace: "5:24", hr: 156, type: "long",     rpe: 8 },
  { date: "2026-03-12", name: "6×1km VMA",       distance: 12.5, duration: 3540, pace: "4:43", hr: 175, type: "interval", rpe: 9 },
  { date: "2026-03-15", name: "Sortie du dimanche",distance:10.0,duration: 3720, pace: "6:12", hr: 134, type: "easy",     rpe: 5 },
];

const paceToSec = (p) => {
  const [m, s] = p.split(":").map(Number);
  return m * 60 + s;
};
const secToPace = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const fmtDur = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}h${String(m).padStart(2, "0")}` : `${m}min`;
};
const fmtDate = (d) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });

const TYPE = {
  easy:     { label: "Facile",     color: C.green  },
  interval: { label: "Fractionné", color: C.orange },
  tempo:    { label: "Tempo",      color: C.yellow },
  long:     { label: "Long",       color: C.blue   },
  race:     { label: "Course",     color: C.red    },
};

// Weekly aggregation
const getWeekKey = (d) => {
  const dt = new Date(d), day = dt.getDay() || 7;
  const mon = new Date(dt); mon.setDate(dt.getDate() - day + 1);
  return mon.toISOString().slice(0, 10);
};
const weeklyData = (() => {
  const map = {};
  RUNS.forEach((r) => {
    const wk = getWeekKey(r.date);
    if (!map[wk]) map[wk] = { week: wk, distance: 0, runs: 0, paces: [] };
    map[wk].distance += r.distance;
    map[wk].runs++;
    if (r.type !== "easy" && r.type !== "long") map[wk].paces.push(paceToSec(r.pace));
  });
  return Object.values(map).sort((a, b) => a.week.localeCompare(b.week)).map((w, i) => ({
    ...w,
    label: `S${i + 1}`,
    distance: +w.distance.toFixed(1),
    avgPace: w.paces.length ? Math.round(w.paces.reduce((a, b) => a + b) / w.paces.length) : null,
  }));
})();

const qualityRuns = RUNS.filter(r => r.type !== "easy" && r.type !== "long").map((r, i) => ({
  i, date: fmtDate(r.date), pace: paceToSec(r.pace), type: r.type, name: r.name,
}));

// ── Sub-components ────────────────────────────────────────────────────────────

const Pill = ({ type }) => (
  <span style={{
    fontSize: 10, fontFamily: "'DM Mono', monospace", letterSpacing: "0.06em",
    color: TYPE[type].color, background: TYPE[type].color + "18",
    border: `1px solid ${TYPE[type].color}35`,
    borderRadius: 4, padding: "2px 7px", whiteSpace: "nowrap",
  }}>{TYPE[type].label}</span>
);

const MiniTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div style={{
      background: "#1a1a1a", border: `1px solid ${C.border}`,
      borderRadius: 6, padding: "6px 10px",
      fontFamily: "'DM Mono', monospace", fontSize: 11, color: C.text,
    }}>
      {p.name === "pace" || p.name === "avgPace" ? secToPace(p.value) + "/km"
        : p.name === "distance" ? p.value + " km"
        : p.value}
    </div>
  );
};

// ── Stat tile ──────────────────────────────────────────────────────────────
const Tile = ({ label, value, sub, accent, delay = 0 }) => (
  <div style={{
    background: C.surface, border: `1px solid ${C.border}`,
    borderRadius: 12, padding: "16px",
    animation: `fu 0.5s ease ${delay}ms both`,
    position: "relative", overflow: "hidden",
  }}>
    <div style={{ position: "absolute", bottom: -10, right: -10, width: 64, height: 64, borderRadius: "50%", background: `${accent}14` }} />
    <div style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: C.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
    <div style={{ fontSize: 26, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: C.text, lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: accent, marginTop: 5 }}>{sub}</div>}
  </div>
);

// ── Chart card ─────────────────────────────────────────────────────────────
const ChartCard = ({ title, children }) => (
  <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px 12px 8px" }}>
    <div style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: C.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14, paddingLeft: 4 }}>{title}</div>
    {children}
  </div>
);

// ── Activity card ──────────────────────────────────────────────────────────
const ActivityCard = ({ run, delay = 0 }) => (
  <div style={{
    background: C.surface, border: `1px solid ${C.border}`,
    borderRadius: 12, padding: "14px 16px",
    display: "flex", alignItems: "center", gap: 12,
    animation: `fu 0.4s ease ${delay}ms both`,
  }}>
    <div style={{
      width: 40, height: 40, borderRadius: 10, flexShrink: 0,
      background: TYPE[run.type].color + "15",
      border: `1px solid ${TYPE[run.type].color}30`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 16,
    }}>
      {run.type === "easy" ? "🟢" : run.type === "interval" ? "⚡" : run.type === "tempo" ? "🔥" : run.type === "long" ? "🏔️" : "🏁"}
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 13, fontFamily: "'Syne', sans-serif", fontWeight: 700, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{run.name}</div>
      <div style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: C.muted, marginTop: 2 }}>{fmtDate(run.date)}</div>
    </div>
    <div style={{ textAlign: "right", flexShrink: 0 }}>
      <div style={{ fontSize: 15, fontFamily: "'DM Mono', monospace", fontWeight: 500, color: C.text }}>{run.distance} km</div>
      <div style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: TYPE[run.type].color, marginTop: 2 }}>{run.pace}/km</div>
    </div>
  </div>
);

// ── Bottom nav ─────────────────────────────────────────────────────────────
const NavItem = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} style={{
    flex: 1, background: "none", border: "none", cursor: "pointer",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
    padding: "10px 0 6px",
    color: active ? C.orange : C.muted,
    transition: "color 0.2s",
  }}>
    <div style={{ fontSize: 20 }}>{icon}</div>
    <div style={{ fontSize: 9, fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</div>
  </button>
);

// ── MAIN ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("home");
  const [actFilter, setActFilter] = useState("all");

  const lastRun = RUNS[RUNS.length - 1];
  const totalKm = RUNS.reduce((s, r) => s + r.distance, 0).toFixed(0);
  const avgPaceQ = Math.round(
    RUNS.filter(r => r.type === "tempo" || r.type === "interval")
      .reduce((s, r) => s + paceToSec(r.pace), 0) /
    RUNS.filter(r => r.type === "tempo" || r.type === "interval").length
  );
  const daysToRace = Math.round((new Date("2026-05-10") - new Date()) / 86400000);
  const filtered = actFilter === "all" ? RUNS : RUNS.filter(r => r.type === actFilter);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@400;500&display=swap');
        @keyframes fu { from { opacity:0; transform:translateY(10px) } to { opacity:1; transform:none } }
        * { box-sizing:border-box; margin:0; padding:0; -webkit-tap-highlight-color:transparent; }
        body { background:${C.bg}; }
        ::-webkit-scrollbar { display:none; }
      `}</style>

      <div style={{
        maxWidth: 430, margin: "0 auto",
        background: C.bg, minHeight: "100svh",
        display: "flex", flexDirection: "column",
        fontFamily: "'DM Mono', monospace",
        color: C.text,
        position: "relative",
      }}>

        {/* ── Scrollable content ── */}
        <div style={{ flex: 1, overflowY: "auto", paddingBottom: 80 }}>

          {/* ══ HOME ══════════════════════════════════════════════════════════ */}
          {tab === "home" && (
            <div style={{ padding: "24px 16px 0", animation: "fu 0.5s ease" }}>

              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: 11, color: C.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Bonjour</div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: C.text, letterSpacing: "-0.02em" }}>Jordan 👋</div>
                </div>
                <div style={{
                  background: C.orange + "15", border: `1px solid ${C.orange}30`,
                  borderRadius: 10, padding: "8px 12px", textAlign: "center",
                }}>
                  <div style={{ fontSize: 20, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: C.orange }}>{daysToRace}</div>
                  <div style={{ fontSize: 9, color: C.muted, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 1 }}>jours</div>
                  <div style={{ fontSize: 9, color: C.orange, letterSpacing: "0.06em" }}>Louvre-Lens</div>
                </div>
              </div>

              {/* Race banner */}
              <div style={{
                background: `linear-gradient(135deg, ${C.red}12, ${C.orange}08)`,
                border: `1px solid ${C.red}25`,
                borderRadius: 14, padding: "16px", marginBottom: 20,
                animation: "fu 0.5s ease 0.1s both",
              }}>
                <div style={{ fontSize: 10, color: C.red, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>🏁 Fleurbaix 10km — 8 fév.</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 38, color: C.text, letterSpacing: "-0.03em", lineHeight: 1 }}>40:57</div>
                    <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>4:06/km · 178 bpm</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 9, color: C.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Objectif</div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: C.orange }}>SUB-40</div>
                    <div style={{ fontSize: 10, color: C.muted }}>−57s à gagner</div>
                  </div>
                </div>
                {/* Progress bar */}
                <div style={{ marginTop: 12 }}>
                  <div style={{ height: 3, background: C.subtle, borderRadius: 2 }}>
                    <div style={{ height: "100%", width: "87%", background: `linear-gradient(90deg, ${C.red}, ${C.orange})`, borderRadius: 2 }} />
                  </div>
                  <div style={{ fontSize: 10, color: C.muted, marginTop: 4 }}>87% vers l'objectif</div>
                </div>
              </div>

              {/* Stats 2×2 */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
                <Tile label="km totaux" value={totalKm} sub="Depuis nov. 2025" accent={C.blue} delay={0} />
                <Tile label="Sorties" value={RUNS.length} sub={`${(totalKm / RUNS.length).toFixed(1)} km/sortie`} accent={C.green} delay={60} />
                <Tile label="Allure qualité" value={secToPace(avgPaceQ)} sub="/km moy. tempo+frac." accent={C.yellow} delay={120} />
                <Tile label="Temps total" value={fmtDur(RUNS.reduce((s, r) => s + r.duration, 0))} sub="En mouvement" accent={C.orange} delay={180} />
              </div>

              {/* Last run card */}
              <div style={{ marginBottom: 8 }}>
                <div style={{ fontSize: 10, color: C.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>Dernière sortie</div>
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`,
                  borderRadius: 14, padding: "16px",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div>
                    <Pill type={lastRun.type} />
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: C.text, marginTop: 8, marginBottom: 2 }}>{lastRun.name}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>{fmtDate(lastRun.date)}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, color: C.text }}>{lastRun.distance}<span style={{ fontSize: 13, color: C.muted, fontWeight: 400 }}> km</span></div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: TYPE[lastRun.type].color, marginTop: 2 }}>{lastRun.pace}/km</div>
                    <div style={{ fontSize: 11, color: C.muted }}>{lastRun.hr} bpm</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ══ PROGRESSION ══════════════════════════════════════════════════ */}
          {tab === "progress" && (
            <div style={{ padding: "24px 16px 0", animation: "fu 0.5s ease", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: C.text, letterSpacing: "-0.02em", marginBottom: 4 }}>Progression</div>

              {/* Allure qualité */}
              <ChartCard title="Allure qualité (tempo + fractionné)">
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={qualityRuns} margin={{ left: -10, right: 8 }}>
                    <defs>
                      <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={C.orange} stopOpacity={0.18} />
                        <stop offset="95%" stopColor={C.orange} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="date" tick={{ fontFamily: "'DM Mono'", fontSize: 9, fill: C.muted }} axisLine={false} tickLine={false} interval={4} />
                    <YAxis domain={[265, 355]} reversed tick={{ fontFamily: "'DM Mono'", fontSize: 9, fill: C.muted }} axisLine={false} tickLine={false} tickFormatter={secToPace} width={36} />
                    <Tooltip content={<MiniTooltip />} />
                    <ReferenceLine y={240} stroke={C.red} strokeDasharray="3 3" label={{ value: "4:00", fill: C.red, fontSize: 9, fontFamily: "'DM Mono'" }} />
                    <Area type="monotone" dataKey="pace" name="pace" stroke={C.orange} strokeWidth={2} fill="url(#pg)" dot={{ fill: C.orange, r: 2.5, strokeWidth: 0 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* Volume hebdo */}
              <ChartCard title="Volume hebdomadaire (km)">
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={weeklyData} barSize={14} margin={{ left: -10, right: 8 }}>
                    <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="label" tick={{ fontFamily: "'DM Mono'", fontSize: 9, fill: C.muted }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontFamily: "'DM Mono'", fontSize: 9, fill: C.muted }} axisLine={false} tickLine={false} width={28} />
                    <Tooltip content={<MiniTooltip />} />
                    <Bar dataKey="distance" name="distance" fill={C.blue} radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* FC */}
              <ChartCard title="Fréquence cardiaque moy.">
                <ResponsiveContainer width="100%" height={150}>
                  <LineChart data={RUNS.map(r => ({ date: fmtDate(r.date), hr: r.hr }))} margin={{ left: -10, right: 8 }}>
                    <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="date" tick={{ fontFamily: "'DM Mono'", fontSize: 9, fill: C.muted }} axisLine={false} tickLine={false} interval={5} />
                    <YAxis domain={[115, 185]} tick={{ fontFamily: "'DM Mono'", fontSize: 9, fill: C.muted }} axisLine={false} tickLine={false} width={28} />
                    <Tooltip content={<MiniTooltip />} />
                    <ReferenceLine y={165} stroke={C.yellow} strokeDasharray="3 3" />
                    <Line type="monotone" dataKey="hr" name="FC" stroke={C.green} strokeWidth={1.5} dot={false} activeDot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* Répartition types */}
              <ChartCard title="Répartition des séances">
                <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "4px 4px 8px" }}>
                  {Object.entries(TYPE).map(([type, meta]) => {
                    const count = RUNS.filter(r => r.type === type).length;
                    const pct = Math.round(count / RUNS.length * 100);
                    return (
                      <div key={type}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                          <span style={{ fontSize: 11, color: meta.color }}>{meta.label}</span>
                          <span style={{ fontSize: 11, color: C.muted }}>{count} · {pct}%</span>
                        </div>
                        <div style={{ height: 4, background: C.subtle, borderRadius: 2 }}>
                          <div style={{ height: "100%", width: `${pct}%`, background: meta.color, borderRadius: 2 }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ChartCard>
            </div>
          )}

          {/* ══ ACTIVITÉS ════════════════════════════════════════════════════ */}
          {tab === "activities" && (
            <div style={{ padding: "24px 16px 0", animation: "fu 0.5s ease" }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: C.text, letterSpacing: "-0.02em", marginBottom: 16 }}>Activités</div>

              {/* Filter chips */}
              <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 16, scrollbarWidth: "none" }}>
                {[["all", "Tout", C.text], ...Object.entries(TYPE).map(([k, v]) => [k, v.label, v.color])].map(([key, label, color]) => (
                  <button key={key} onClick={() => setActFilter(key)} style={{
                    flexShrink: 0, background: actFilter === key ? color + "20" : "none",
                    border: `1px solid ${actFilter === key ? color + "50" : C.border}`,
                    color: actFilter === key ? color : C.muted,
                    borderRadius: 20, padding: "6px 14px",
                    fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.08em",
                    cursor: "pointer", transition: "all 0.2s",
                  }}>{label}</button>
                ))}
              </div>

              <div style={{ fontSize: 10, color: C.muted, marginBottom: 12, letterSpacing: "0.08em" }}>{filtered.length} SORTIES</div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[...filtered].reverse().map((run, i) => (
                  <ActivityCard key={run.date + run.name} run={run} delay={i * 25} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Bottom nav ── */}
        <div style={{
          position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
          width: "100%", maxWidth: 430,
          background: "rgba(8,8,8,0.92)",
          backdropFilter: "blur(20px)",
          borderTop: `1px solid ${C.border}`,
          display: "flex",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}>
          <NavItem icon="⚡" label="Accueil"     active={tab === "home"}       onClick={() => setTab("home")} />
          <NavItem icon="📈" label="Progression" active={tab === "progress"}   onClick={() => setTab("progress")} />
          <NavItem icon="📋" label="Activités"   active={tab === "activities"} onClick={() => setTab("activities")} />
        </div>
      </div>
    </>
  );
}