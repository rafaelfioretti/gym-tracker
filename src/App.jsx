import { useState, useEffect } from "react";

const PLAN = [
  {
    day: 1, name: "Monday", type: "Push Day", badge: "Train", color: "#4fffb0",
    groups: [
      { label: "🏋️ Chest", exercises: [
        { id: "bench_bar", name: "Barbell Bench Press", target: "4 × 10" },
        { id: "db_press", name: "Flat Dumbbell Press", target: "4 × 10" },
        { id: "incline_db", name: "Incline Dumbbell Press", target: "3 × 12" },
        { id: "cable_fly", name: "Cable Chest Fly", target: "3 × 15" },
      ]},
      { label: "🔺 Shoulders", exercises: [
        { id: "seated_press", name: "Seated DB Shoulder Press", target: "3 × 12" },
        { id: "lateral_raise", name: "Lateral Raises", target: "3 × 15" },
        { id: "front_raise", name: "Front Plate Raise", target: "3 × 12" },
      ]},
      { label: "💪 Triceps", exercises: [
        { id: "tri_pushdown", name: "Tricep Pushdown (Cable)", target: "3 × 15" },
        { id: "tri_ext", name: "Overhead Tricep Extension", target: "3 × 12" },
      ]},
    ]
  },
  {
    day: 2, name: "Tuesday", type: "Cardio + Abs", badge: "Cardio", color: "#ffd166",
    groups: [
      { label: "🚶 Cardio", exercises: [
        { id: "treadmill", name: "Incline Treadmill Walk", target: "35 min" },
      ]},
      { label: "🔥 Abs", exercises: [
        { id: "plank", name: "Plank Hold", target: "3 × 45s" },
        { id: "dead_bug", name: "Dead Bug", target: "3 × 10" },
        { id: "knee_raise", name: "Hanging Knee Raise", target: "3 × 15" },
        { id: "cable_crunch", name: "Cable Crunch", target: "3 × 15" },
      ]},
    ]
  },
  {
    day: 3, name: "Wednesday", type: "Leg Day", badge: "Train", color: "#4fffb0",
    groups: [
      { label: "🦵 Quads", exercises: [
        { id: "squat", name: "Barbell Back Squat", target: "4 × 10" },
        { id: "leg_press", name: "Leg Press", target: "3 × 15" },
        { id: "leg_ext", name: "Leg Extension", target: "3 × 15" },
      ]},
      { label: "🍑 Posterior", exercises: [
        { id: "rdl", name: "Romanian Deadlift", target: "4 × 10" },
        { id: "leg_curl", name: "Seated Leg Curl", target: "3 × 12" },
        { id: "hip_thrust", name: "Hip Thrust", target: "3 × 12" },
      ]},
      { label: "🦶 Calves + Core", exercises: [
        { id: "calf_raise", name: "Standing Calf Raise", target: "4 × 20" },
        { id: "pallof", name: "Pallof Press", target: "3 × 12" },
      ]},
    ]
  },
  {
    day: 4, name: "Thursday", type: "Active Rest", badge: "Rest", color: "#ff6b35",
    groups: [
      { label: "🧘 Recovery", exercises: [
        { id: "walk_thu", name: "Easy Walk 20–30 min", target: "—" },
        { id: "foam_roll", name: "Foam Rolling", target: "10 min" },
        { id: "stretch", name: "Hip Flexor + Shoulder Stretch", target: "10 min" },
      ]},
    ]
  },
  {
    day: 5, name: "Friday", type: "Pull Day", badge: "Train", color: "#4fffb0",
    groups: [
      { label: "🔙 Back", exercises: [
        { id: "deadlift", name: "Conventional Deadlift", target: "4 × 6" },
        { id: "lat_pull", name: "Wide-Grip Lat Pulldown", target: "4 × 12" },
        { id: "cable_row", name: "Seated Cable Row", target: "3 × 12" },
        { id: "db_row", name: "Single-Arm Dumbbell Row", target: "3 × 12" },
        { id: "straight_pull", name: "Straight-Arm Lat Pulldown", target: "3 × 15" },
      ]},
      { label: "🎯 Rear Delts", exercises: [
        { id: "face_pull", name: "Face Pulls", target: "3 × 20" },
      ]},
      { label: "💪 Biceps", exercises: [
        { id: "bar_curl", name: "Barbell Curl", target: "3 × 12" },
        { id: "incline_curl", name: "Incline Dumbbell Curl", target: "3 × 12" },
      ]},
    ]
  },
  {
    day: 6, name: "Saturday", type: "Cardio + Abs", badge: "Cardio", color: "#ffd166",
    groups: [
      { label: "🚴 Cardio", exercises: [
        { id: "bike", name: "Stationary Bike / Elliptical", target: "35 min" },
      ]},
      { label: "🔥 Abs", exercises: [
        { id: "side_plank", name: "Side Plank", target: "3 × 35s" },
        { id: "bicycle", name: "Bicycle Crunch", target: "3 × 20" },
        { id: "ab_wheel", name: "Ab Wheel Rollout", target: "3 × 10" },
        { id: "russian", name: "Russian Twist", target: "3 × 16" },
      ]},
    ]
  },
  {
    day: 7, name: "Sunday", type: "Full Rest", badge: "Rest", color: "#ff6b35",
    groups: [
      { label: "😴 Recovery", exercises: [
        { id: "meal_prep", name: "Meal Prep", target: "—" },
        { id: "hydration", name: "3L Water Intake", target: "—" },
        { id: "reflect", name: "Weekly Reflection", target: "—" },
      ]},
    ]
  },
];

const STORAGE_KEY = "gym_tracker_v1";

const defaultLog = () => ({
  "2026-05-26": {
    db_press: { weight: "25 each side", sets: "4", reps: "10", note: "bench was busy, used DBs" },
    incline_db: { weight: "25 each side", sets: "3", reps: "12", note: "" },
    cable_fly: { weight: "12.5 each side", sets: "3", reps: "15", note: "" },
    seated_press: { weight: "25 each side", sets: "3", reps: "12", note: "felt heavy" },
    lateral_raise: { weight: "15", sets: "3", reps: "15", note: "" },
    front_raise: { weight: "15", sets: "3", reps: "12", note: "" },
    tri_pushdown: { weight: "25", sets: "3", reps: "15", note: "rope attachment" },
    tri_ext: { weight: "25", sets: "3", reps: "12", note: "" },
  }
});

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getWeekLabel(dateStr) {
  const d = new Date(dateStr);
  const start = new Date("2026-05-26");
  const diff = Math.floor((d - start) / (7 * 86400000));
  return diff <= 0 ? "Week 1" : `Week ${diff + 1}`;
}

function loadLog() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return defaultLog();
}

function saveLog(log) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(log)); } catch {}
}

export default function GymTracker() {
  const [log, setLog] = useState(loadLog);
  const [activeDay, setActiveDay] = useState(0);
  const [view, setView] = useState("plan");
  const [logModal, setLogModal] = useState(null);
  const [form, setForm] = useState({ weight: "", sets: "", reps: "", note: "" });
  const [toast, setToast] = useState("");
  const [historyEx, setHistoryEx] = useState(null);

  useEffect(() => { saveLog(log); }, [log]);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  }

  function openLog(exId, exName) {
    const today = getTodayStr();
    const existing = log[today]?.[exId] || {};
    setForm({ weight: existing.weight || "", sets: existing.sets || "", reps: existing.reps || "", note: existing.note || "" });
    setLogModal({ exId, exName });
  }

  function submitLog() {
    if (!form.weight && !form.sets && !form.reps) { setLogModal(null); return; }
    const today = getTodayStr();
    setLog(prev => ({ ...prev, [today]: { ...(prev[today] || {}), [logModal.exId]: { ...form } } }));
    setLogModal(null);
    showToast("Logged ✓");
  }

  function deleteEntry(date, exId) {
    setLog(prev => {
      const next = { ...prev };
      if (next[date]) {
        next[date] = { ...next[date] };
        delete next[date][exId];
        if (Object.keys(next[date]).length === 0) delete next[date];
      }
      return next;
    });
    showToast("Deleted");
  }

  function exportCSV() {
    const allExercises = PLAN.flatMap(d => d.groups).flatMap(g => g.exercises);
    const rows = [["Date", "Week", "Exercise", "Weight", "Sets", "Reps", "Note"]];
    Object.entries(log).sort().forEach(([date, exs]) => {
      Object.entries(exs).forEach(([exId, v]) => {
        const exName = allExercises.find(e => e.id === exId)?.name || exId;
        rows.push([date, getWeekLabel(date), exName, v.weight || "", v.sets || "", v.reps || "", v.note || ""]);
      });
    });
    const csv = rows.map(r => r.map(c => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "gym_log.csv";
    a.click();
  }

  function getExHistory(exId) {
    return Object.entries(log)
      .filter(([, exs]) => exs[exId])
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, exs]) => ({ date, week: getWeekLabel(date), ...exs[exId] }));
  }

  const allExercises = PLAN.flatMap(d => d.groups).flatMap(g => g.exercises);
  const day = PLAN[activeDay];
  const allExIds = day.groups.flatMap(g => g.exercises.map(e => e.id));
  const todayLogged = log[getTodayStr()] || {};
  const dayProgress = allExIds.filter(id => todayLogged[id]).length;
  const getTodayCount = () => Object.keys(log[getTodayStr()] || {}).length;

  const s = {
    app: { background: "#0d0f0e", minHeight: "100vh", color: "#e8ede9", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, paddingBottom: 90 },
    wrap: { maxWidth: 480, margin: "0 auto", padding: "24px 16px 0" },
    tag: { display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(79,255,176,0.08)", border: "1px solid rgba(79,255,176,0.2)", color: "#4fffb0", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", padding: "4px 12px", borderRadius: 20, marginBottom: 10 },
    card: { background: "#1c211e", border: "1px solid #2a3330", borderRadius: 12 },
    surface: { background: "#161a18", borderRadius: 10 },
    accent: "#4fffb0",
    muted: "#7a8c84",
    border: "#2a3330",
  };

  return (
    <div style={s.app}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0d0f0e; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #2a3330; border-radius: 4px; }
        input, button { font-family: 'DM Sans', sans-serif; }
        .ex-row { transition: all 0.12s; cursor: pointer; }
        .ex-row:active { transform: scale(0.98); opacity: 0.85; }
        .nav-btn { transition: all 0.15s; cursor: pointer; border: none; }
      `}</style>

      {/* TOAST */}
      {toast && (
        <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", background: "#4fffb0", color: "#0d0f0e", fontWeight: 500, fontSize: 13, padding: "8px 20px", borderRadius: 20, zIndex: 999 }}>
          {toast}
        </div>
      )}

      {/* LOG MODAL */}
      {logModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }}
          onClick={e => e.target === e.currentTarget && setLogModal(null)}>
          <div style={{ background: "#1c211e", border: "1px solid #2a3330", borderRadius: "20px 20px 0 0", padding: 24, width: "100%", maxWidth: 480 }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, marginBottom: 4 }}>{logModal.exName}</div>
            <div style={{ fontSize: 11, color: s.muted, marginBottom: 20, letterSpacing: "0.06em", textTransform: "uppercase" }}>{getTodayStr()} · {getWeekLabel(getTodayStr())}</div>
            {[["weight", "Weight (e.g. 25 each side, 135 lb, 30 min)"], ["sets", "Sets"], ["reps", "Reps / Duration"], ["note", "Note (optional)"]].map(([field, ph]) => (
              <input key={field} placeholder={ph} value={form[field]}
                onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                style={{ display: "block", width: "100%", background: "#161a18", border: "1px solid #2a3330", borderRadius: 10, padding: "12px 14px", color: "#e8ede9", fontSize: 14, marginBottom: 10 }} />
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <button className="nav-btn" onClick={() => setLogModal(null)}
                style={{ flex: 1, background: "transparent", border: "1px solid #2a3330", borderRadius: 10, padding: 12, color: s.muted, fontSize: 14 }}>
                Cancel
              </button>
              <button className="nav-btn" onClick={submitLog}
                style={{ flex: 2, background: "#4fffb0", borderRadius: 10, padding: 12, color: "#0d0f0e", fontSize: 14, fontWeight: 500 }}>
                Save Entry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HISTORY DETAIL MODAL */}
      {historyEx && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 100, overflowY: "auto", padding: "24px 16px" }}>
          <div style={{ background: "#1c211e", border: "1px solid #2a3330", borderRadius: 16, padding: 20, maxWidth: 480, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20 }}>{historyEx.name}</div>
              <button onClick={() => setHistoryEx(null)} style={{ background: "transparent", border: "none", color: s.muted, fontSize: 20, cursor: "pointer" }}>✕</button>
            </div>
            {getExHistory(historyEx.id).length === 0
              ? <div style={{ color: s.muted, fontSize: 13, textAlign: "center", padding: "20px 0" }}>No entries yet</div>
              : getExHistory(historyEx.id).map((entry, i) => (
                <div key={i} style={{ background: "#161a18", borderRadius: 10, padding: "12px 14px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: 11, color: s.muted, marginBottom: 4 }}>{entry.date} · {entry.week}</div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#4fffb0" }}>{entry.weight}</div>
                    <div style={{ fontSize: 12, color: s.muted, marginTop: 2 }}>{entry.sets && `${entry.sets} sets`}{entry.reps && ` × ${entry.reps}`}</div>
                    {entry.note && <div style={{ fontSize: 11, color: "#4a5c54", marginTop: 4, fontStyle: "italic" }}>{entry.note}</div>}
                  </div>
                  <button onClick={() => deleteEntry(entry.date, historyEx.id)}
                    style={{ background: "transparent", border: "none", color: "#3a4a44", fontSize: 16, cursor: "pointer" }}>🗑</button>
                </div>
              ))
            }
          </div>
        </div>
      )}

      <div style={s.wrap}>
        {/* HEADER */}
        <div style={{ marginBottom: 20 }}>
          <div style={s.tag}>● Return Protocol · Week 1</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 44, lineHeight: 0.88 }}>
              GYM<br /><span style={{ color: "#4fffb0" }}>TRACKER</span>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: s.muted }}>Today</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: "#4fffb0", lineHeight: 1 }}>{getTodayCount()} logged</div>
            </div>
          </div>
        </div>

        {/* NAV TABS */}
        <div style={{ display: "flex", gap: 5, marginBottom: 20, background: "#161a18", borderRadius: 12, padding: 4 }}>
          {[["plan", "📋 Plan"], ["history", "📈 History"], ["progress", "🏆 Progress"]].map(([v, label]) => (
            <button key={v} className="nav-btn" onClick={() => setView(v)}
              style={{ flex: 1, padding: "9px 4px", borderRadius: 8, background: view === v ? "#4fffb0" : "transparent", color: view === v ? "#0d0f0e" : s.muted, fontSize: 12, fontWeight: view === v ? 500 : 300 }}>
              {label}
            </button>
          ))}
        </div>

        {/* ── PLAN VIEW ── */}
        {view === "plan" && <>
          {/* Day pills */}
          <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 8, marginBottom: 14, scrollbarWidth: "none" }}>
            {PLAN.map((d, i) => {
              const ids = d.groups.flatMap(g => g.exercises.map(e => e.id));
              const done = ids.filter(id => Object.values(log).some(l => l[id])).length;
              const pct = ids.length > 0 ? done / ids.length : 0;
              return (
                <button key={i} className="nav-btn" onClick={() => setActiveDay(i)}
                  style={{ flexShrink: 0, width: 52, padding: "10px 4px", borderRadius: 12, border: `1px solid ${activeDay === i ? d.color : s.border}`, background: activeDay === i ? `${d.color}15` : "#161a18", color: activeDay === i ? d.color : s.muted, position: "relative" }}>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, lineHeight: 1 }}>{d.day}</div>
                  <div style={{ fontSize: 9, letterSpacing: "0.04em", marginTop: 2 }}>{d.name.slice(0, 3).toUpperCase()}</div>
                  {pct > 0 && (
                    <div style={{ position: "absolute", bottom: 6, left: "50%", transform: "translateX(-50%)", width: 22, height: 2, background: s.border, borderRadius: 2 }}>
                      <div style={{ width: `${pct * 100}%`, height: "100%", background: d.color, borderRadius: 2 }} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Day header */}
          <div style={{ ...s.card, padding: "14px 16px", marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20 }}>{day.name} — {day.type}</div>
              <div style={{ fontSize: 11, color: s.muted, marginTop: 2 }}>{dayProgress}/{allExIds.length} logged today</div>
            </div>
            <div style={{ background: `${day.color}15`, border: `1px solid ${day.color}40`, color: day.color, fontSize: 10, padding: "4px 10px", borderRadius: 20, letterSpacing: "0.08em", textTransform: "uppercase" }}>{day.badge}</div>
          </div>

          {/* Exercise groups */}
          {day.groups.map((group, gi) => (
            <div key={gi} style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: "#4fffb0", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 7, fontWeight: 500 }}>{group.label}</div>
              {group.exercises.map(ex => {
                const hist = getExHistory(ex.id);
                const latest = hist[hist.length - 1];
                const todayEntry = todayLogged[ex.id];
                return (
                  <div key={ex.id} className="ex-row"
                    style={{ background: todayEntry ? "rgba(79,255,176,0.05)" : "#161a18", border: `1px solid ${todayEntry ? "rgba(79,255,176,0.25)" : s.border}`, borderRadius: 10, padding: "11px 13px", marginBottom: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}
                    onClick={() => openLog(ex.id, ex.name)}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: todayEntry ? "#4fffb0" : "#e8ede9", display: "flex", alignItems: "center", gap: 6 }}>
                        {todayEntry && <span style={{ fontSize: 10 }}>✓</span>}
                        {ex.name}
                      </div>
                      {todayEntry
                        ? <div style={{ fontSize: 11, color: "#4fffb0", marginTop: 2 }}>{todayEntry.weight} · {todayEntry.sets}×{todayEntry.reps}</div>
                        : latest
                          ? <div style={{ fontSize: 11, color: "#4a5c54", marginTop: 2 }}>Last: {latest.weight} · {latest.sets}×{latest.reps}</div>
                          : <div style={{ fontSize: 11, color: "#3a4a44", marginTop: 2 }}>Target: {ex.target}</div>
                      }
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {hist.length > 0 && (
                        <button onClick={e => { e.stopPropagation(); setHistoryEx(ex); }}
                          style={{ background: "transparent", border: "none", color: "#4a5c54", fontSize: 13, cursor: "pointer" }}>📈</button>
                      )}
                      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, color: todayEntry ? "#4fffb0" : "#3a4a44" }}>LOG</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </>}

        {/* ── HISTORY VIEW ── */}
        {view === "history" && <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22 }}>Session Log</div>
            <button className="nav-btn" onClick={exportCSV}
              style={{ background: "transparent", border: "1px solid #2a3330", borderRadius: 20, padding: "6px 14px", color: s.muted, fontSize: 11 }}>
              Export CSV
            </button>
          </div>
          {Object.keys(log).length === 0
            ? <div style={{ color: s.muted, textAlign: "center", padding: "50px 0", fontSize: 14 }}>No sessions logged yet</div>
            : Object.entries(log).sort(([a], [b]) => b.localeCompare(a)).map(([date, exs]) => (
              <div key={date} style={{ ...s.card, padding: "14px 16px", marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16 }}>{date}</div>
                  <div style={{ fontSize: 10, color: "#4fffb0", background: "rgba(79,255,176,0.08)", border: "1px solid rgba(79,255,176,0.15)", padding: "3px 9px", borderRadius: 10 }}>{getWeekLabel(date)}</div>
                </div>
                {Object.entries(exs).map(([exId, v]) => {
                  const exName = allExercises.find(e => e.id === exId)?.name || exId;
                  return (
                    <div key={exId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderTop: "1px solid #1e2520" }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500 }}>{exName}</div>
                        {v.note && <div style={{ fontSize: 10, color: "#4a5c54", fontStyle: "italic", marginTop: 1 }}>{v.note}</div>}
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, color: "#4fffb0" }}>{v.weight}</div>
                        <div style={{ fontSize: 10, color: s.muted }}>{v.sets && `${v.sets}×`}{v.reps}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))
          }
        </>}

        {/* ── PROGRESS VIEW ── */}
        {view === "progress" && <>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, marginBottom: 16 }}>Exercise Progress</div>
          {allExercises.filter(ex => getExHistory(ex.id).length > 0).length === 0
            ? <div style={{ color: s.muted, textAlign: "center", padding: "50px 0", fontSize: 14 }}>Log exercises to see progress charts</div>
            : allExercises.filter(ex => getExHistory(ex.id).length > 0).map(ex => {
              const hist = getExHistory(ex.id);
              const maxW = Math.max(...hist.map(h => parseFloat(h.weight) || 0));
              return (
                <div key={ex.id} style={{ ...s.card, padding: "14px 16px", marginBottom: 10, cursor: "pointer" }}
                  onClick={() => setHistoryEx(ex)}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: hist.length > 1 ? 12 : 0 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{ex.name}</div>
                      <div style={{ fontSize: 11, color: s.muted, marginTop: 2 }}>{hist.length} {hist.length === 1 ? "entry" : "entries"}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: "#4fffb0" }}>{hist[hist.length - 1].weight}</div>
                      <div style={{ fontSize: 10, color: s.muted }}>Latest</div>
                    </div>
                  </div>
                  {hist.length > 1 && (
                    <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 32 }}>
                      {hist.map((entry, i) => {
                        const w = parseFloat(entry.weight) || 0;
                        const pct = maxW > 0 ? w / maxW : 0.3;
                        return (
                          <div key={i} style={{ flex: 1, background: i === hist.length - 1 ? "#4fffb0" : "#2a3330", borderRadius: "3px 3px 0 0", height: `${Math.max(pct * 100, 15)}%` }} />
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          }
        </>}
      </div>

      {/* BOTTOM NAV */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0d0f0e", borderTop: "1px solid #1e2520", padding: "10px 16px" }}>
        <div style={{ maxWidth: 480, margin: "0 auto", display: "flex", gap: 8 }}>
          <button className="nav-btn" onClick={() => setActiveDay(Math.max(0, activeDay - 1))}
            style={{ flex: 1, background: "#161a18", border: "1px solid #2a3330", borderRadius: 10, padding: 10, color: s.muted, fontSize: 13 }}>← Prev</button>
          <div style={{ flex: 2, background: "#161a18", border: "1px solid #2a3330", borderRadius: 10, padding: 10, textAlign: "center" }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, color: "#4fffb0" }}>{PLAN[activeDay].name}</div>
            <div style={{ fontSize: 9, color: s.muted, letterSpacing: "0.05em" }}>{dayProgress}/{allExIds.length} LOGGED</div>
          </div>
          <button className="nav-btn" onClick={() => setActiveDay(Math.min(6, activeDay + 1))}
            style={{ flex: 1, background: "#161a18", border: "1px solid #2a3330", borderRadius: 10, padding: 10, color: s.muted, fontSize: 13 }}>Next →</button>
        </div>
      </div>
    </div>
  );
}
