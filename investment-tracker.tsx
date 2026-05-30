import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from "recharts";

const CATEGORIES = {
  "Recreation":          { color: "#2ecc71", icon: "🏃" },
  "Housing":             { color: "#e67e22", icon: "🏠" },
  "Transportation":      { color: "#3498db", icon: "🚗" },
  "Economic Dev.":       { color: "#f0c040", icon: "📈" },
  "Parks & Green Space": { color: "#1abc9c", icon: "🌿" },
  "Public Facilities":   { color: "#9b59b6", icon: "🏛️" },
  "Public Safety":       { color: "#e74c3c", icon: "🛡️" },
};

const DISTRICTS = {
  1:  {
    member: "Mark Parker",
    area: "SE Baltimore",
    projects: [
      { name: "Harbor Point Mixed-Use Development",           cat: "Economic Dev.",       status: "Active",      note: "Waterfront mixed-use, 2.5mi of restored waterfront" },
      { name: "Patterson Park Restoration",                  cat: "Parks & Green Space", status: "Active",      note: "Park improvements and green space" },
      { name: "Highlandtown Streetscape Improvements",       cat: "Transportation",      status: "Active",      note: "Sidewalk & streetscape along Highlandtown corridors" },
      { name: "Crown Cork & Seal Site Rehab, Eastern Ave",   cat: "Housing",             status: "Active",      note: "SE CDC mixed-use artist live/work rehabilitation" },
      { name: "Fells Point / Canton Traffic Calming",        cat: "Transportation",      status: "Active",      note: "Citywide $1M traffic calming — SE corridors" },
    ]
  },
  2:  {
    member: "Danielle McCray",
    area: "NE Baltimore",
    projects: [
      { name: "Gardenville Recreation Center",               cat: "Recreation",          status: "Opening 2026", note: "New facility at 4517 Hazelwood Ave, ARPA-funded" },
      { name: "Belair-Edison Vacant Property Rehab",         cat: "Housing",             status: "Active",      note: "Part of citywide Vacants Reinvestment Initiative" },
      { name: "Armistead Gardens Park Improvements",         cat: "Parks & Green Space", status: "Active",      note: "Park upgrades and green space" },
      { name: "Frankford Road Resurfacing & ADA Compliance", cat: "Transportation",      status: "Active",      note: "Road resurfacing and accessibility improvements" },
      { name: "Harford Road Library Branch Upgrades",        cat: "Public Facilities",   status: "Active",      note: "HVAC and facility improvements" },
    ]
  },
  3:  {
    member: "Ryan Dorsey",
    area: "NE Baltimore",
    projects: [
      { name: "Lauraville Traffic Calming & Pedestrian Safety", cat: "Transportation",   status: "Active",      note: "Pedestrian safety improvements" },
      { name: "Northwood Shopping Center Redevelopment",     cat: "Economic Dev.",       status: "Active",      note: "Commercial corridor revitalization" },
      { name: "Morgan Park Green Infrastructure",            cat: "Parks & Green Space", status: "Active",      note: "Green infrastructure investment" },
      { name: "Hamilton Hills Road Resurfacing",             cat: "Transportation",      status: "Active",      note: "Road resurfacing and improvements" },
      { name: "Original Northwood Neighborhood Investment",  cat: "Housing",             status: "Active",      note: "Housing investment and stabilization" },
    ]
  },
  4:  {
    member: "Mark Conway",
    area: "N Baltimore",
    projects: [
      { name: "Govans Library Branch HVAC Upgrades",         cat: "Public Facilities",   status: "Active",      note: "Confirmed in State of the City 2026 address" },
      { name: "York Road Corridor Streetscape",              cat: "Transportation",      status: "Active",      note: "Streetscape investment along York Road" },
      { name: "Northern CAP Center Upgrades",                cat: "Public Facilities",   status: "Active",      note: "Confirmed in State of the City 2026 address" },
      { name: "Lake Evesham Park Improvements",              cat: "Parks & Green Space", status: "Active",      note: "Park upgrades and green space" },
      { name: "Roland Park Road Resurfacing",                cat: "Transportation",      status: "Active",      note: "Road resurfacing" },
    ]
  },
  5:  {
    member: "Isaac Schleifer",
    area: "NW Baltimore",
    projects: [
      { name: "Pimlico Racetrack New Facility",              cat: "Economic Dev.",       status: "Active",      note: "New turf/dirt tracks & multi-use event center, state/city partnership" },
      { name: "Park Heights Master Plan Revitalization",     cat: "Housing",             status: "Active",      note: "Comprehensive neighborhood revitalization" },
      { name: "New Enoch Pratt Library — Park Heights",      cat: "Public Facilities",   status: "Active",      note: "New library branch, private funds committed per CIP FY25-30" },
      { name: "Druid Hill Park Lake Drive Complete Streets", cat: "Transportation",      status: "Active",      note: "$6M grant, 2700 Madison Ave — per CIP FY25-30 report" },
      { name: "Park Heights Green Infrastructure",           cat: "Parks & Green Space", status: "Active",      note: "Green space investments" },
    ]
  },
  6:  {
    member: "Sharon Green Middleton",
    area: "NW Baltimore",
    projects: [
      { name: "West North Ave Development Authority",        cat: "Economic Dev.",       status: "Active",      note: "$20M investment — confirmed Gov. Moore FY2026 budget" },
      { name: "Forest Park Rec Center Programming",          cat: "Recreation",          status: "Active",      note: "Programming & maintenance investment" },
      { name: "West Arlington Road Resurfacing",             cat: "Transportation",      status: "Active",      note: "Road resurfacing" },
      { name: "Ashburton Housing Rehabilitation",            cat: "Housing",             status: "Active",      note: "Housing rehab and stabilization" },
      { name: "Windsor Hills Park Upgrades",                 cat: "Parks & Green Space", status: "Active",      note: "Park improvements" },
    ]
  },
  7:  {
    member: "James Torrence",
    area: "W Baltimore",
    projects: [
      { name: "Parkview Recreation Center",                  cat: "Recreation",          status: "Opened May 2026", note: "$14M new facility at 2235 N. Fulton Ave, Penn North. CDBG + state funded." },
      { name: "Sandtown-Winchester Vacant Property Rehab",   cat: "Housing",             status: "Active",      note: "Part of ReBuild Metro / Vacants Initiative" },
      { name: "Penn North Workforce Development Center",     cat: "Economic Dev.",       status: "Active",      note: "Community & workforce development investment" },
      { name: "Mondawmin Transit Access Improvements",       cat: "Transportation",      status: "Active",      note: "Transit access & connectivity" },
      { name: "Reservoir Hill Park & Green Space",           cat: "Parks & Green Space", status: "Active",      note: "Park and green space improvements" },
    ]
  },
  8:  {
    member: "Paris Gray",
    area: "SW Baltimore",
    projects: [
      { name: "Gwynns Falls Trail Improvements",             cat: "Parks & Green Space", status: "Active",      note: "Trail improvements and expansion" },
      { name: "Edmondson Village Housing Rehabilitation",    cat: "Housing",             status: "Active",      note: "Vacant property rehabilitation" },
      { name: "Beechfield Rec Center Capital Improvements",  cat: "Recreation",          status: "Active",      note: "Capital improvements to existing facility" },
      { name: "Edmondson Avenue Corridor Safety",            cat: "Transportation",      status: "Active",      note: "Safety improvements along Edmondson Ave" },
      { name: "Rognel Heights Vacant Property Stabilization",cat: "Housing",             status: "Active",      note: "Vacant stabilization investment" },
    ]
  },
  9:  {
    member: "John T. Bullock",
    area: "W/SW Baltimore",
    projects: [
      { name: "Poppleton Mixed-Income Redevelopment",        cat: "Housing",             status: "Active",      note: "Mixed-income housing redevelopment, ongoing" },
      { name: "Pigtown / Washington Village Streetscape",    cat: "Transportation",      status: "Active",      note: "Streetscape improvements" },
      { name: "Upton Boxing Center Capital Improvements",    cat: "Recreation",          status: "Active",      note: "Capital investment in existing facility" },
      { name: "Harlem Park Vacant Property Rehab",           cat: "Housing",             status: "Active",      note: "Vacants Initiative investment" },
      { name: "Union Square Sidewalk & ADA Improvements",   cat: "Transportation",      status: "Active",      note: "Accessibility and sidewalk upgrades" },
    ]
  },
  10: {
    member: "Phylicia Porter",
    area: "S Baltimore",
    projects: [
      { name: "Congressman Elijah Cummings Recreation Center",cat: "Recreation",         status: "Under Construction", note: "Brand new facility replacing Curtis Bay Rec Center. Groundbreaking May 2025." },
      { name: "Middle Branch Fitness & Wellness Center",     cat: "Recreation",          status: "Active",      note: "Fitness and wellness facility" },
      { name: "Westport Waterfront Development",             cat: "Economic Dev.",       status: "Active",      note: "Waterfront mixed-use development" },
      { name: "Brooklyn Park & Green Space Improvements",    cat: "Parks & Green Space", status: "Active",      note: "Park improvements" },
      { name: "Cherry Hill Affordable Housing Investment",   cat: "Housing",             status: "Active",      note: "Affordable housing investment" },
    ]
  },
  11: {
    member: "Zac Blanchard",
    area: "Central / S Baltimore",
    projects: [
      { name: "Harborplace Redevelopment",                   cat: "Economic Dev.",       status: "Groundbreaking Fall 2026", note: "Voters approved Nov 2024. Once-in-a-generation waterfront redevelopment." },
      { name: "Locust Point Streetscape Improvements",       cat: "Transportation",      status: "Active",      note: "Streetscape investment" },
      { name: "Mount Vernon Cultural District Investment",   cat: "Economic Dev.",       status: "Active",      note: "Cultural district investment" },
      { name: "Sharp-Leadenhall Pedestrian Safety",          cat: "Transportation",      status: "Active",      note: "Pedestrian safety improvements" },
      { name: "Federal Hill Park Improvements",              cat: "Parks & Green Space", status: "Active",      note: "Park upgrades" },
    ]
  },
  12: {
    member: "Jermaine Jones",
    area: "Central / E Baltimore",
    projects: [
      { name: "Chick Webb Memorial Recreation Center",       cat: "Recreation",          status: "Reopened Apr 2026", note: "$17.5M renovation at 1401 E. Monument St., East Baltimore/Oldtown. Confirmed District 12 by Council Member Jones." },
      { name: "Eager Park Mixed-Use Development",            cat: "Housing",             status: "Active",      note: "JHU partnership, 1,000+ residents, 240+ homes, 530+ rental units" },
      { name: "Greenmount West Housing Rehabilitation",      cat: "Housing",             status: "Active",      note: "Housing rehab investment" },
      { name: "Charles Village Streetscape",                 cat: "Transportation",      status: "Active",      note: "Streetscape improvements" },
      { name: "Johnston Square Vacant Property Rehab",       cat: "Housing",             status: "Active",      note: "Vacants Initiative" },
    ]
  },
  13: {
    member: "Antonio Glover",
    area: "E Baltimore",
    projects: [
      { name: "Bocek Gymnasium Addition",                    cat: "Recreation",          status: "Under Construction", note: "3000 E. Baltimore St area, East Baltimore. Under construction per BCRP/DPW." },
      { name: "McElderry Park Rec Center Improvements",      cat: "Recreation",          status: "Active",      note: "Capital improvements" },
      { name: "Patterson Park North Road Resurfacing",       cat: "Transportation",      status: "Active",      note: "Road resurfacing" },
      { name: "Milton-Montford Housing Rehabilitation",      cat: "Housing",             status: "Active",      note: "Housing rehab and stabilization" },
      { name: "Madison-Eastend Sidewalk & Infrastructure",   cat: "Transportation",      status: "Active",      note: "Sidewalk and ADA improvements" },
    ]
  },
  14: {
    member: "Odette Ramos",
    area: "N / Central Baltimore",
    projects: [
      { name: "Waverly Streetscape & Traffic Improvements",  cat: "Transportation",      status: "Active",      note: "Streetscape and traffic calming" },
      { name: "JHU / Charles Village Redevelopment",         cat: "Economic Dev.",       status: "Active",      note: "JHU capital investment near Homewood campus" },
      { name: "Ednor Gardens Park Improvements",             cat: "Parks & Green Space", status: "Active",      note: "Park upgrades and green space" },
      { name: "Abell Neighborhood Housing Investment",       cat: "Housing",             status: "Active",      note: "Housing investment and stabilization" },
      { name: "Indiana Ave Park New Playground",             cat: "Parks & Green Space", status: "Active",      note: "Confirmed in State of the City 2026 address" },
    ]
  },
};

const STATUS_COLOR = {
  "Active":                "#3498db",
  "Opening 2026":          "#2ecc71",
  "Opened May 2026":       "#2ecc71",
  "Reopened Apr 2026":     "#2ecc71",
  "Under Construction":    "#f0c040",
  "Groundbreaking Fall 2026": "#e67e22",
};

const DISTRICT_COLORS = [
  "#e74c3c","#e67e22","#f0c040","#2ecc71","#1abc9c",
  "#3498db","#2980b9","#9b59b6","#8e44ad","#c0392b",
  "#e91e8c","#d35400","#27ae60","#16a085"
];

const s = {
  bg:"#06101a", card:"#0d1b2a", border:"#1a3a5c",
  gold:"#f0c040", muted:"#8aa8c8", dim:"#3a5a7a",
  text:"#e8f0f7", font:"sans-serif"
};

export default function InvestmentTracker() {
  const [view, setView]         = useState("overview"); // overview | district
  const [selected, setSelected] = useState(1);
  const [filterCat, setFilterCat] = useState("All");

  // ── Build overview bar data ──────────────────────────────────────────────
  const overviewData = Object.entries(DISTRICTS).map(([num, d]) => ({
    district: `D${num}`,
    count: d.projects.length,
    color: DISTRICT_COLORS[Number(num) - 1],
  }));

  // ── Build category summary for selected district ─────────────────────────
  const districtProjects = DISTRICTS[selected].projects;
  const filtered = filterCat === "All" ? districtProjects : districtProjects.filter(p => p.cat === filterCat);

  const catCounts = {};
  districtProjects.forEach(p => {
    catCounts[p.cat] = (catCounts[p.cat] || 0) + 1;
  });
  const pieData = Object.entries(catCounts).map(([name, value]) => ({
    name, value, color: CATEGORIES[name]?.color || "#888"
  }));

  // ── Citywide category totals ─────────────────────────────────────────────
  const citywideCats = {};
  Object.values(DISTRICTS).forEach(d => {
    d.projects.forEach(p => {
      citywideCats[p.cat] = (citywideCats[p.cat] || 0) + 1;
    });
  });
  const cityBarData = Object.entries(citywideCats)
    .map(([name, count]) => ({ name: name.replace(" & Green Space",""), count, color: CATEGORIES[name]?.color || "#888" }))
    .sort((a,b) => b.count - a.count);

  const totalProjects = Object.values(DISTRICTS).reduce((s, d) => s + d.projects.length, 0);

  return (
    <div style={{ minHeight:"100vh", background:s.bg, color:s.text, fontFamily:s.font }}>

      {/* ── HEADER ── */}
      <div style={{ background:"linear-gradient(135deg,#0d1b2a,#0a2a4a)", borderBottom:`3px solid ${s.gold}`, padding:"20px 20px 0" }}>
        <div style={{ display:"flex", alignItems:"flex-start", gap:12, marginBottom:16 }}>
          <div style={{ background:s.gold, borderRadius:8, width:44, height:44, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>🏗️</div>
          <div>
            <div style={{ fontSize:10, letterSpacing:3, color:s.gold, textTransform:"uppercase", marginBottom:2 }}>City of Baltimore · BBMR</div>
            <h1 style={{ margin:0, fontSize:22, fontWeight:800, color:"#fff", lineHeight:1.1 }}>Investment Tracker</h1>
            <div style={{ fontSize:11, color:s.muted, marginTop:3 }}>Active city-funded projects by council district · FY2025–2026</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:2 }}>
          {["overview","district"].map(v => (
            <button key={v} onClick={() => setView(v)}
              style={{ background:view===v ? s.gold : "transparent", color:view===v ? "#06101a" : s.muted, border:"none", padding:"9px 16px", fontSize:12, fontFamily:s.font, fontWeight:view===v ? 700 : 400, cursor:"pointer", borderRadius:"6px 6px 0 0", textTransform:"capitalize" }}>
              {v === "overview" ? "🗺 Citywide Overview" : "📍 By District"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding:18, maxWidth:680, margin:"0 auto" }}>

        {/* ══ OVERVIEW ══════════════════════════════════════════════════════ */}
        {view === "overview" && (
          <div>
            {/* Top stats */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginTop:18, marginBottom:18 }}>
              {[
                { val: totalProjects, label:"Total Projects", icon:"📋" },
                { val: "14",          label:"Districts Active", icon:"📍" },
                { val: Object.keys(CATEGORIES).length, label:"Investment Categories", icon:"🏷️" },
              ].map(c => (
                <div key={c.label} style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:10, padding:14, textAlign:"center" }}>
                  <div style={{ fontSize:20, marginBottom:4 }}>{c.icon}</div>
                  <div style={{ fontSize:24, fontWeight:800, color:s.gold }}>{c.val}</div>
                  <div style={{ fontSize:11, color:s.muted, marginTop:2 }}>{c.label}</div>
                </div>
              ))}
            </div>

            {/* Projects per district bar chart */}
            <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16, marginBottom:16 }}>
              <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:4 }}>Projects Per District</div>
              <div style={{ fontSize:11, color:s.dim, marginBottom:12 }}>Tap a bar to explore that district's investments</div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={overviewData} margin={{ top:4, right:4, left:-28, bottom:4 }}
                  onClick={d => { if (d?.activePayload) { setSelected(Number(d.activePayload[0].payload.district.replace("D",""))); setView("district"); } }}>
                  <XAxis dataKey="district" tick={{ fill:s.muted, fontSize:10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill:s.muted, fontSize:10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:8, color:s.text, fontSize:12 }}
                    formatter={(v) => [`${v} projects`, "Investments"]} />
                  <Bar dataKey="count" radius={[5,5,0,0]} maxBarSize={36} cursor="pointer">
                    {overviewData.map((d,i) => <Cell key={i} fill={d.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Citywide by category */}
            <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16, marginBottom:16 }}>
              <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:12 }}>Investments by Category — Citywide</div>
              {cityBarData.map(c => (
                <div key={c.name} style={{ marginBottom:10 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                    <div style={{ fontSize:12, color:s.text }}>{CATEGORIES[Object.keys(CATEGORIES).find(k => k.replace(" & Green Space","") === c.name)]?.icon || "•"} {c.name}</div>
                    <div style={{ fontSize:12, fontWeight:700, color:c.color }}>{c.count} projects</div>
                  </div>
                  <div style={{ height:8, background:s.border, borderRadius:6, overflow:"hidden" }}>
                    <div style={{ width:`${(c.count/totalProjects)*100*2.5}%`, maxWidth:"100%", height:"100%", background:c.color, borderRadius:6 }} />
                  </div>
                </div>
              ))}
            </div>

            {/* District quick-select grid */}
            <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16 }}>
              <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:12 }}>Jump to a District</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:6 }}>
                {Object.entries(DISTRICTS).map(([num, d]) => (
                  <div key={num} onClick={() => { setSelected(Number(num)); setView("district"); }}
                    style={{ background:DISTRICT_COLORS[Number(num)-1], borderRadius:8, padding:"8px 4px", cursor:"pointer", textAlign:"center" }}>
                    <div style={{ fontSize:12, fontWeight:800, color:"#fff" }}>D{num}</div>
                    <div style={{ fontSize:9, color:"rgba(255,255,255,0.8)", marginTop:2 }}>{d.projects.length}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize:10, color:s.dim, textAlign:"center", marginTop:8 }}>Number = active projects in that district</div>
            </div>
          </div>
        )}

        {/* ══ DISTRICT VIEW ═════════════════════════════════════════════════ */}
        {view === "district" && (
          <div>
            {/* District selector */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:5, marginTop:16, marginBottom:14 }}>
              {Object.keys(DISTRICTS).map(num => (
                <div key={num} onClick={() => { setSelected(Number(num)); setFilterCat("All"); }}
                  style={{ background:selected===Number(num) ? DISTRICT_COLORS[Number(num)-1] : s.card, border:`2px solid ${selected===Number(num) ? DISTRICT_COLORS[Number(num)-1] : s.border}`, borderRadius:8, padding:"7px 4px", cursor:"pointer", textAlign:"center", fontSize:12, fontWeight:700, color:selected===Number(num) ? "#fff" : s.muted }}>
                  D{num}
                </div>
              ))}
            </div>

            {/* District header */}
            <div style={{ background:s.card, borderLeft:`4px solid ${DISTRICT_COLORS[selected-1]}`, borderRadius:10, padding:16, marginBottom:14 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div>
                  <div style={{ fontSize:16, fontWeight:800 }}>District {selected}</div>
                  <div style={{ fontSize:12, color:s.muted, marginTop:2 }}>{DISTRICTS[selected].member}</div>
                  <div style={{ fontSize:11, color:s.dim, marginTop:2 }}>{DISTRICTS[selected].area}</div>
                </div>
                <div style={{ background:DISTRICT_COLORS[selected-1], borderRadius:8, padding:"6px 12px", textAlign:"center" }}>
                  <div style={{ fontSize:20, fontWeight:800, color:"#fff" }}>{districtProjects.length}</div>
                  <div style={{ fontSize:9, color:"rgba(255,255,255,0.8)" }}>projects</div>
                </div>
              </div>
            </div>

            {/* Category breakdown pie-style bars */}
            <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16, marginBottom:14 }}>
              <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:12 }}>Investment Breakdown by Category</div>
              {pieData.map(p => (
                <div key={p.name} onClick={() => setFilterCat(filterCat === p.name ? "All" : p.name)}
                  style={{ marginBottom:10, cursor:"pointer", opacity: filterCat !== "All" && filterCat !== p.name ? 0.4 : 1, transition:"opacity 0.2s" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                      <span style={{ fontSize:14 }}>{CATEGORIES[p.name]?.icon}</span>
                      <span style={{ fontSize:12, color:s.text, fontWeight: filterCat === p.name ? 700 : 400 }}>{p.name}</span>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <span style={{ fontSize:12, fontWeight:700, color:p.color }}>{p.value} project{p.value > 1 ? "s" : ""}</span>
                      <div style={{ width:8, height:8, borderRadius:"50%", background: filterCat === p.name ? s.gold : p.color }} />
                    </div>
                  </div>
                  <div style={{ height:8, background:s.border, borderRadius:6, overflow:"hidden" }}>
                    <div style={{ width:`${(p.value/districtProjects.length)*100}%`, height:"100%", background:p.color, borderRadius:6 }} />
                  </div>
                </div>
              ))}
              {filterCat !== "All" && (
                <button onClick={() => setFilterCat("All")} style={{ background:"transparent", border:`1px solid ${s.border}`, color:s.muted, borderRadius:6, padding:"5px 12px", fontSize:11, cursor:"pointer", marginTop:4, fontFamily:s.font }}>
                  Show All Categories
                </button>
              )}
            </div>

            {/* Project list */}
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:16 }}>
              {filtered.map((p, i) => (
                <div key={i} style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:10, padding:14 }}>
                  <div style={{ display:"flex", alignItems:"flex-start", gap:10 }}>
                    <div style={{ fontSize:20, flexShrink:0, marginTop:1 }}>{CATEGORIES[p.cat]?.icon}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13, fontWeight:700, color:s.text, marginBottom:4 }}>{p.name}</div>
                      <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:6 }}>
                        <span style={{ background:CATEGORIES[p.cat]?.color + "22", color:CATEGORIES[p.cat]?.color, border:`1px solid ${CATEGORIES[p.cat]?.color}44`, borderRadius:20, padding:"2px 8px", fontSize:10, fontWeight:600 }}>
                          {p.cat}
                        </span>
                        <span style={{ background:STATUS_COLOR[p.status] + "22", color:STATUS_COLOR[p.status], border:`1px solid ${STATUS_COLOR[p.status]}44`, borderRadius:20, padding:"2px 8px", fontSize:10, fontWeight:600 }}>
                          {p.status}
                        </span>
                      </div>
                      <div style={{ fontSize:11, color:s.dim, lineHeight:1.5 }}>{p.note}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Source note */}
            <div style={{ background:s.card, border:`1px dashed ${s.border}`, borderRadius:8, padding:12, marginBottom:16, textAlign:"center" }}>
              <div style={{ fontSize:11, color:s.dim, lineHeight:1.5 }}>
                Sources: FY2026 Signed Budget · FY2025-30 CIP · State of the City 2026 · Mayor's Investment Map (sotc-map.fly.dev) · BCRP Capital Projects Tracker
              </div>
            </div>

            {/* Compare prompt */}
            <button onClick={() => setView("overview")} style={{ background:s.gold, color:"#06101a", border:"none", borderRadius:10, padding:"14px 24px", fontSize:14, fontWeight:700, cursor:"pointer", width:"100%", fontFamily:s.font }}>
              ← Compare All Districts
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
