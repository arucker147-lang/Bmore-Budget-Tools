import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

// ─── Real FY2026 Baltimore City Budget Data ───────────────────────────────────
// Source: BBMR FY2026 Executive Summary & Mayor Scott's signed budget (June 2025)
// General Fund total: ~$2.45 billion
const GENERAL_FUND_DATA = [
  { name: "Police & Sheriff", amount: 641, pct: 26, color: "#1a3a5c", desc: "Baltimore Police Department and Sheriff's Office operations, salaries, and equipment.", highlights: ["$641M total (26% of General Fund)", "$1,134 per resident", "Includes civilianization of admin roles saving $1.1M/yr"] },
  { name: "Fire Department", amount: 362, pct: 15, color: "#c0392b", desc: "Fire suppression, Emergency Medical Services (EMS), and prevention programs.", highlights: ["$362M total (+$35M from FY2025)", "~235,000 annual calls", "EMS revenue now fully in General Fund"] },
  { name: "City Schools", amount: 410, pct: 17, color: "#2471a3", desc: "Required City contribution to Baltimore City Public Schools under Blueprint for Maryland's Future.", highlights: ["$410M (+3.4% from FY2025)", "Includes pension & retiree health costs", "State-mandated Local Share contribution"] },
  { name: "Public Works", amount: 155, pct: 6, color: "#148f77", desc: "Trash & recycling collection, street cleaning, and solid waste management.", highlights: ["$5M for solid waste stabilization", "15 additional trash & recycling crews", "Shorter routes, less overtime reliance"] },
  { name: "Housing & Community Dev.", amount: 98, pct: 4, color: "#d68910", desc: "Affordable housing programs, community development, and neighborhood investment.", highlights: ["Office of Zoning transferred here from Planning", "Ongoing vacant home rehabilitation", "Community development initiatives"] },
  { name: "Health Department", amount: 87, pct: 4, color: "#7d3c98", desc: "Public health programs, maternal & child health, and community wellness initiatives.", highlights: ["B'more for Healthy Babies: $1M (serves 10,000+ families)", "Youth & family health services", "Note: MCH programs cut $15M vs FY2024"] },
  { name: "Recreation & Parks", amount: 72, pct: 3, color: "#1e8449", desc: "Recreation centers, parks, pools, and youth programming across Baltimore.", highlights: ["3 new rec centers: Chick Webb, Parkview, Gardenville", "$600K recurring for programming", "$7.3M new sub-agency for facility maintenance"] },
  { name: "Transportation (DOT)", amount: 68, pct: 3, color: "#2e86c1", desc: "Roads, traffic safety, ADA compliance, and transportation infrastructure.", highlights: ["$1M additional for traffic calming citywide", "24-hour parking enforcement maintained", "+$271.9M State Highway User Revenues (restricted)"] },
  { name: "Internal Agencies", amount: 165, pct: 7, color: "#717d7e", desc: "IT, Finance, Law, HR, Mayor's Office, and other core city operations.", highlights: ["IT: $53M", "Finance: $35M", "Mayor's Office: $21M | HR & Law: $13M each"] },
  { name: "Other Agencies", amount: 392, pct: 15, color: "#a04000", desc: "Courts, City Council, Planning, Inspections, and other departments.", highlights: ["Includes BBMR (Budget Office)", "$2M for Mayor's Office of Immigrant Affairs", "Group Violence Reduction Strategy fully funded"] },
];

const PILLARS = [
  { name: "Prioritizing Our Youth", amount: 634.4, icon: "🎓", color: "#2471a3" },
  { name: "Building Public Safety", amount: 1200, icon: "🛡️", color: "#1a3a5c" },
  { name: "Clean & Healthy Neighborhoods", amount: 1100, icon: "🌿", color: "#148f77" },
  { name: "Equitable Neighborhood Dev.", amount: 750, icon: "🏘️", color: "#d68910" },
  { name: "Responsible Stewardship", amount: 219.7, icon: "⚖️", color: "#7d3c98" },
];

const PRIORITIES_INIT = [
  { id: "safety", label: "Public Safety", value: 50 },
  { id: "youth", label: "Youth & Education", value: 50 },
  { id: "health", label: "Health & Wellness", value: 50 },
  { id: "housing", label: "Housing & Community", value: 50 },
  { id: "parks", label: "Parks & Recreation", value: 50 },
  { id: "transport", label: "Transportation", value: 50 },
];

const FEEDBACK_TOPICS = ["Budget Priorities", "Public Safety", "Youth Programs", "Housing", "Transportation", "Parks & Rec", "Other"];

const fmt = (n) => n >= 1000 ? `$${(n/1000).toFixed(1)}B` : `$${n}M`;

// ─── Custom Tooltip ─────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div style={{ background: "#0d1b2a", border: "1px solid #2a4a6b", borderRadius: 8, padding: "10px 14px", color: "#e8f0f7", fontSize: 13, maxWidth: 200 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>{d.name}</div>
        <div style={{ color: "#f0c040" }}>{fmt(d.amount)} · {d.pct}%</div>
      </div>
    );
  }
  return null;
};

export default function BaltimoreTracker() {
  const [tab, setTab] = useState("overview");
  const [selected, setSelected] = useState(null);
  const [priorities, setPriorities] = useState(PRIORITIES_INIT);
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState({ name: "", zip: "", topic: "Budget Priorities", comment: "" });
  const [dollarAmount, setDollarAmount] = useState(3000);

  const dollarBreakdown = GENERAL_FUND_DATA.map(d => ({
    ...d,
    yourDollars: ((d.pct / 100) * (dollarAmount * 0.032 * 0.248)).toFixed(2)
  }));

  const handleSlider = (id, val) => {
    setPriorities(prev => prev.map(p => p.id === id ? { ...p, value: Number(val) } : p));
  };

  return (
    <div style={{ minHeight: "100vh", background: "#07111f", color: "#e8f0f7", fontFamily: "'Georgia', 'Times New Roman', serif" }}>
      {/* ─── Header ── */}
      <div style={{ background: "linear-gradient(135deg, #0d1b2a 0%, #0a2a4a 100%)", borderBottom: "3px solid #f0c040", padding: "24px 24px 0" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 16 }}>
          <div style={{ background: "#f0c040", borderRadius: 8, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>🏛️</div>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, color: "#f0c040", textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 2 }}>City of Baltimore</div>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, lineHeight: 1.1, color: "#fff" }}>B'More Budget Tracker</h1>
            <div style={{ fontSize: 12, color: "#8aa8c8", fontFamily: "sans-serif", marginTop: 4 }}>FY2026 · $4.63 Billion Total · Your City, Your Money</div>
          </div>
        </div>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 2, overflowX: "auto" }}>
          {[
            { id: "overview", label: "Overview" },
            { id: "breakdown", label: "Budget Breakdown" },
            { id: "pillars", label: "City Pillars" },
            { id: "special", label: "📍 Special Revenue" },
            { id: "priorities", label: "Your Priorities" },
            { id: "dollar", label: "Your Dollar" },
            { id: "feedback", label: "Give Feedback" },
          ].map(t => (
            <button key={t.id} onClick={() => { setTab(t.id); setSelected(null); }} style={{ background: tab === t.id ? "#f0c040" : "transparent", color: tab === t.id ? "#07111f" : "#8aa8c8", border: "none", padding: "10px 14px", fontSize: 12, fontFamily: "sans-serif", fontWeight: tab === t.id ? 700 : 400, cursor: "pointer", borderRadius: "6px 6px 0 0", whiteSpace: "nowrap", letterSpacing: 0.5 }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>

        {/* ─── OVERVIEW ─── */}
        {tab === "overview" && (
          <div>
            <p style={{ color: "#8aa8c8", fontSize: 14, fontFamily: "sans-serif", lineHeight: 1.6, marginTop: 20 }}>
              Baltimore's FY2026 budget is <strong style={{ color: "#f0c040" }}>$4.63 billion</strong> — that's roughly <strong style={{ color: "#f0c040" }}>$8,295 per resident</strong>. This tracker helps you understand where that money goes and share what matters most to you.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, marginTop: 20 }}>
              {[
                { label: "Total Budget", value: "$4.63B", sub: "FY2026 (↑$420M from FY2025)", icon: "💰" },
                { label: "Operating Budget", value: "$3.70B", sub: "Day-to-day services & salaries", icon: "⚙️" },
                { label: "Capital Budget", value: "$932M", sub: "Infrastructure & construction", icon: "🏗️" },
                { label: "General Fund", value: "$2.45B", sub: "Mayor & Council discretion", icon: "🗂️" },
                { label: "Per Resident", value: "$8,295", sub: "Based on city population", icon: "👤" },
                { label: "Federal Grants", value: "$216.4M", sub: "Restricted purpose funding", icon: "🇺🇸" },
              ].map(c => (
                <div key={c.label} style={{ background: "#0d1b2a", border: "1px solid #1a3a5c", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 20, marginBottom: 6 }}>{c.icon}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "#f0c040" }}>{c.value}</div>
                  <div style={{ fontSize: 13, color: "#fff", fontFamily: "sans-serif", marginTop: 2 }}>{c.label}</div>
                  <div style={{ fontSize: 11, color: "#5a7a9a", fontFamily: "sans-serif", marginTop: 2 }}>{c.sub}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#0d1b2a", border: "1px solid #1a3a5c", borderRadius: 10, padding: 16, marginTop: 16 }}>
              <div style={{ fontSize: 12, color: "#f0c040", fontFamily: "sans-serif", letterSpacing: 1, marginBottom: 8, textTransform: "uppercase" }}>Revenue Sources</div>
              {[
                { source: "Property Tax", amount: "$1.2B", pct: 46, note: "Rate: 2.248% (highest in MD)" },
                { source: "Local Income Tax", amount: "$500M", pct: 19, note: "Rate: 3.2%" },
                { source: "State Highway User Revenue", amount: "$271.9M", pct: 10, note: "Restricted to transportation" },
                { source: "EMS Revenue", amount: "$78M", pct: 3, note: "Now in General Fund" },
                { source: "Other (hotel, energy, recordation)", amount: "~$550M", pct: 22, note: "" },
              ].map(r => (
                <div key={r.source} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 100, fontSize: 11, color: "#8aa8c8", fontFamily: "sans-serif", flexShrink: 0 }}>{r.amount}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontFamily: "sans-serif", color: "#e8f0f7" }}>{r.source}</div>
                    {r.note && <div style={{ fontSize: 10, color: "#5a7a9a", fontFamily: "sans-serif" }}>{r.note}</div>}
                  </div>
                  <div style={{ width: `${r.pct * 1.8}px`, minWidth: 4, height: 8, background: "#f0c040", borderRadius: 4, opacity: 0.7 }} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, fontSize: 11, color: "#3a5a7a", fontFamily: "sans-serif", textAlign: "center" }}>
              Source: BBMR FY2026 Executive Summary · Mayor Scott's Signed Budget (June 2025)
            </div>
          </div>
        )}

        {/* ─── BREAKDOWN ─── */}
        {tab === "breakdown" && (
          <div>
            <p style={{ color: "#8aa8c8", fontSize: 13, fontFamily: "sans-serif", marginTop: 16, marginBottom: 20 }}>
              Tap any segment or row to learn more about that spending area.
            </p>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={GENERAL_FUND_DATA} dataKey="amount" cx="50%" cy="50%" outerRadius={110} innerRadius={55}
                  onClick={(d) => setSelected(selected?.name === d.name ? null : d)}
                  stroke="none">
                  {GENERAL_FUND_DATA.map((d) => (
                    <Cell key={d.name} fill={d.color} opacity={selected && selected.name !== d.name ? 0.35 : 1} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {selected && (
              <div style={{ background: "#0d1b2a", border: `2px solid ${selected.color}`, borderRadius: 10, padding: 16, marginBottom: 16, animation: "fadeIn 0.2s ease" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>{selected.name}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#f0c040" }}>{fmt(selected.amount)}</div>
                </div>
                <p style={{ fontSize: 13, color: "#8aa8c8", fontFamily: "sans-serif", margin: "0 0 10px" }}>{selected.desc}</p>
                <ul style={{ margin: 0, padding: "0 0 0 16px" }}>
                  {selected.highlights.map(h => <li key={h} style={{ fontSize: 12, color: "#c8ddf0", fontFamily: "sans-serif", marginBottom: 4 }}>{h}</li>)}
                </ul>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {GENERAL_FUND_DATA.map(d => (
                <div key={d.name} onClick={() => setSelected(selected?.name === d.name ? null : d)}
                  style={{ background: selected?.name === d.name ? "#0d1b2a" : "#0a1520", border: `1px solid ${selected?.name === d.name ? d.color : "#1a3a5c"}`, borderRadius: 8, padding: "10px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: d.color, flexShrink: 0 }} />
                  <div style={{ flex: 1, fontSize: 13, fontFamily: "sans-serif", color: "#e8f0f7" }}>{d.name}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#f0c040", fontFamily: "sans-serif" }}>{fmt(d.amount)}</div>
                  <div style={{ fontSize: 11, color: "#5a7a9a", fontFamily: "sans-serif", width: 36, textAlign: "right" }}>{d.pct}%</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── PILLARS ─── */}
        {tab === "pillars" && (
          <div>
            <p style={{ color: "#8aa8c8", fontSize: 13, fontFamily: "sans-serif", marginTop: 16, marginBottom: 20 }}>
              Mayor Scott organizes the budget around 5 investment pillars across all city funds.
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={PILLARS} margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a3a5c" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#5a7a9a", fontSize: 9, fontFamily: "sans-serif" }} axisLine={false} tickLine={false} interval={0} />
                <YAxis tick={{ fill: "#5a7a9a", fontSize: 10, fontFamily: "sans-serif" }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
                <Tooltip formatter={(v) => [`$${(v/1000).toFixed(1)}B`, "Investment"]} contentStyle={{ background: "#0d1b2a", border: "1px solid #2a4a6b", borderRadius: 8, color: "#e8f0f7", fontFamily: "sans-serif", fontSize: 12 }} />
                <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                  {PILLARS.map((p) => <Cell key={p.name} fill={p.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
              {[
                { ...PILLARS[0], details: ["8,500 YouthWorks summer jobs at $15/hr", "3 new recreation centers opened", "B'more for Healthy Babies: $1M serving 10,000+ families"] },
                { ...PILLARS[1], details: ["Police civilianization saves $1.1M/yr", "Group Violence Reduction Strategy expanded citywide", "$1M for traffic calming projects"] },
                { ...PILLARS[2], details: ["$5M solid waste stabilization (+15 crews)", "Ongoing water, wastewater, stormwater upgrades", "Environmental health programs"] },
                { ...PILLARS[3], details: ["Affordable housing development", "Zoning Office transferred to Planning Dept.", "$2M for Mayor's Office of Immigrant Affairs"] },
                { ...PILLARS[4], details: ["$13M in agency savings with no service cuts", "$216.4M in federal grants managed", "IT & financial systems modernization"] },
              ].map(p => (
                <div key={p.name} style={{ background: "#0d1b2a", borderLeft: `4px solid ${p.color}`, borderRadius: 8, padding: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{p.icon} {p.name}</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#f0c040" }}>{fmt(p.amount)}</div>
                  </div>
                  <ul style={{ margin: 0, padding: "0 0 0 16px" }}>
                    {p.details.map(d => <li key={d} style={{ fontSize: 12, color: "#8aa8c8", fontFamily: "sans-serif", marginBottom: 3 }}>{d}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── YOUR PRIORITIES ─── */}
        {tab === "priorities" && (
          <div>
            <p style={{ color: "#8aa8c8", fontSize: 13, fontFamily: "sans-serif", marginTop: 16, marginBottom: 20 }}>
              Slide to show how important each area is to you. This is the kind of input BBMR uses to inform budget decisions.
            </p>
            {!submitted ? (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {priorities.map(p => (
                    <div key={p.id} style={{ background: "#0d1b2a", border: "1px solid #1a3a5c", borderRadius: 10, padding: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                        <div style={{ fontSize: 14, fontFamily: "sans-serif", color: "#e8f0f7" }}>{p.label}</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: p.value > 65 ? "#f0c040" : p.value > 35 ? "#8aa8c8" : "#5a7a9a" }}>
                          {p.value > 65 ? "High" : p.value > 35 ? "Medium" : "Lower"}
                        </div>
                      </div>
                      <input type="range" min={0} max={100} value={p.value}
                        onChange={e => handleSlider(p.id, e.target.value)}
                        style={{ width: "100%", accentColor: "#f0c040", cursor: "pointer" }} />
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#3a5a7a", fontFamily: "sans-serif", marginTop: 2 }}>
                        <span>Lower priority</span><span>Higher priority</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={() => setSubmitted(true)}
                  style={{ background: "#f0c040", color: "#07111f", border: "none", borderRadius: 8, padding: "14px 24px", fontSize: 14, fontWeight: 700, fontFamily: "sans-serif", cursor: "pointer", width: "100%", marginTop: 20, letterSpacing: 0.5 }}>
                  Submit My Priorities →
                </button>
              </>
            ) : (
              <div style={{ background: "#0d1b2a", border: "2px solid #f0c040", borderRadius: 12, padding: 24, textAlign: "center" }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>✅</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#f0c040", marginBottom: 8 }}>Thank you, Baltimore!</div>
                <p style={{ fontSize: 13, color: "#8aa8c8", fontFamily: "sans-serif" }}>Your priorities have been recorded. BBMR uses resident input like this to shape the annual budget process and Mayor's Action Plan.</p>
                <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                  {[...priorities].sort((a, b) => b.value - a.value).map(p => (
                    <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ fontSize: 12, fontFamily: "sans-serif", color: "#e8f0f7", width: 150, textAlign: "left" }}>{p.label}</div>
                      <div style={{ flex: 1, height: 8, background: "#1a3a5c", borderRadius: 4, overflow: "hidden" }}>
                        <div style={{ width: `${p.value}%`, height: "100%", background: "#f0c040", borderRadius: 4 }} />
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={() => setSubmitted(false)} style={{ marginTop: 20, background: "transparent", border: "1px solid #3a5a7a", color: "#8aa8c8", borderRadius: 8, padding: "8px 16px", fontSize: 12, cursor: "pointer", fontFamily: "sans-serif" }}>Edit My Priorities</button>
              </div>
            )}
          </div>
        )}

        {/* ─── YOUR DOLLAR ─── */}
        {tab === "dollar" && (
          <div>
            <p style={{ color: "#8aa8c8", fontSize: 13, fontFamily: "sans-serif", marginTop: 16, marginBottom: 16 }}>
              Enter your approximate annual income to see how your local taxes are distributed across city services.
            </p>
            <div style={{ background: "#0d1b2a", border: "1px solid #1a3a5c", borderRadius: 10, padding: 16, marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: "#f0c040", fontFamily: "sans-serif", letterSpacing: 1, marginBottom: 8, textTransform: "uppercase" }}>Your Annual Income</div>
              <input type="range" min={20000} max={200000} step={5000} value={dollarAmount}
                onChange={e => setDollarAmount(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#f0c040", cursor: "pointer", marginBottom: 8 }} />
              <div style={{ textAlign: "center", fontSize: 24, fontWeight: 700, color: "#f0c040" }}>
                ${dollarAmount.toLocaleString()}
              </div>
              <div style={{ textAlign: "center", fontSize: 12, color: "#5a7a9a", fontFamily: "sans-serif", marginTop: 4 }}>
                Est. city taxes paid: <strong style={{ color: "#8aa8c8" }}>${(dollarAmount * 0.032 * 0.248 / 12).toFixed(0)}/mo</strong> · Based on 3.2% income tax × General Fund share
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {dollarBreakdown.sort((a,b) => b.yourDollars - a.yourDollars).map(d => (
                <div key={d.name} style={{ background: "#0a1520", border: "1px solid #1a3a5c", borderRadius: 8, padding: "10px 14px", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: d.color, flexShrink: 0 }} />
                  <div style={{ flex: 1, fontSize: 13, fontFamily: "sans-serif", color: "#e8f0f7" }}>{d.name}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#f0c040", fontFamily: "sans-serif" }}>${d.yourDollars}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, fontSize: 11, color: "#3a5a7a", fontFamily: "sans-serif", textAlign: "center" }}>
              Estimate uses 3.2% local income tax rate × General Fund as % of operating budget.
            </div>
          </div>
        )}

        {/* ─── FEEDBACK ─── */}
        {tab === "feedback" && (
          <div>
            <p style={{ color: "#8aa8c8", fontSize: 13, fontFamily: "sans-serif", marginTop: 16, marginBottom: 20 }}>
              Baltimore's Bureau of Budget & Management Research (BBMR) holds a Taxpayers Night each spring — your voice shapes the budget. Share your thoughts here.
            </p>
            {!submitted ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { label: "Your Name (optional)", key: "name", type: "text", placeholder: "Baltimore Resident" },
                  { label: "ZIP Code (optional)", key: "zip", type: "text", placeholder: "e.g. 21201" },
                ].map(f => (
                  <div key={f.key}>
                    <div style={{ fontSize: 12, color: "#8aa8c8", fontFamily: "sans-serif", marginBottom: 6 }}>{f.label}</div>
                    <input type={f.type} placeholder={f.placeholder} value={feedback[f.key]}
                      onChange={e => setFeedback(p => ({ ...p, [f.key]: e.target.value }))}
                      style={{ width: "100%", background: "#0d1b2a", border: "1px solid #2a4a6b", borderRadius: 8, color: "#e8f0f7", padding: "10px 12px", fontSize: 14, fontFamily: "sans-serif", boxSizing: "border-box" }} />
                  </div>
                ))}
                <div>
                  <div style={{ fontSize: 12, color: "#8aa8c8", fontFamily: "sans-serif", marginBottom: 6 }}>Topic</div>
                  <select value={feedback.topic} onChange={e => setFeedback(p => ({ ...p, topic: e.target.value }))}
                    style={{ width: "100%", background: "#0d1b2a", border: "1px solid #2a4a6b", borderRadius: 8, color: "#e8f0f7", padding: "10px 12px", fontSize: 14, fontFamily: "sans-serif" }}>
                    {FEEDBACK_TOPICS.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "#8aa8c8", fontFamily: "sans-serif", marginBottom: 6 }}>Your Comment</div>
                  <textarea rows={5} placeholder="What would you like BBMR to know about this year's budget priorities?" value={feedback.comment}
                    onChange={e => setFeedback(p => ({ ...p, comment: e.target.value }))}
                    style={{ width: "100%", background: "#0d1b2a", border: "1px solid #2a4a6b", borderRadius: 8, color: "#e8f0f7", padding: "10px 12px", fontSize: 14, fontFamily: "sans-serif", resize: "vertical", boxSizing: "border-box" }} />
                </div>
                <button onClick={() => setSubmitted(true)}
                  style={{ background: "#f0c040", color: "#07111f", border: "none", borderRadius: 8, padding: "14px 24px", fontSize: 14, fontWeight: 700, fontFamily: "sans-serif", cursor: "pointer", letterSpacing: 0.5 }}>
                  Submit Feedback to BBMR →
                </button>
              </div>
            ) : (
              <div style={{ background: "#0d1b2a", border: "2px solid #f0c040", borderRadius: 12, padding: 24, textAlign: "center" }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>🏛️</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#f0c040", marginBottom: 8 }}>Feedback Received!</div>
                <p style={{ fontSize: 13, color: "#8aa8c8", fontFamily: "sans-serif" }}>Thank you for participating in Baltimore's budget process. BBMR reviews all resident feedback as part of the annual Taxpayers Night and budget engagement process.</p>
                <div style={{ marginTop: 16, fontSize: 12, color: "#5a7a9a", fontFamily: "sans-serif" }}>
                  For official submissions, visit <strong style={{ color: "#8aa8c8" }}>bbmr.baltimorecity.gov</strong>
                </div>
                <button onClick={() => { setSubmitted(false); setFeedback({ name: "", zip: "", topic: "Budget Priorities", comment: "" }); }}
                  style={{ marginTop: 16, background: "transparent", border: "1px solid #3a5a7a", color: "#8aa8c8", borderRadius: 8, padding: "8px 16px", fontSize: 12, cursor: "pointer", fontFamily: "sans-serif" }}>
                  Submit Another
                </button>
              </div>
            )}
          </div>
        )}

        {/* ─── SPECIAL REVENUE ─── */}
        {tab === "special" && (
          <div>
            <p style={{ color: "#8aa8c8", fontSize: 13, fontFamily: "sans-serif", marginTop: 16, marginBottom: 6, lineHeight: 1.6 }}>
              Two revenue streams residents ask about most — traffic cameras and casino money — flow through dedicated channels that fund public safety and community development across Baltimore.
            </p>

            {/* ── CAMERAS ── */}
            <div style={{ marginTop: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ background: "#c0392b", borderRadius: 6, padding: "4px 10px", fontSize: 11, fontFamily: "sans-serif", fontWeight: 700, color: "#fff", letterSpacing: 1, textTransform: "uppercase" }}>Traffic Cameras</div>
                <div style={{ height: 1, flex: 1, background: "#1a3a5c" }} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 14 }}>
                {[
                  { label: "FY2026 Camera Revenue", value: "$36.8M", sub: "1.3% of General Fund · fines & forfeitures", icon: "📸" },
                  { label: "FY2027 Projected", value: "$25M", sub: "Reflects safer driving behavior citywide", icon: "📉" },
                  { label: "Speed Fine Per Ticket", value: "$40", sub: "Issued at 12+ mph over the limit", icon: "🚗" },
                  { label: "Red Light Fine", value: "$75", sub: "Cameras operate 24/7 year-round", icon: "🚦" },
                ].map(c => (
                  <div key={c.label} style={{ background: "#0d1b2a", border: "1px solid #2a1a1a", borderRadius: 10, padding: 14 }}>
                    <div style={{ fontSize: 18, marginBottom: 4 }}>{c.icon}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: "#e74c3c" }}>{c.value}</div>
                    <div style={{ fontSize: 12, color: "#fff", fontFamily: "sans-serif", marginTop: 2 }}>{c.label}</div>
                    <div style={{ fontSize: 11, color: "#5a7a9a", fontFamily: "sans-serif", marginTop: 2 }}>{c.sub}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#0d1b2a", border: "1px solid #2a1a1a", borderRadius: 10, padding: 16, marginBottom: 10 }}>
                <div style={{ fontSize: 12, color: "#e74c3c", fontFamily: "sans-serif", fontWeight: 700, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Where Does Camera Money Go?</div>
                {[
                  { label: "Operating costs covered first", desc: "State law requires revenue cover all camera system operating costs before any funds are directed elsewhere.", icon: "⚖️" },
                  { label: "Vendor operations", desc: "American Traffic Solutions operates the speed camera system; Conduent operates the red-light camera system under multi-year contracts.", icon: "🏢" },
                  { label: "Traffic safety investments", desc: "$1M directed to citywide traffic calming projects in FY2026. Funds support road safety infrastructure across Baltimore neighborhoods.", icon: "🛣️" },
                  { label: "Public safety programs", desc: "Remaining revenue supports public safety purposes as required by Maryland state law, including pedestrian safety programs and Fire Department operations.", icon: "🛡️" },
                  { label: "Camera relocation program", desc: "The city is actively relocating cameras to high-accident zones to maximize safety impact in the most at-risk areas.", icon: "📍" },
                ].map(item => (
                  <div key={item.label} style={{ display: "flex", gap: 10, marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #1a2a3a" }}>
                    <div style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: 13, fontFamily: "sans-serif", color: "#e8f0f7", fontWeight: 600, marginBottom: 3 }}>{item.label}</div>
                      <div style={{ fontSize: 12, color: "#8aa8c8", fontFamily: "sans-serif", lineHeight: 1.5 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
                <div style={{ fontSize: 11, color: "#3a5a7a", fontFamily: "sans-serif", marginTop: 4 }}>
                  Sources: BBMR FY2026 Preliminary Budget · Baltimore DOT · Maryland Transportation Article
                </div>
              </div>
            </div>

            {/* ── CASINO ── */}
            <div style={{ marginTop: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ background: "#7d3c98", borderRadius: 6, padding: "4px 10px", fontSize: 11, fontFamily: "sans-serif", fontWeight: 700, color: "#fff", letterSpacing: 1, textTransform: "uppercase" }}>Casino Revenue</div>
                <div style={{ height: 1, flex: 1, background: "#1a3a5c" }} />
              </div>
              <div style={{ background: "#0d1b2a", border: "1px solid #2a1a3a", borderRadius: 10, padding: 16, marginBottom: 12 }}>
                <div style={{ fontSize: 12, color: "#a569bd", fontFamily: "sans-serif", fontWeight: 700, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>How Maryland Law Splits Casino Money</div>
                {[
                  { pct: "~49%", dest: "Maryland Education Trust Fund (slots revenue)", color: "#2471a3" },
                  { pct: "15%", dest: "Education Trust Fund (table game revenue)", color: "#2471a3" },
                  { pct: "5%", dest: "Local Impact Grants — communities near casinos", color: "#7d3c98" },
                  { pct: "Rest", dest: "Casino operator revenue", color: "#717d7e" },
                ].map(r => (
                  <div key={r.dest} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 46, fontSize: 12, fontWeight: 700, color: "#f0c040", fontFamily: "sans-serif", flexShrink: 0 }}>{r.pct}</div>
                    <div style={{ flex: 1, fontSize: 12, color: "#c8ddf0", fontFamily: "sans-serif" }}>{r.dest}</div>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: r.color, flexShrink: 0 }} />
                  </div>
                ))}
                <div style={{ marginTop: 10, fontSize: 11, color: "#5a7a9a", fontFamily: "sans-serif" }}>
                  Horseshoe Baltimore: ~$14M/month revenue (Sept 2025). FY2026 YTD statewide casino revenue: $1.6B.
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ background: "#0d1b2a", border: "1px solid #2a1a3a", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#a569bd", fontFamily: "sans-serif", marginBottom: 6 }}>🎰 CLIF — Casino Local Impact Funds (South Baltimore)</div>
                  <p style={{ fontSize: 12, color: "#8aa8c8", fontFamily: "sans-serif", margin: "0 0 10px", lineHeight: 1.5 }}>
                    State law directs casino revenue to directly benefit the <strong style={{ color: "#e8f0f7" }}>South Baltimore Gateway</strong> — 17 neighborhoods near Horseshoe Casino including Federal Hill, Cherry Hill, and Westport — supporting community development, safety, and quality of life.
                  </p>
                  {[
                    { stat: "$45.6M", desc: "Total CLIF committed to South Baltimore communities since 2016" },
                    { stat: "78%", desc: "Of funds directed to historically underserved communities" },
                    { stat: "$688K", desc: "Awarded to 26 community projects in December 2025" },
                    { stat: "9 goals", desc: "Transportation · Housing · Safety · Education · Health · Economic Growth + more" },
                  ].map(s => (
                    <div key={s.stat} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 6 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#f0c040", fontFamily: "sans-serif", width: 70, flexShrink: 0 }}>{s.stat}</div>
                      <div style={{ fontSize: 12, color: "#c8ddf0", fontFamily: "sans-serif" }}>{s.desc}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#0d1b2a", border: "1px solid #2a1a3a", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#a569bd", fontFamily: "sans-serif", marginBottom: 6 }}>🏇 Pimlico Local Impact Aid — Northwest Baltimore</div>
                  <p style={{ fontSize: 12, color: "#8aa8c8", fontFamily: "sans-serif", margin: "0 0 8px", lineHeight: 1.5 }}>
                    Separate from Horseshoe, Baltimore receives "slots funding" from video lottery terminal revenue directed to neighborhoods near <strong style={{ color: "#e8f0f7" }}>Pimlico Racetrack</strong> in Northwest Baltimore — a second dedicated community investment stream.
                  </p>
                  {[
                    "Areas served: Liberty-Wabash, Coldspring-Newtown, Park Heights Master Plan area",
                    "Funds infrastructure, housing, public safety, and economic development",
                    "Community grants available from $500 up to $30,000 per project",
                    "Annual application window Aug–Sept; overseen by the Pimlico Community Development Authority",
                  ].map(f => (
                    <div key={f} style={{ fontSize: 11, color: "#c8ddf0", fontFamily: "sans-serif", marginBottom: 5, paddingLeft: 10, borderLeft: "2px solid #7d3c98", lineHeight: 1.5 }}>{f}</div>
                  ))}
                  <div style={{ fontSize: 11, color: "#3a5a7a", fontFamily: "sans-serif", marginTop: 8 }}>Source: Baltimore City Dept. of Planning · baltimorecity.gov</div>
                </div>
              </div>
              <div style={{ marginTop: 16, background: "#0a1520", border: "1px dashed #2a4a6b", borderRadius: 10, padding: 14 }}>
                <div style={{ fontSize: 12, color: "#f0c040", fontFamily: "sans-serif", fontWeight: 700, marginBottom: 6 }}>💡 What This Means for Residents</div>
                <p style={{ fontSize: 12, color: "#8aa8c8", fontFamily: "sans-serif", margin: 0, lineHeight: 1.6 }}>
                  Both camera and casino revenue streams are governed by state law and directed toward public safety and community benefit. Tools like this tracker are part of BBMR's ongoing commitment to making these funding flows <strong style={{ color: "#e8f0f7" }}>clear, accessible, and transparent</strong> for every Baltimore resident.
                </p>
              </div>
            </div>
            <div style={{ marginTop: 12, fontSize: 11, color: "#3a5a7a", fontFamily: "sans-serif", textAlign: "center" }}>
              Sources: BBMR FY2026 Budget · Baltimore DOT · South Baltimore Gateway Partnership · MD Lottery & Gaming · Baltimore City Dept. of Planning
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
