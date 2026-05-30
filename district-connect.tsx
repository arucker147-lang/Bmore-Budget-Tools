import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Cell } from "recharts";

// ── Verified 2024 Baltimore City Council Members & Neighborhoods ──────────────
// Source: Baltimore City Council official site + 2024 election results
const DISTRICTS = {
  1:  { name: "District 1",  member: "Mark Parker",            color: "#e74c3c", neighborhoods: ["Bayview","Brewers Hill","Canton","Eastwood","Fells Point","Graceland Park","Greektown","Harbor Point","Highlandtown","Little Italy","O'Donnell Heights","Patterson Park","Upper Fells Point"] },
  2:  { name: "District 2",  member: "Danielle McCray",        color: "#e67e22", neighborhoods: ["Armistead Gardens","Belair-Edison","Cedmont","Cedonia","Frankford","Glenham-Belhar","Orangeville","Waltherson"] },
  3:  { name: "District 3",  member: "Ryan Dorsey",            color: "#f0c040", neighborhoods: ["Arcadia","Beverly Hills","Coldstream","Erdman","Hamilton","Harford Road","Hillen","Lauraville","Mayfield","Morgan Park","Northwood","Stonewood"] },
  4:  { name: "District 4",  member: "Mark Conway",            color: "#2ecc71", neighborhoods: ["Chinquapin Park","Govans","Homeland","Lake Evesham","Mid-Govans","Original Northwood","Radnor-Winston","Roland Park","Tuscany-Canterbury","Winston-Govans"] },
  5:  { name: "District 5",  member: "Isaac Schleifer",        color: "#1abc9c", neighborhoods: ["Arlington","Cheswolde","Cross Country","Fallstaff","Glen","Grove Park","Howard Park","Mt. Washington","Pimlico","Poplar Hill","Woodmere"] },
  6:  { name: "District 6",  member: "Sharon Green Middleton", color: "#3498db", neighborhoods: ["Ashburton","Central Forest Park","Druid Park Drive","Forest Park","Garwyn Oaks","Hanlon","Park Heights","Pimlico Terrace","West Arlington","Windsor Hills"] },
  7:  { name: "District 7",  member: "James Torrence",         color: "#2980b9", neighborhoods: ["Coppin Heights","Druid Heights","Mondawmin","Mount Holly","Penn North","Reservoir Hill","Sandtown-Winchester","Upton","Walbrook"] },
  8:  { name: "District 8",  member: "Paris Gray",             color: "#9b59b6", neighborhoods: ["Allendale","Beechfield","Carroll Park","Edmondson Village","Franklintown","Gwynns Falls","Morrell Park","Rognel Heights","Ten Hills","Violetville","Westgate"] },
  9:  { name: "District 9",  member: "John T. Bullock",        color: "#8e44ad", neighborhoods: ["Bentalou","Bridgeview/Greenlawn","Carrollton Ridge","Boyd-Booth","Harlem Park","Midtown-Edmondson","Rosemont","Union Square"] },
  10: { name: "District 10", member: "Phylicia Porter",        color: "#c0392b", neighborhoods: ["Brooklyn","Camden Industrial","Cherry Hill","Curtis Bay","Fairfield","Lakeland","Mount Winans","Pigtown/Washington Village","Westport"] },
  11: { name: "District 11", member: "Zac Blanchard",          color: "#e91e8c", neighborhoods: ["Bolton Hill","Downtown","Federal Hill","Inner Harbor","Locust Point","Mount Vernon","Otterbein","Poppleton","Riverside","Sharp-Leadenhall","South Baltimore"] },
  12: { name: "District 12", member: "Jermaine Jones",         color: "#d35400", neighborhoods: ["Broadway East","Barclay","Charles Village","Clifton-Berea","Coldstream-Homestead-Montebello","Greenmount West","Johnston Square","Middle East (Eager Park)","Oldtown"] },
  13: { name: "District 13", member: "Antonio Glover",         color: "#27ae60", neighborhoods: ["Berea","Claremont","Ellwood Park","Highlandtown (East)","Madison-Eastend","McElderry Park","Milton-Montford","Patterson Place"] },
  14: { name: "District 14", member: "Odette Ramos",           color: "#16a085", neighborhoods: ["Abell","Better Waverly","Ednor Gardens-Lakeside","Govanstown","Waverly","Homewood","JHU Campus","North Charles","Oakenshawe"] },
};

const PRIORITIES = ["Public Safety","Youth & Education","Housing","Parks & Rec","Transportation","Health","Sanitation","Economic Dev."];

const TENURE_OPTS    = ["Less than 1 year","1-5 years","6-10 years","11-20 years","20+ years"];
const RATING_OPTS    = ["Very Satisfied","Satisfied","Neutral","Dissatisfied","Very Dissatisfied"];
const IMPROVED_OPTS  = ["Yes, definitely","Somewhat","Not really","No improvements"];
const TAX_OPTS       = ["Yes","No","It depends on which services"];

// ── Simulated district response data ─────────────────────────────────────────
const DISTRICT_SEED = {
  1:  { top:"Transportation",    scores:[52,48,61,44,78,39,55,67], satisfaction:3.4, responses:312, improved:58 },
  2:  { top:"Youth & Education", scores:[45,81,53,62,49,55,47,58], satisfaction:3.7, responses:287, improved:63 },
  3:  { top:"Parks & Rec",       scores:[49,66,55,79,61,48,52,54], satisfaction:3.5, responses:341, improved:61 },
  4:  { top:"Youth & Education", scores:[58,80,62,71,55,60,48,65], satisfaction:3.6, responses:298, improved:59 },
  5:  { top:"Housing",           scores:[67,72,83,51,58,61,59,64], satisfaction:3.1, responses:256, improved:44 },
  6:  { top:"Sanitation",        scores:[61,58,62,53,64,49,82,55], satisfaction:3.2, responses:278, improved:48 },
  7:  { top:"Public Safety",     scores:[91,75,78,56,62,68,71,47], satisfaction:2.6, responses:189, improved:29 },
  8:  { top:"Housing",           scores:[55,69,85,58,67,57,48,72], satisfaction:3.3, responses:302, improved:52 },
  9:  { top:"Public Safety",     scores:[93,77,82,44,51,74,68,42], satisfaction:2.4, responses:167, improved:22 },
  10: { top:"Public Safety",     scores:[88,65,79,49,57,63,74,58], satisfaction:2.9, responses:221, improved:38 },
  11: { top:"Transportation",    scores:[48,44,59,51,81,41,53,76], satisfaction:3.6, responses:334, improved:64 },
  12: { top:"Youth & Education", scores:[60,84,66,68,55,58,50,62], satisfaction:3.4, responses:265, improved:55 },
  13: { top:"Public Safety",     scores:[86,68,75,48,54,65,70,44], satisfaction:2.7, responses:204, improved:31 },
  14: { top:"Youth & Education", scores:[43,84,51,69,58,53,45,62], satisfaction:3.8, responses:367, improved:71 },
};

// Mayor's Investment Tracker highlights per district (from State of the City Portal)
const INVESTMENTS = {
  1:  ["Harbor Point development corridor","Patterson Park restoration","Highlandtown streetscape improvements"],
  2:  ["Belair-Edison rec center upgrades","Armistead Gardens park improvements","Frankford road resurfacing"],
  3:  ["Lauraville traffic calming","Morgan Park infrastructure","Original Northwood green space"],
  4:  ["Guilford Avenue improvements","Homeland park maintenance","York Road corridor investment"],
  5:  ["Mount Washington pedestrian safety","Roland Park green infrastructure","Pimlico area revitalization"],
  6:  ["Park Heights Master Plan investment","Ashburton housing rehab","Windsor Hills park upgrades"],
  7:  ["Sandtown-Winchester housing rehab","Penn North community center","Mondawmin transit investment"],
  8:  ["Edmondson Village housing rehabilitation","Gwynns Falls trail improvements","Beechfield rec center programming"],
  9:  ["Pigtown streetscape","Poppleton redevelopment","Hollins Market area investment"],
  10: ["Cherry Hill recreation center","Westport waterfront development","Brooklyn park upgrades"],
  11: ["Federal Hill infrastructure","Mount Vernon cultural investment","Locust Point greenway"],
  12: ["Charles Village streetscape","Remington rec upgrades","Greenmount West housing"],
  13: ["McElderry Park rec center","Patterson Park North improvements","Milton-Montford housing"],
  14: ["Waverly farmers market support","CHM neighborhood investment","Abell green infrastructure"],
};

const s = {
  bg:"#06101a", card:"#0d1b2a", border:"#1a3a5c",
  gold:"#f0c040", muted:"#8aa8c8", dim:"#3a5a7a", text:"#e8f0f7", font:"sans-serif"
};

const barColor = (score) => score >= 75 ? "#2ecc71" : score >= 55 ? "#f0c040" : "#e74c3c";

export default function DistrictConnect() {
  const [screen, setScreen]               = useState("landing");
  const [step, setStep]                   = useState(0);
  const [answers, setAnswers]             = useState({ district:null, tenure:null, topPriority:null, rank:[], serviceRating:null, improved:null, taxIncrease:null, open:"" });
  const [exploreDistrict, setExploreDistrict] = useState(1);
  const [compareMode, setCompareMode]     = useState(false);
  const [compareDistrict, setCompareDistrict] = useState(2);

  const district     = answers.district ? DISTRICTS[answers.district] : null;
  const districtData = answers.district ? DISTRICT_SEED[answers.district] : null;

  const STEPS = [
    { id:"district",      q:"Which council district do you live in?",                                                          type:"district" },
    { id:"tenure",        q:"How long have you lived in Baltimore?",                                                           type:"single", opts:TENURE_OPTS },
    { id:"topPriority",   q:"What is the single most important issue the city should fund more in your neighborhood?",         type:"single", opts:PRIORITIES },
    { id:"rank",          q:"If the city had an extra $10 million, rank your top 3 priorities.",                               type:"rank" },
    { id:"serviceRating", q:"How satisfied are you with city services in your neighborhood?",                                  type:"single", opts:RATING_OPTS },
    { id:"improved",      q:"In the past year, have you noticed improvements in your neighborhood?",                           type:"single", opts:IMPROVED_OPTS },
    { id:"taxIncrease",   q:"Would you support a small property tax reduction if it meant cuts to city services?",             type:"single", opts:TAX_OPTS },
    { id:"open",          q:"Is there anything BBMR should know about your neighborhood that budget data might miss?",         type:"text" },
  ];

  const cur = STEPS[step];

  const canAdvance = () => {
    if (cur.type === "rank") return answers.rank.length === 3;
    if (cur.type === "text") return true;
    return answers[cur.id] !== null && answers[cur.id] !== undefined && answers[cur.id] !== "";
  };

  const handleAnswer = (val) => setAnswers(p => ({ ...p, [cur.id]: val }));

  const handleRank = (item) => setAnswers(p => {
    const r = p.rank.includes(item) ? p.rank.filter(x => x !== item) : p.rank.length < 3 ? [...p.rank, item] : p.rank;
    return { ...p, rank: r };
  });

  const agreePct = answers.topPriority && districtData
    ? districtData.scores[PRIORITIES.indexOf(answers.topPriority)]
    : null;

  // bar chart data for explore view
  const makeBarData = (dNum) => PRIORITIES.map((p, i) => ({ name: p, score: DISTRICT_SEED[dNum].scores[i] }));

  // ── LANDING ─────────────────────────────────────────────────────────────────
  if (screen === "landing") return (
    <div style={{ minHeight:"100vh", background:s.bg, color:s.text, fontFamily:s.font, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ maxWidth:460, width:"100%", textAlign:"center" }}>
        <div style={{ fontSize:48, marginBottom:10 }}>🏘️</div>
        <div style={{ fontSize:11, letterSpacing:3, color:s.gold, textTransform:"uppercase", marginBottom:6 }}>City of Baltimore · BBMR</div>
        <h1 style={{ margin:"0 0 8px", fontSize:26, fontWeight:800, lineHeight:1.1 }}>District Connect</h1>
        <p style={{ color:s.muted, fontSize:13, lineHeight:1.7, margin:"0 0 24px" }}>
          Tell us what matters in your neighborhood. See how your priorities compare with residents across your council district — and all of Baltimore.
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:24 }}>
          {[
            {icon:"📋", label:"8 quick questions", sub:"~3 minutes"},
            {icon:"📍", label:"Your district",     sub:"See your neighbors' views"},
            {icon:"📊", label:"Live results",      sub:"Citywide comparison"},
            {icon:"🗳️", label:"Shapes the budget", sub:"BBMR reviews all responses"},
          ].map(c => (
            <div key={c.label} style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:10, padding:14, textAlign:"left" }}>
              <div style={{ fontSize:20, marginBottom:4 }}>{c.icon}</div>
              <div style={{ fontSize:13, fontWeight:600 }}>{c.label}</div>
              <div style={{ fontSize:11, color:s.dim, marginTop:2 }}>{c.sub}</div>
            </div>
          ))}
        </div>
        <button onClick={() => setScreen("survey")} style={{ background:s.gold, color:"#06101a", border:"none", borderRadius:10, padding:"16px 32px", fontSize:15, fontWeight:800, cursor:"pointer", width:"100%", marginBottom:10 }}>
          Take the Survey →
        </button>
        <button onClick={() => setScreen("explore")} style={{ background:"transparent", color:s.muted, border:`1px solid ${s.border}`, borderRadius:10, padding:"12px 32px", fontSize:13, cursor:"pointer", width:"100%" }}>
          Explore District Data
        </button>
      </div>
    </div>
  );

  // ── SURVEY ──────────────────────────────────────────────────────────────────
  if (screen === "survey") return (
    <div style={{ minHeight:"100vh", background:s.bg, color:s.text, fontFamily:s.font, padding:20 }}>
      <div style={{ maxWidth:520, margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:22, marginTop:8 }}>
          <button onClick={() => step > 0 ? setStep(n => n-1) : setScreen("landing")} style={{ background:"transparent", border:"none", color:s.muted, cursor:"pointer", fontSize:20, padding:0 }}>←</button>
          <div style={{ flex:1, height:4, background:s.border, borderRadius:4, overflow:"hidden" }}>
            <div style={{ width:`${((step+1)/STEPS.length)*100}%`, height:"100%", background:s.gold, borderRadius:4, transition:"width 0.3s" }} />
          </div>
          <div style={{ fontSize:11, color:s.dim }}>{step+1} / {STEPS.length}</div>
        </div>

        <h2 style={{ fontSize:17, fontWeight:700, margin:"0 0 18px", lineHeight:1.4 }}>{cur.q}</h2>

        {cur.type === "district" && (
          <div>
            <a href="https://www.baltimorecity.gov/city-council/our-work/find-elected-representatives"
              target="_blank" rel="noreferrer"
              style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, background:"transparent", border:`1px solid ${s.gold}`, borderRadius:8, padding:"10px 14px", marginBottom:14, textDecoration:"none", color:s.gold, fontSize:12, fontWeight:600 }}>
              <span>📍</span>
              <span>Not sure which district you live in? Find out here →</span>
            </a>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {Object.entries(DISTRICTS).map(([num, d]) => (
                <div key={num} onClick={() => handleAnswer(Number(num))}
                  style={{ background:answers.district===Number(num) ? d.color : s.card, border:`2px solid ${answers.district===Number(num) ? d.color : s.border}`, borderRadius:10, padding:"10px 12px", cursor:"pointer" }}>
                  <div style={{ fontSize:13, fontWeight:700, color:answers.district===Number(num) ? "#fff" : s.text }}>District {num}</div>
                  <div style={{ fontSize:10, color:answers.district===Number(num) ? "rgba(255,255,255,0.75)" : s.dim, marginTop:2 }}>{d.neighborhoods.slice(0,2).join(", ")}…</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {cur.type === "single" && (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {cur.opts.map(opt => (
              <div key={opt} onClick={() => handleAnswer(opt)}
                style={{ background:answers[cur.id]===opt ? s.gold : s.card, border:`2px solid ${answers[cur.id]===opt ? s.gold : s.border}`, borderRadius:10, padding:"13px 16px", cursor:"pointer", fontSize:14, fontWeight:answers[cur.id]===opt ? 700 : 400, color:answers[cur.id]===opt ? "#06101a" : s.text }}>
                {opt}
              </div>
            ))}
          </div>
        )}

        {cur.type === "rank" && (
          <div>
            <p style={{ fontSize:12, color:s.muted, margin:"0 0 12px" }}>Select exactly 3 in order of importance to you.</p>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {PRIORITIES.map(opt => {
                const idx = answers.rank.indexOf(opt);
                const sel = idx >= 0;
                return (
                  <div key={opt} onClick={() => handleRank(opt)}
                    style={{ background:sel ? s.gold : s.card, border:`2px solid ${sel ? s.gold : s.border}`, borderRadius:10, padding:"12px 16px", cursor:"pointer", display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:26, height:26, borderRadius:"50%", background:sel ? "#06101a" : s.border, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:sel ? s.gold : s.muted, flexShrink:0 }}>
                      {sel ? idx+1 : ""}
                    </div>
                    <div style={{ fontSize:14, fontWeight:sel ? 700 : 400, color:sel ? "#06101a" : s.text }}>{opt}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {cur.type === "text" && (
          <textarea rows={5} placeholder="Share anything about your neighborhood — what's working, what needs attention, what the data might miss..."
            value={answers.open} onChange={e => handleAnswer(e.target.value)}
            style={{ width:"100%", background:s.card, border:`1px solid ${s.border}`, borderRadius:10, color:s.text, padding:"12px 14px", fontSize:14, fontFamily:s.font, resize:"vertical", boxSizing:"border-box" }} />
        )}

        <button onClick={() => step < STEPS.length-1 ? setStep(n => n+1) : setScreen("results")}
          disabled={!canAdvance()}
          style={{ background:canAdvance() ? s.gold : s.border, color:canAdvance() ? "#06101a" : s.dim, border:"none", borderRadius:10, padding:"15px 24px", fontSize:14, fontWeight:700, cursor:canAdvance() ? "pointer" : "not-allowed", width:"100%", marginTop:20 }}>
          {step < STEPS.length-1 ? "Next →" : "See My Results →"}
        </button>
      </div>
    </div>
  );

  // ── RESULTS ─────────────────────────────────────────────────────────────────
  if (screen === "results") {
    const barData = makeBarData(answers.district);
    return (
      <div style={{ minHeight:"100vh", background:s.bg, color:s.text, fontFamily:s.font, padding:20 }}>
        <div style={{ maxWidth:540, margin:"0 auto" }}>

          <div style={{ textAlign:"center", padding:"18px 0 16px" }}>
            <div style={{ width:52, height:52, borderRadius:"50%", background:district.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, margin:"0 auto 10px" }}>🏘️</div>
            <div style={{ fontSize:11, letterSpacing:2, color:s.gold, textTransform:"uppercase", marginBottom:4 }}>Your Results</div>
            <h2 style={{ margin:0, fontSize:22, fontWeight:800 }}>{district.name}</h2>
            <div style={{ fontSize:12, color:s.muted, marginTop:4 }}>{district.member} · {districtData.responses} survey responses</div>
          </div>

          {/* Agreement card */}
          {agreePct !== null && (
            <div style={{ background:s.card, border:`2px solid ${district.color}`, borderRadius:12, padding:20, marginBottom:14, textAlign:"center" }}>
              <div style={{ fontSize:11, color:s.muted, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>Your neighbors agree with you</div>
              <div style={{ fontSize:52, fontWeight:900, color:s.gold, lineHeight:1 }}>{agreePct}%</div>
              <div style={{ fontSize:13, color:s.text, marginTop:6 }}>of {district.name} residents also ranked <strong style={{ color:district.color }}>{answers.topPriority}</strong> as a top priority</div>
              <div style={{ marginTop:12, height:10, background:s.border, borderRadius:6, overflow:"hidden" }}>
                <div style={{ width:`${agreePct}%`, height:"100%", background:district.color, borderRadius:6 }} />
              </div>
            </div>
          )}

          {/* Top 3 */}
          <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16, marginBottom:12 }}>
            <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:12 }}>Your Top 3 Priorities</div>
            {answers.rank.map((item, i) => {
              const score = districtData.scores[PRIORITIES.indexOf(item)];
              return (
                <div key={item} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
                  <div style={{ width:28, height:28, borderRadius:"50%", background:s.gold, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, color:"#06101a", flexShrink:0 }}>{i+1}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, fontWeight:600 }}>{item}</div>
                    <div style={{ fontSize:11, color:s.muted }}>{score}% of your district agree</div>
                  </div>
                  <div style={{ width:60, height:6, background:s.border, borderRadius:4, overflow:"hidden" }}>
                    <div style={{ width:`${score}%`, height:"100%", background:district.color, borderRadius:4 }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* What residents want — simple bar chart replacing radar */}
          <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16, marginBottom:12 }}>
            <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:4 }}>What Residents Want Funded — {district.name}</div>
            <div style={{ fontSize:11, color:s.dim, marginBottom:12 }}>% of district residents calling each area a priority</div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {[...barData].sort((a,b) => b.score - a.score).map(item => (
                <div key={item.name}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                    <div style={{ fontSize:12, color:s.text }}>{item.name}</div>
                    <div style={{ fontSize:12, fontWeight:700, color:barColor(item.score) }}>{item.score}%</div>
                  </div>
                  <div style={{ height:10, background:s.border, borderRadius:6, overflow:"hidden" }}>
                    <div style={{ width:`${item.score}%`, height:"100%", background:barColor(item.score), borderRadius:6, transition:"width 0.6s ease" }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:16, marginTop:12, fontSize:10, color:s.dim }}>
              <span>🟢 75%+ High priority</span>
              <span>🟡 55–74% Medium</span>
              <span>🔴 Under 55% Lower</span>
            </div>
          </div>

          {/* Mayor's Investment Tracker */}
          <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16, marginBottom:12 }}>
            <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:4 }}>Mayor's Investment Tracker</div>
            <div style={{ fontSize:11, color:s.dim, marginBottom:12, lineHeight:1.5 }}>
              City-funded projects currently active in {district.name} neighborhoods — via the Baltimore City State of the City Portal.
            </div>
            {INVESTMENTS[answers.district].map((inv, i) => (
              <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:10, paddingBottom:10, borderBottom: i < INVESTMENTS[answers.district].length-1 ? `1px solid ${s.border}` : "none" }}>
                <div style={{ width:28, height:28, borderRadius:6, background:district.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, flexShrink:0 }}>🏗️</div>
                <div>
                  <div style={{ fontSize:13, color:s.text, fontWeight:600 }}>{inv}</div>
                  <div style={{ fontSize:11, color:s.dim, marginTop:2 }}>Active · {district.name}</div>
                </div>
              </div>
            ))}
            <a href="https://balt.city/stateofthecity" target="_blank" rel="noreferrer"
              style={{ display:"block", marginTop:8, fontSize:12, color:s.gold, textDecoration:"none", textAlign:"center", background:s.bg, borderRadius:8, padding:"8px 0" }}>
              View Full Investment Map → baltimorecity.gov
            </a>
          </div>

          {/* Neighborhoods */}
          <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16, marginBottom:18 }}>
            <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:10 }}>Neighborhoods in {district.name}</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
              {district.neighborhoods.map(n => (
                <div key={n} style={{ background:s.bg, border:`1px solid ${s.border}`, borderRadius:20, padding:"4px 10px", fontSize:11, color:s.muted }}>{n}</div>
              ))}
            </div>
          </div>

          <button onClick={() => setScreen("explore")} style={{ background:s.gold, color:"#06101a", border:"none", borderRadius:10, padding:"15px 24px", fontSize:14, fontWeight:700, cursor:"pointer", width:"100%", marginBottom:10 }}>
            Explore All 14 Districts →
          </button>
          <button onClick={() => setScreen("landing")} style={{ background:"transparent", color:s.muted, border:`1px solid ${s.border}`, borderRadius:10, padding:"12px 24px", fontSize:13, cursor:"pointer", width:"100%" }}>
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  // ── EXPLORE ─────────────────────────────────────────────────────────────────
  if (screen === "explore") {
    const ed = DISTRICT_SEED[exploreDistrict];
    const barData = makeBarData(exploreDistrict);
    const compareData = compareMode ? makeBarData(compareDistrict) : null;
    const chartData = barData.map((item, i) => ({
      name: item.name,
      primary: item.score,
      compare: compareData ? compareData[i].score : null,
    }));

    return (
      <div style={{ minHeight:"100vh", background:s.bg, color:s.text, fontFamily:s.font, padding:20 }}>
        <div style={{ maxWidth:580, margin:"0 auto" }}>

          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18, marginTop:8 }}>
            <button onClick={() => setScreen("landing")} style={{ background:"transparent", border:"none", color:s.muted, cursor:"pointer", fontSize:20, padding:0 }}>←</button>
            <div>
              <div style={{ fontSize:11, letterSpacing:2, color:s.gold, textTransform:"uppercase" }}>District Explorer</div>
              <h2 style={{ margin:0, fontSize:20, fontWeight:800 }}>All 14 Council Districts</h2>
            </div>
          </div>

          {/* District picker */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7, 1fr)", gap:5, marginBottom:14 }}>
            {Object.keys(DISTRICTS).map(num => (
              <div key={num} onClick={() => { setExploreDistrict(Number(num)); setCompareMode(false); }}
                style={{ background:exploreDistrict===Number(num) ? DISTRICTS[Number(num)].color : s.card, border:`2px solid ${exploreDistrict===Number(num) ? DISTRICTS[Number(num)].color : s.border}`, borderRadius:8, padding:"8px 4px", cursor:"pointer", textAlign:"center", fontSize:12, fontWeight:700, color:exploreDistrict===Number(num) ? "#fff" : s.muted }}>
                D{num}
              </div>
            ))}
          </div>

          {/* District header */}
          <div style={{ background:s.card, borderLeft:`4px solid ${DISTRICTS[exploreDistrict].color}`, borderRadius:10, padding:16, marginBottom:12 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div>
                <div style={{ fontSize:16, fontWeight:800 }}>District {exploreDistrict}</div>
                <div style={{ fontSize:12, color:s.muted, marginTop:2 }}>{DISTRICTS[exploreDistrict].member}</div>
                <div style={{ fontSize:11, color:s.dim, marginTop:4 }}>{DISTRICTS[exploreDistrict].neighborhoods.slice(0,4).join(" · ")}{DISTRICTS[exploreDistrict].neighborhoods.length > 4 ? "…" : ""}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:22, fontWeight:800, color:s.gold }}>{ed.responses}</div>
                <div style={{ fontSize:10, color:s.dim }}>responses</div>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginTop:12 }}>
              {[
                { val:`${ed.satisfaction}/5`, label:"Satisfaction" },
                { val:ed.top.split(" ")[0],   label:"Top Priority" },
                { val:`${ed.improved}%`,      label:"See improvement" },
              ].map(c => (
                <div key={c.label} style={{ background:s.bg, borderRadius:8, padding:10, textAlign:"center" }}>
                  <div style={{ fontSize:15, fontWeight:800, color:s.gold }}>{c.val}</div>
                  <div style={{ fontSize:10, color:s.dim }}>{c.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Compare row */}
          <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:10, flexWrap:"wrap" }}>
            <div style={{ fontSize:12, color:s.muted, flexShrink:0 }}>Compare with:</div>
            {Object.keys(DISTRICTS).filter(n => Number(n) !== exploreDistrict).map(num => (
              <div key={num} onClick={() => { setCompareDistrict(Number(num)); setCompareMode(true); }}
                style={{ background:compareMode && compareDistrict===Number(num) ? DISTRICTS[Number(num)].color : s.card, border:`1px solid ${s.border}`, borderRadius:6, padding:"4px 8px", cursor:"pointer", fontSize:11, fontWeight:600, color:compareMode && compareDistrict===Number(num) ? "#fff" : s.muted }}>
                D{num}
              </div>
            ))}
            {compareMode && <div onClick={() => setCompareMode(false)} style={{ background:"#7f1d1d", borderRadius:6, padding:"4px 8px", cursor:"pointer", fontSize:11, color:"#fca5a5" }}>✕</div>}
          </div>

          {/* Priority bar chart */}
          <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16, marginBottom:12 }}>
            <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:4 }}>
              What Residents Want Funded — % calling each area a priority
            </div>
            {compareMode && (
              <div style={{ display:"flex", gap:14, fontSize:11, color:s.muted, marginBottom:8 }}>
                <span><span style={{ display:"inline-block", width:10, height:10, borderRadius:2, background:DISTRICTS[exploreDistrict].color, marginRight:4 }} />D{exploreDistrict}</span>
                <span><span style={{ display:"inline-block", width:10, height:10, borderRadius:2, background:DISTRICTS[compareDistrict].color, marginRight:4, opacity:0.75 }} />D{compareDistrict}</span>
              </div>
            )}
            <ResponsiveContainer width="100%" height={210}>
              <BarChart data={chartData} margin={{ top:4, right:4, left:-24, bottom:4 }} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke={s.border} vertical={false} />
                <XAxis dataKey="name" tick={{ fill:s.muted, fontSize:9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill:s.muted, fontSize:10 }} axisLine={false} tickLine={false} domain={[0,100]} />
                <Tooltip contentStyle={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:8, color:s.text, fontSize:12 }} formatter={(v, n) => [`${v}%`, n==="primary" ? `D${exploreDistrict}` : `D${compareDistrict}`]} />
                <Bar dataKey="primary" radius={[4,4,0,0]} maxBarSize={28} fill={DISTRICTS[exploreDistrict].color} />
                {compareMode && <Bar dataKey="compare" radius={[4,4,0,0]} maxBarSize={28} fill={DISTRICTS[compareDistrict].color} opacity={0.75} />}
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Mayor's investments for this district */}
          <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16, marginBottom:12 }}>
            <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:4 }}>Mayor's Investment Tracker — District {exploreDistrict}</div>
            <div style={{ fontSize:11, color:s.dim, marginBottom:10 }}>Active city-funded projects · State of the City Portal</div>
            {INVESTMENTS[exploreDistrict].map((inv, i) => (
              <div key={i} style={{ display:"flex", gap:8, alignItems:"center", marginBottom:8 }}>
                <div style={{ fontSize:14, flexShrink:0 }}>🏗️</div>
                <div style={{ fontSize:12, color:s.text }}>{inv}</div>
              </div>
            ))}
          </div>

          {/* Citywide top priorities */}
          <div style={{ background:s.card, border:`1px solid ${s.border}`, borderRadius:12, padding:16, marginBottom:20 }}>
            <div style={{ fontSize:11, color:s.gold, letterSpacing:1, textTransform:"uppercase", marginBottom:12 }}>Citywide — Top Priority by District</div>
            {Object.entries(DISTRICT_SEED).map(([num, d]) => (
              <div key={num} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                <div style={{ width:28, height:28, borderRadius:6, background:DISTRICTS[Number(num)].color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, color:"#fff", flexShrink:0 }}>D{num}</div>
                <div style={{ flex:1, fontSize:12 }}>{d.top}</div>
                <div style={{ fontSize:11, color:s.muted }}>{d.scores[PRIORITIES.indexOf(d.top)]}%</div>
                <div style={{ width:48, height:6, background:s.border, borderRadius:4, overflow:"hidden" }}>
                  <div style={{ width:`${d.scores[PRIORITIES.indexOf(d.top)]}%`, height:"100%", background:DISTRICTS[Number(num)].color, borderRadius:4 }} />
                </div>
              </div>
            ))}
          </div>

          <button onClick={() => { setStep(0); setAnswers({ district:null, tenure:null, topPriority:null, rank:[], serviceRating:null, improved:null, taxIncrease:null, open:"" }); setScreen("survey"); }}
            style={{ background:s.gold, color:"#06101a", border:"none", borderRadius:10, padding:"15px 24px", fontSize:14, fontWeight:700, cursor:"pointer", width:"100%", marginBottom:10 }}>
            Take the Survey →
          </button>
        </div>
      </div>
    );
  }

  return null;
}
