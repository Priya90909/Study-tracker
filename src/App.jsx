import { useState, useCallback } from "react";

const D = {
  bg:    "#080808",
  bg1:   "#0f0f0f",
  bg2:   "#141414",
  card:  "#111111",
  line:  "#1e1e1e",
  line2: "#2a2a2a",
  mint:  "#4ade80",
  mintD: "#22c55e",
  mintG: "#4ade8012",
  mintB: "#4ade8022",
  amber: "#fbbf24",
  blue:  "#60a5fa",
  red:   "#f87171",
  txt:   "#f5f5f5",
  txt2:  "#9ca3af",
  txt3:  "#4b5563",
  txt4:  "#2a2a2a",
};

const FONT = "'Plus Jakarta Sans', sans-serif";

const QUOTES = [
  "Small steps every day lead to giant leaps.",
  "Discipline is choosing what you want most over what you want now.",
  "The expert in anything was once a beginner.",
  "Consistency beats intensity every single time.",
  "Every hour you invest in yourself compounds.",
  "Progress, not perfection.",
  "The grind you do in silence speaks the loudest.",
  "Study not to pass exams, but to build a future.",
];

function useLS(k, init) {
  const [v, sv] = useState(() => {
    try { const s = localStorage.getItem(k); return s ? JSON.parse(s) : init; } catch { return init; }
  });
  const set = useCallback(x => { sv(x); try { localStorage.setItem(k, JSON.stringify(x)); } catch {} }, [k]);
  return [v, set];
}

const toDay   = () => new Date().toISOString().slice(0, 10);
const fmtDate = d  => new Date(d).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const fmtShort= d  => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

const SCALER_TERMS = ["T1","T2","T3","T4"];
const IITM_TERMS   = ["S1","S2"];
const YEARS        = [1,2,3,4];

const GS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html,body{background:#080808;color:#f5f5f5;font-family:'Plus Jakarta Sans',sans-serif;-webkit-font-smoothing:antialiased;font-size:14px;}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:6px;}
::-webkit-scrollbar-track{background:transparent;}
input,select,textarea{
  font-family:'Plus Jakarta Sans',sans-serif;font-size:13px;font-weight:500;
  background:#141414;border:1.5px solid #1e1e1e;color:#f5f5f5;
  padding:10px 14px;border-radius:12px;width:100%;outline:none;
  transition:border-color .2s,box-shadow .2s;
}
input:focus,select:focus,textarea:focus{border-color:#4ade80;box-shadow:0 0 0 3px #4ade8015;}
input::placeholder,textarea::placeholder{color:#2a2a2a;}
select option{background:#141414;}
textarea{resize:vertical;min-height:80px;line-height:1.7;}
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.fu {animation:fadeUp .38s cubic-bezier(.16,1,.3,1) both;}
.fu1{animation:fadeUp .38s .06s cubic-bezier(.16,1,.3,1) both;}
.fu2{animation:fadeUp .38s .12s cubic-bezier(.16,1,.3,1) both;}
.fu3{animation:fadeUp .38s .18s cubic-bezier(.16,1,.3,1) both;}
`;

/* ── PRIMITIVES ────────────────────────────────────────────── */
function Btn({ children, onClick, v = "ghost", sz = "md", full, style: xs = {} }) {
  const [h, sh] = useState(false);
  const sizes = {
    sm: { fontSize: 12, padding: "6px 14px",  borderRadius: 10 },
    md: { fontSize: 13, padding: "10px 22px", borderRadius: 12 },
    lg: { fontSize: 14, padding: "12px 28px", borderRadius: 14 },
  }[sz];
  const vars = {
    ghost:  { background: "transparent",          border:`1.5px solid ${h?D.line2:D.line}`,      color: h?D.txt:D.txt2 },
    mint:   { background: h?D.mintD:D.mint,        border:`1.5px solid ${D.mint}`,                color:"#0a0a0a", boxShadow: h?`0 4px 20px ${D.mint}40`:`0 2px 10px ${D.mint}20` },
    outline:{ background: h?D.mintG:"transparent", border:`1.5px solid ${D.mint}`,                color:D.mint },
    danger: { background: h?`${D.red}15`:"transparent", border:`1.5px solid ${D.red}40`,         color:D.red },
    amber:  { background: h?`${D.amber}25`:D.amber+"18", border:`1.5px solid ${D.amber}50`,      color:D.amber },
  }[v];
  return (
    <button onMouseEnter={()=>sh(true)} onMouseLeave={()=>sh(false)} onClick={onClick}
      style={{ cursor:"pointer", fontFamily:FONT, fontWeight:600, display:"inline-flex", alignItems:"center", gap:7, transition:"all .18s", width:full?"100%":"auto", justifyContent:"center", ...sizes, ...vars, ...xs }}>
      {children}
    </button>
  );
}

function Card({ children, style: xs = {}, glow, accent }) {
  return (
    <div style={{ background:D.card, border:`1.5px solid ${glow?D.mint+"35":D.line}`, borderRadius:20, padding:"22px 24px", boxShadow:glow?`0 0 0 1px ${D.mint}15,0 8px 32px ${D.mint}08`:"none", transition:"border-color .3s,box-shadow .3s", position:"relative", overflow:"hidden", ...xs }}>
      {accent && <div style={{ position:"absolute",top:0,left:28,right:28,height:"1.5px",background:`linear-gradient(90deg,transparent,${typeof accent==="string"?accent:D.mint}70,transparent)` }}/>}
      {children}
    </div>
  );
}

function SLabel({ children, color = D.mint }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:18 }}>
      <div style={{ width:4, height:18, background:color, borderRadius:4, boxShadow:`0 0 10px ${color}80` }}/>
      <span style={{ fontSize:11, fontWeight:700, color:D.txt2, textTransform:"uppercase", letterSpacing:"0.12em" }}>{children}</span>
    </div>
  );
}

function Chip({ children, color="mint" }) {
  const m = { mint:[D.mintB,D.mint], amber:[`${D.amber}20`,D.amber], red:[`${D.red}18`,D.red], blue:[`${D.blue}18`,D.blue], gray:[D.line,D.txt2] };
  const [bg,fg] = m[color]||m.mint;
  return <span style={{ background:bg, color:fg, fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20, border:`1px solid ${fg}25`, whiteSpace:"nowrap" }}>{children}</span>;
}

/* ── HEATMAP ───────────────────────────────────────────────── */
function Heatmap({ days }) {
  const cells = [];
  const today = new Date();
  const start = new Date(today); start.setDate(start.getDate()-69-start.getDay());
  for (let i=0; i<70; i++) {
    const d = new Date(start); d.setDate(d.getDate()+i);
    const k = d.toISOString().slice(0,10);
    cells.push({ k, on:!!days[k], isToday:k===toDay() });
  }
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(70,1fr)", gap:"3px" }}>
        {cells.map((c,i)=>(
          <div key={i} title={c.k} style={{ aspectRatio:"1", borderRadius:3, background:c.on?D.mint:D.line, opacity:c.on?1:0.45, boxShadow:c.on?`0 0 7px ${D.mint}50`:"none", outline:c.isToday?`2px solid ${D.mint}`:"none", outlineOffset:1 }}/>
        ))}
      </div>
      <div style={{ display:"flex", gap:12, marginTop:10, alignItems:"center" }}>
        <div style={{ width:10, height:10, borderRadius:2, background:D.line, opacity:.6 }}/><span style={{ fontSize:11, color:D.txt3 }}>No study</span>
        <div style={{ width:10, height:10, borderRadius:2, background:D.mint, boxShadow:`0 0 5px ${D.mint}` }}/><span style={{ fontSize:11, color:D.txt3 }}>Studied</span>
      </div>
    </div>
  );
}

/* ── NAV ───────────────────────────────────────────────────── */
const TABS = [
  { id:"home",   label:"Home",   icon:"●" },
  { id:"today",  label:"Today",  icon:"◈" },
  { id:"scaler", label:"Scaler", icon:"◆" },
  { id:"iitm",   label:"IITM",   icon:"▲" },
  { id:"wins",   label:"Wins",   icon:"★" },
  { id:"log",    label:"Log",    icon:"≡" },
];

function Nav({ tab, setTab }) {
  return (
    <nav style={{ position:"sticky", top:0, zIndex:200, background:`${D.bg}f0`, backdropFilter:"blur(20px)", borderBottom:`1px solid ${D.line}`, padding:"0 40px", display:"flex", alignItems:"center" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginRight:48, padding:"16px 0" }}>
        <div style={{ width:32, height:32, borderRadius:10, background:D.mintG, border:`1.5px solid ${D.mint}30`, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ width:13, height:13, borderRadius:"50%", background:D.mint, boxShadow:`0 0 10px ${D.mint}` }}/>
        </div>
        <div>
          <div style={{ fontSize:15, fontWeight:800, color:D.txt, letterSpacing:"-.4px" }}>studyspace</div>
          <div style={{ fontSize:10, color:D.txt3, fontWeight:600, letterSpacing:".06em" }}>SCALER · IITM</div>
        </div>
      </div>
      {TABS.map(t => {
        const a = tab===t.id;
        return (
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ background:"none", border:"none", cursor:"pointer", fontFamily:FONT, fontWeight:a?700:500, fontSize:13, padding:"20px 16px", color:a?D.mint:D.txt2, borderBottom:`2px solid ${a?D.mint:"transparent"}`, transition:"all .18s", marginBottom:-1, display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ fontSize:9, opacity:.8 }}>{t.icon}</span>{t.label}
          </button>
        );
      })}
    </nav>
  );
}

/* ── HOME ──────────────────────────────────────────────────── */
function Home({ days, scalerG, iitmG }) {
  const streak = (()=>{ let s=0,d=new Date(); while(days[d.toISOString().slice(0,10)]){s++;d.setDate(d.getDate()-1);} return s; })();
  const total  = Object.keys(days).length;
  const mKey   = new Date().toISOString().slice(0,7);
  const mDays  = Object.keys(days).filter(k=>k.startsWith(mKey)).length;
  const r30    = (()=>{ let c=0; for(let i=0;i<30;i++){const d=new Date();d.setDate(d.getDate()-i);if(days[d.toISOString().slice(0,10)])c++;} return Math.round(c/30*100); })();
  const best   = (()=>{ const dk=Object.keys(days).sort(); let b=0,c=0; for(let i=0;i<dk.length;i++){if(i===0||(new Date(dk[i])-new Date(dk[i-1]))/86400000!==1)c=1;else c++;b=Math.max(b,c);} return b; })();
  const hr     = new Date().getHours();
  const greet  = hr<5?"Still grinding?":hr<12?"Good morning":hr<17?"Good afternoon":"Good evening";
  const quote  = QUOTES[new Date().getDate()%QUOTES.length];

  // build score tables
  const scalerRows = YEARS.flatMap(y => SCALER_TERMS.map(t => ({ key:`Y${y}${t}`, label:`Year ${y} · ${t}`, score: scalerG[`Y${y}${t}`] ?? null })));
  const iitmRows   = YEARS.flatMap(y => IITM_TERMS.map(t   => ({ key:`Y${y}${t}`, label:`Year ${y} · ${t}`, score: iitmG[`Y${y}${t}`]   ?? null })));

  const ScoreTable = ({ rows, color }) => (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
      {rows.map(r => (
        <div key={r.key} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 14px", background:D.bg1, borderRadius:10, border:`1.5px solid ${r.score!==null?color+"25":D.line}` }}>
          <span style={{ fontSize:12, fontWeight:600, color:r.score!==null?D.txt:D.txt3 }}>{r.label}</span>
          {r.score!==null
            ? <span style={{ fontSize:14, fontWeight:800, color, letterSpacing:"-.3px" }}>{r.score}</span>
            : <span style={{ fontSize:11, color:D.txt4 }}>—</span>
          }
        </div>
      ))}
    </div>
  );

  return (
    <div>
      {/* Greeting + quote */}
      <div className="fu" style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:16, marginBottom:28 }}>
        <div>
          <div style={{ fontSize:32, fontWeight:800, letterSpacing:"-.8px", lineHeight:1.1, marginBottom:6 }}>
            {greet} <span style={{ color:D.mint }}>✦</span>
          </div>
          <div style={{ fontSize:13, color:D.txt2, fontWeight:500 }}>{fmtDate(new Date())}</div>
        </div>
        <Card style={{ padding:"14px 20px", maxWidth:340, flex:1, minWidth:200 }}>
          <div style={{ fontSize:10, fontWeight:700, color:D.txt3, textTransform:"uppercase", letterSpacing:".1em", marginBottom:6 }}>Today's thought</div>
          <div style={{ fontSize:13, color:D.txt2, fontStyle:"italic", lineHeight:1.65 }}>"{quote}"</div>
        </Card>
      </div>

      {/* Streak hero */}
      <Card accent glow className="fu1" style={{ marginBottom:14, padding:"28px 32px", display:"flex", alignItems:"center", gap:32, flexWrap:"wrap" }}>
        <div style={{ minWidth:100 }}>
          <div style={{ fontSize:10, fontWeight:700, color:D.txt3, textTransform:"uppercase", letterSpacing:".12em", marginBottom:8 }}>Current Streak</div>
          <div style={{ fontSize:68, fontWeight:800, color:D.mint, lineHeight:1, letterSpacing:"-3px", textShadow:`0 0 40px ${D.mint}35` }}>{streak}</div>
          <div style={{ fontSize:14, color:D.txt2, fontWeight:600, marginTop:4 }}>days {streak>=7?"🔥":""}</div>
        </div>
        <div style={{ flex:1, minWidth:220 }}><Heatmap days={days}/></div>
        <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
          {[[best+"d","Best","mint"],[r30+"%","30-day",null],[total,"Total",null],[mDays,"Month",null]].map(([v,l,c])=>(
            <div key={l}>
              <div style={{ fontSize:18, fontWeight:800, color:c?D.mint:D.txt, letterSpacing:"-.4px" }}>{v}</div>
              <div style={{ fontSize:10, color:D.txt3, fontWeight:600, textTransform:"uppercase", letterSpacing:".08em" }}>{l}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Score tables */}
      <div className="fu2" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        <Card accent={D.mint}>
          <SLabel color={D.mint}>Scaler · Scores</SLabel>
          <ScoreTable rows={scalerRows} color={D.mint}/>
        </Card>
        <Card accent={D.amber}>
          <SLabel color={D.amber}>IITM · Scores</SLabel>
          <ScoreTable rows={iitmRows} color={D.amber}/>
        </Card>
      </div>
    </div>
  );
}

/* ── TODAY ─────────────────────────────────────────────────── */
function Today({ days, setDays, subjects, setSubjects, checked, setChecked }) {
  const [note, setNote]   = useState(days[toDay()]?.note || "");
  const [ns, setNs]       = useState("");
  const [nd, setNd]       = useState("scaler");
  const [saved, setSaved] = useState(false);
  const degC = d => d==="scaler"?"mint":d==="iitm"?"amber":"blue";
  const tog  = i => setChecked(p=>({...p,[i]:!p[i]}));
  const addS = () => { if(!ns.trim())return; setSubjects([...subjects,{name:ns.trim(),degree:nd}]); setNs(""); };
  const logIt= () => {
    const ch = subjects.filter((_,i)=>checked[i]).map(s=>s.name);
    setDays({...days,[toDay()]:{note,checked:ch,ts:new Date().toISOString()}});
    setSaved(true); setTimeout(()=>setSaved(false),3000);
  };
  const done   = subjects.filter((_,i)=>checked[i]).length;
  const logged = !!days[toDay()];

  return (
    <div style={{ display:"grid", gridTemplateColumns:"3fr 2fr", gap:16 }}>
      <div>
        <Card accent glow={saved} className="fu">
          <SLabel>Today · {new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"short"})}</SLabel>

          {subjects.length>0 && (
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18 }}>
              <div style={{ flex:1, height:6, background:D.line, borderRadius:4, overflow:"hidden" }}>
                <div style={{ width:(done/subjects.length*100)+"%", height:"100%", background:`linear-gradient(90deg,${D.mintD},${D.mint})`, borderRadius:4, transition:"width .4s", boxShadow:done>0?`0 0 10px ${D.mint}40`:"none" }}/>
              </div>
              <span style={{ fontSize:12, color:D.txt2, fontWeight:600 }}>{done}/{subjects.length}</span>
            </div>
          )}

          {subjects.length===0
            ? <div style={{ padding:"24px 0", color:D.txt3, fontSize:13, fontStyle:"italic" }}>No subjects yet — add them on the right →</div>
            : subjects.map((s,i)=>{
                const d2=!!checked[i];
                return (
                  <div key={i} onClick={()=>tog(i)} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px", marginBottom:8, border:`1.5px solid ${d2?D.mint+"45":D.line}`, borderRadius:14, cursor:"pointer", background:d2?D.mintG:D.bg1, transition:"all .2s" }}>
                    <div style={{ width:22, height:22, borderRadius:"50%", border:`2px solid ${d2?D.mint:D.line2}`, background:d2?D.mint:"transparent", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, color:"#0a0a0a", fontWeight:800, flexShrink:0, boxShadow:d2?`0 0 12px ${D.mint}55`:"none", transition:"all .2s" }}>{d2?"✓":""}</div>
                    <span style={{ flex:1, fontWeight:d2?600:500, color:d2?D.mint:D.txt, fontSize:14 }}>{s.name}</span>
                    <Chip color={degC(s.degree)}>{s.degree}</Chip>
                  </div>
                );
              })
          }

          <div style={{ marginTop:18, marginBottom:16 }}>
            <div style={{ fontSize:11, fontWeight:700, color:D.txt3, textTransform:"uppercase", letterSpacing:".1em", marginBottom:8 }}>Session notes</div>
            <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="What did you cover today..."/>
          </div>
          <div style={{ display:"flex", gap:10, alignItems:"center" }}>
            <Btn v={saved?"outline":"mint"} onClick={logIt}>{saved?"✓ Logged":"Log today"}</Btn>
            {saved && <span style={{ fontSize:12, color:D.mint, fontWeight:600 }}>Streak updated!</span>}
          </div>
        </Card>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        <Card className="fu1">
          <SLabel>Subjects</SLabel>
          <div style={{ display:"flex", flexWrap:"wrap", gap:7, marginBottom:16, minHeight:32 }}>
            {subjects.length===0 && <span style={{ fontSize:12, color:D.txt4 }}>No subjects yet</span>}
            {subjects.map((s,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"center", gap:6, background:D.bg2, border:`1.5px solid ${D.line}`, borderRadius:20, padding:"5px 12px" }}>
                <Chip color={degC(s.degree)}>{s.degree[0].toUpperCase()}</Chip>
                <span style={{ fontSize:12, fontWeight:600 }}>{s.name}</span>
                <span onClick={()=>setSubjects(subjects.filter((_,j)=>j!==i))} style={{ color:D.txt3, cursor:"pointer", marginLeft:2, fontSize:16, lineHeight:1 }}>×</span>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:8, marginBottom:10 }}>
            <input value={ns} onChange={e=>setNs(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addS()} placeholder="Subject name..."/>
            <select value={nd} onChange={e=>setNd(e.target.value)} style={{ width:114 }}>
              <option value="scaler">Scaler</option>
              <option value="iitm">IITM</option>
              <option value="general">General</option>
            </select>
          </div>
          <Btn v="outline" sz="sm" onClick={addS}>+ Add</Btn>
        </Card>

        {logged && (
          <Card glow className="fu2">
            <SLabel>Logged ✓</SLabel>
            {days[toDay()].checked?.length>0 && (
              <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:10 }}>
                {days[toDay()].checked.map((s,i)=><Chip key={i} color="mint">{s}</Chip>)}
              </div>
            )}
            {days[toDay()].note && <div style={{ fontSize:12, color:D.txt2, lineHeight:1.7, fontStyle:"italic" }}>"{days[toDay()].note}"</div>}
          </Card>
        )}
      </div>
    </div>
  );
}

/* ── GRADES PAGE ───────────────────────────────────────────── */
function GradesPage({ degree, termList, grades, setGrades, accent }) {
  const [selYear,  setSelYear]  = useState(1);
  const [selTerm,  setSelTerm]  = useState(termList[0]);
  const [input,    setInput]    = useState("");
  const [editKey,  setEditKey]  = useState(null); // key being edited
  const [editVal,  setEditVal]  = useState("");
  const [msg,      setMsg]      = useState("");

  const termListForYear = termList.filter(t => t.startsWith(`Y${selYear}`));

  // keep selTerm in sync when year changes
  const changeYear = y => {
    setSelYear(y);
    setSelTerm(termList.filter(t=>t.startsWith(`Y${y}`))[0]);
    setEditKey(null);
  };

  const save = () => {
    if (!input.trim()) return;
    setGrades({ ...grades, [selTerm]: input.trim() });
    setInput(""); setMsg("Saved ✓"); setTimeout(()=>setMsg(""),2000);
  };

  const startEdit = (key) => {
    setEditKey(key);
    setEditVal(grades[key] ?? "");
  };

  const commitEdit = (key) => {
    if (editVal.trim()) setGrades({ ...grades, [key]: editVal.trim() });
    else { const g = { ...grades }; delete g[key]; setGrades(g); }
    setEditKey(null); setEditVal("");
  };

  const del = key => { const g={...grades}; delete g[key]; setGrades(g); };

  return (
    <div>
      {/* Year tabs */}
      <div style={{ display:"flex", gap:8, marginBottom:20 }}>
        {YEARS.map(y => (
          <button key={y} onClick={()=>changeYear(y)} style={{ padding:"8px 22px", borderRadius:12, border:`1.5px solid ${selYear===y?accent+"60":D.line}`, background:selYear===y?accent+"15":"transparent", color:selYear===y?accent:D.txt2, fontFamily:FONT, fontWeight:700, fontSize:13, cursor:"pointer", transition:"all .18s" }}>
            Year {y}
          </button>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"200px 1fr", gap:16 }}>
        {/* Term list */}
        <Card>
          <SLabel color={accent}>Terms</SLabel>
          {termListForYear.map(tk => {
            const score = grades[tk];
            const active = selTerm===tk;
            return (
              <div key={tk} onClick={()=>setSelTerm(tk)} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"11px 14px", marginBottom:6, borderRadius:12, cursor:"pointer", background:active?`${accent}12`:D.bg1, border:`1.5px solid ${active?accent+"45":D.line}`, transition:"all .2s" }}>
                <span style={{ fontSize:13, fontWeight:active?700:500, color:active?accent:D.txt }}>{tk.slice(2)}</span>
                {score!=null ? <Chip color={degree==="scaler"?"mint":"amber"}>{score}</Chip> : <span style={{ fontSize:11, color:D.txt4 }}>—</span>}
              </div>
            );
          })}
        </Card>

        {/* Score panel */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>

          {/* Input card */}
          <Card accent={accent} style={{ borderColor:accent+"25" }}>
            <SLabel color={accent}>Year {selYear} · {selTerm.slice(2)} · Enter Score</SLabel>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <input
                value={input}
                onChange={e=>setInput(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&save()}
                placeholder={`Score for ${selTerm.slice(2)} (e.g. 8.5, 85, A+)...`}
                style={{ flex:1 }}
              />
              <Btn v={degree==="scaler"?"mint":"amber"} onClick={save}>Save</Btn>
              {msg && <span style={{ fontSize:12, color:accent, fontWeight:600, whiteSpace:"nowrap" }}>{msg}</span>}
            </div>
            {grades[selTerm]!=null && (
              <div style={{ marginTop:14, padding:"12px 16px", background:D.bg1, borderRadius:12, border:`1.5px solid ${accent}20`, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div>
                  <div style={{ fontSize:11, color:D.txt3, fontWeight:600, textTransform:"uppercase", letterSpacing:".1em", marginBottom:4 }}>Current score</div>
                  {editKey===selTerm
                    ? <input value={editVal} onChange={e=>setEditVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&commitEdit(selTerm)} style={{ fontSize:24, fontWeight:800, width:"100%", padding:"4px 8px", borderRadius:8 }} autoFocus/>
                    : <div style={{ fontSize:28, fontWeight:800, color:accent, letterSpacing:"-1px" }}>{grades[selTerm]}</div>
                  }
                </div>
                <div style={{ display:"flex", gap:8 }}>
                  {editKey===selTerm
                    ? <><Btn v={degree==="scaler"?"mint":"amber"} sz="sm" onClick={()=>commitEdit(selTerm)}>Save</Btn><Btn v="ghost" sz="sm" onClick={()=>setEditKey(null)}>Cancel</Btn></>
                    : <><Btn v="ghost" sz="sm" onClick={()=>startEdit(selTerm)}>Edit</Btn><Btn v="danger" sz="sm" onClick={()=>del(selTerm)}>Delete</Btn></>
                  }
                </div>
              </div>
            )}
          </Card>

          {/* All scores for selected year */}
          <Card>
            <SLabel color={accent}>Year {selYear} · All Scores</SLabel>
            {termListForYear.every(tk => grades[tk]==null)
              ? <div style={{ padding:"24px 0", textAlign:"center", color:D.txt4, fontSize:13 }}>No scores for Year {selYear} yet</div>
              : (
                <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
                  {termListForYear.map(tk => {
                    const score = grades[tk];
                    const isEd  = editKey===tk;
                    return (
                      <div key={tk} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"13px 0", borderBottom:`1px solid ${D.line}` }}>
                        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                          <div style={{ width:38, height:38, borderRadius:10, background:score!=null?`${accent}15`:D.bg2, border:`1.5px solid ${score!=null?accent+"30":D.line}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:score!=null?accent:D.txt4 }}>{tk.slice(2)}</div>
                          <div>
                            <div style={{ fontSize:13, fontWeight:600, color:D.txt }}>Year {selYear} · {tk.slice(2)}</div>
                            <div style={{ fontSize:11, color:D.txt3 }}>{score!=null?"Score recorded":"Not entered yet"}</div>
                          </div>
                        </div>
                        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                          {score!=null && (
                            isEd
                              ? <input value={editVal} onChange={e=>setEditVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&commitEdit(tk)} style={{ width:100, fontSize:14, fontWeight:700, padding:"5px 10px", borderRadius:8 }} autoFocus/>
                              : <span style={{ fontSize:18, fontWeight:800, color:accent, letterSpacing:"-.5px" }}>{score}</span>
                          )}
                          {score!=null && (
                            isEd
                              ? <><Btn v={degree==="scaler"?"mint":"amber"} sz="sm" onClick={()=>commitEdit(tk)}>✓</Btn><Btn v="ghost" sz="sm" onClick={()=>setEditKey(null)}>✕</Btn></>
                              : <><Btn v="ghost" sz="sm" onClick={()=>startEdit(tk)}>Edit</Btn><Btn v="danger" sz="sm" onClick={()=>del(tk)}>Delete</Btn></>
                          )}
                          {score==null && <span style={{ fontSize:12, color:D.txt4 }}>—</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            }
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ── WINS ──────────────────────────────────────────────────── */
const MS = [
  { id:"m1", icon:"◆", title:"First step",     desc:"Logged your first study day",         col:D.mint,  check:s=>Object.keys(s.days).length>=1 },
  { id:"m2", icon:"◈", title:"Week warrior",   desc:"Achieved a 7-day streak",             col:D.blue,  check:s=>{ let x=0,d=new Date(); while(s.days[d.toISOString().slice(0,10)]){x++;d.setDate(d.getDate()-1);} return x>=7; } },
  { id:"m3", icon:"▲", title:"30-day streak",  desc:"Studied 30 days in a row",            col:D.amber, check:s=>{ let x=0,d=new Date(); while(s.days[d.toISOString().slice(0,10)]){x++;d.setDate(d.getDate()-1);} return x>=30; } },
  { id:"m4", icon:"●", title:"Half century",   desc:"50 total study days",                 col:D.mint,  check:s=>Object.keys(s.days).length>=50 },
  { id:"m5", icon:"◉", title:"Centurion",      desc:"100 total study days",                col:D.mint,  check:s=>Object.keys(s.days).length>=100 },
  { id:"m6", icon:"✦", title:"Dual degree",    desc:"Scores logged in both Scaler & IITM", col:D.blue,  check:s=>Object.values(s.sG).some(v=>v!=null)&&Object.values(s.iG).some(v=>v!=null) },
  { id:"m7", icon:"★", title:"All terms Y1",   desc:"Scores entered for all Year 1 terms", col:D.amber, check:s=>{ const sk=Object.keys(s.sG).filter(k=>k.startsWith("Y1")); return sk.every(k=>s.sG[k]!=null); } },
  { id:"m8", icon:"■", title:"Consistent",     desc:"80%+ study rate over 30 days",        col:D.mint,  check:s=>{ let c=0; for(let i=0;i<30;i++){const d=new Date();d.setDate(d.getDate()-i);if(s.days[d.toISOString().slice(0,10)])c++;} return c/30>=0.8; } },
];

function Wins({ appState, achs, setAchs }) {
  const [t,setT]=useState(""); const [desc2,setDesc2]=useState("");
  const add = () => { if(!t.trim())return; setAchs([...achs,{title:t.trim(),desc:desc2,date:toDay()}]); setT("");setDesc2(""); };
  const earned = MS.filter(m=>m.check(appState));

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"3fr 2fr", gap:14, marginBottom:14 }}>
        <Card className="fu">
          <SLabel>Personal Wins</SLabel>
          {achs.length===0 && <p style={{ fontSize:13,color:D.txt4,marginBottom:14 }}>Log your personal milestones — projects, competitions, anything.</p>}
          {achs.length>0 && (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))", gap:9, marginBottom:16 }}>
              {achs.map((a,i)=>(
                <div key={i} style={{ background:D.mintG,border:`1.5px solid ${D.mint}22`,borderRadius:14,padding:"14px 16px" }}>
                  <div style={{ fontSize:19,color:D.mint,marginBottom:8,textShadow:`0 0 10px ${D.mint}` }}>★</div>
                  <div style={{ fontSize:13,fontWeight:700,marginBottom:4 }}>{a.title}</div>
                  {a.desc&&<div style={{ fontSize:11,color:D.txt2,lineHeight:1.5 }}>{a.desc}</div>}
                  <div style={{ display:"flex",justifyContent:"space-between",marginTop:10 }}>
                    <span style={{ fontSize:10,color:D.txt4 }}>{a.date}</span>
                    <span onClick={()=>setAchs(achs.filter((_,j)=>j!==i))} style={{ cursor:"pointer",color:D.txt4,fontSize:15 }}>×</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div style={{ display:"flex",gap:9,flexWrap:"wrap" }}>
            <input value={t} onChange={e=>setT(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="Title..." style={{ flex:1,minWidth:130 }}/>
            <input value={desc2} onChange={e=>setDesc2(e.target.value)} placeholder="Description..." style={{ flex:1,minWidth:130 }}/>
            <Btn v="mint" onClick={add}>+ Add</Btn>
          </div>
        </Card>

        <Card accent glow className="fu1">
          <SLabel>Milestones</SLabel>
          <div style={{ fontSize:48,fontWeight:800,color:D.mint,letterSpacing:"-2px",marginBottom:8 }}>
            {earned.length}<span style={{ fontSize:16,color:D.txt3,letterSpacing:0 }}>/{MS.length}</span>
          </div>
          <div style={{ height:6,background:D.line,borderRadius:4,overflow:"hidden",marginBottom:10 }}>
            <div style={{ width:(earned.length/MS.length*100)+"%",height:"100%",background:D.mint,borderRadius:4,transition:"width .6s" }}/>
          </div>
          <div style={{ fontSize:12,color:D.txt2,fontWeight:500 }}>{MS.length-earned.length} remaining</div>
        </Card>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10 }}>
        {MS.map(m=>{
          const e=m.check(appState);
          return (
            <Card key={m.id} style={{ border:`1.5px solid ${e?m.col+"30":D.line}`,background:e?`${m.col}06`:D.card,transition:"all .25s",padding:"18px 20px" }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10 }}>
                <div style={{ width:36,height:36,borderRadius:10,background:e?`${m.col}15`:D.bg2,border:`1.5px solid ${e?m.col+"35":D.line}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,color:e?m.col:D.txt4,boxShadow:e?`0 0 12px ${m.col}25`:"none",transition:"all .25s" }}>{m.icon}</div>
                {e&&<Chip color={m.col===D.mint?"mint":m.col===D.amber?"amber":"blue"}>earned</Chip>}
              </div>
              <div style={{ fontSize:13,fontWeight:700,marginBottom:3,color:e?D.txt:D.txt2 }}>{m.title}</div>
              <div style={{ fontSize:11,color:D.txt3,lineHeight:1.5 }}>{m.desc}</div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ── LOG ───────────────────────────────────────────────────── */
function Log({ days, setDays }) {
  const entries = Object.entries(days).sort((a,b)=>b[0].localeCompare(a[0]));
  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18 }}>
        <span style={{ fontSize:13,color:D.txt2,fontWeight:600 }}>{entries.length} sessions logged</span>
        {entries.length>0&&<Btn v="danger" sz="sm" onClick={()=>{ if(window.confirm("Clear all logs?"))setDays({}); }}>Clear all</Btn>}
      </div>
      {entries.length===0
        ?<Card><div style={{ padding:"48px 0",textAlign:"center",color:D.txt4,fontSize:13 }}>No sessions yet — start studying! ✦</div></Card>
        :entries.map(([date,data],i)=>(
          <div key={date} style={{ marginBottom:9,animation:`fadeUp .35s ${Math.min(i*.03,.24)}s both` }}>
            <Card style={{ padding:"16px 22px" }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start" }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:12,fontWeight:700,color:D.mint,marginBottom:6 }}>{fmtShort(date)}</div>
                  <div style={{ fontSize:13,color:data.note?D.txt:D.txt4,lineHeight:1.7,fontStyle:data.note?"normal":"italic" }}>{data.note||"No notes"}</div>
                  {data.checked?.length>0&&(
                    <div style={{ display:"flex",gap:5,flexWrap:"wrap",marginTop:9 }}>
                      {data.checked.map((s,j)=><Chip key={j} color="mint">{s}</Chip>)}
                    </div>
                  )}
                </div>
                <span onClick={()=>{ const u={...days};delete u[date];setDays(u); }} style={{ cursor:"pointer",color:D.txt3,fontSize:18,marginLeft:16 }}>×</span>
              </div>
            </Card>
          </div>
        ))
      }
    </div>
  );
}

/* ── ROOT ──────────────────────────────────────────────────── */
export default function App() {
  const [tab, setTab] = useState("home");
  const [days,     setDays]     = useLS("sp2_days",    {});
  const [subjects, setSubjects] = useLS("sp2_subjects", []);
  // flat key-value: "Y1T1" -> "8.5"  (string score, anything the user types)
  const initScaler = Object.fromEntries(YEARS.flatMap(y=>SCALER_TERMS.map(t=>[`Y${y}${t}`,null])));
  const initIitm   = Object.fromEntries(YEARS.flatMap(y=>IITM_TERMS.map(t=>[`Y${y}${t}`,null])));
  const [scalerG,  setScalerG]  = useLS("sp2_scaler", initScaler);
  const [iitmG,    setIitmG]    = useLS("sp2_iitm",   initIitm);
  const [checked,  setCheckedR] = useLS("sp2_checked", {});
  const [achs,     setAchs]     = useLS("sp2_achs",    []);

  const setChecked = v => setCheckedR(typeof v==="function"?v(checked):v);
  const appState   = { days, subjects, sG:scalerG, iG:iitmG };

  const scalerTermKeys = YEARS.flatMap(y=>SCALER_TERMS.map(t=>`Y${y}${t}`));
  const iitmTermKeys   = YEARS.flatMap(y=>IITM_TERMS.map(t=>`Y${y}${t}`));

  return (
    <>
      <style>{GS}</style>
      <div style={{ minHeight:"100vh", background:D.bg }}>
        <Nav tab={tab} setTab={setTab}/>
        <div style={{ maxWidth:1040, margin:"0 auto", padding:"36px 28px" }}>
          {tab==="home"   && <Home days={days} scalerG={scalerG} iitmG={iitmG}/>}
          {tab==="today"  && <Today days={days} setDays={setDays} subjects={subjects} setSubjects={setSubjects} checked={checked} setChecked={setChecked}/>}
          {tab==="scaler" && <GradesPage degree="scaler" termList={scalerTermKeys} grades={scalerG} setGrades={setScalerG} accent={D.mint}/>}
          {tab==="iitm"   && <GradesPage degree="iitm"   termList={iitmTermKeys}   grades={iitmG}   setGrades={setIitmG}   accent={D.amber}/>}
          {tab==="wins"   && <Wins appState={appState} achs={achs} setAchs={setAchs}/>}
          {tab==="log"    && <Log days={days} setDays={setDays}/>}
        </div>
      </div>
    </>
  );
}
