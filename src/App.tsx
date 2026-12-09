import { useMemo, useRef, useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";

type Page =
  | "Dashboard"
  | "Dataset Explorer"
  | "Statistical Analyzer"
  | "Visualization Studio"
  | "AI Prediction Engine"
  | "Scientific Lab"
  | "Reports"
  | "Settings";

type IconName =
  | "grid" | "database" | "sigma" | "chart" | "brain" | "flask" | "file" | "settings"
  | "search" | "bell" | "chevron" | "upload" | "plus" | "arrow" | "spark"
  | "check" | "more" | "download" | "refresh" | "trash" | "filter" | "play"
  | "save" | "help" | "user" | "sun" | "info" | "x" | "warning" | "table";

const paths: Record<IconName, React.ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></>,
  sigma: <path d="M18 4H6l6 8-6 8h12"/>,
  chart: <><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-6"/><path d="M22 20H2"/></>,
  brain: <><path d="M9.5 4.5A3 3 0 0 0 5 7a3 3 0 0 0-1 5.7A3.5 3.5 0 0 0 9.5 18"/><path d="M14.5 4.5A3 3 0 0 1 19 7a3 3 0 0 1 1 5.7 3.5 3.5 0 0 1-5.5 5.3"/><path d="M9.5 4.5v15M14.5 4.5v15M7 9h2.5M14.5 14H18"/></>,
  flask: <><path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 16h10"/></>,
  file: <><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 13h6M9 17h6"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
  chevron: <path d="m9 18 6-6-6-6"/>, upload: <><path d="M12 16V4m0 0L7 9m5-5 5 5"/><path d="M4 15v5h16v-5"/></>,
  plus: <path d="M12 5v14M5 12h14"/>, arrow: <path d="m9 18 6-6-6-6"/>,
  spark: <><path d="m12 3 1.3 4.2L17 9l-3.7 1.8L12 15l-1.3-4.2L7 9l3.7-1.8z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z"/></>,
  check: <path d="m5 12 4 4L19 6"/>, more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  download: <><path d="M12 3v12m0 0 5-5m-5 5-5-5"/><path d="M4 19h16"/></>, refresh: <><path d="M20 7v5h-5"/><path d="M18.5 16a8 8 0 1 1 .8-7"/></>,
  trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/></>,
  filter: <path d="M3 5h18l-7 8v6l-4 2v-8z"/>, play: <path d="m8 5 11 7-11 7z"/>,
  save: <><path d="M5 3h12l2 2v16H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/></>,
  help: <><circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.4 2.4 0 1 1 3 2.3c-.8.3-.8 1-.8 1.7M12 17h.01"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>, sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></>, x: <path d="m6 6 12 12M18 6 6 18"/>,
  warning: <><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></>, table: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/></>,
};

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>;
}

const nav: { page: Page; icon: IconName }[] = [
  { page: "Dashboard", icon: "grid" }, { page: "Dataset Explorer", icon: "database" },
  { page: "Statistical Analyzer", icon: "sigma" }, { page: "Visualization Studio", icon: "chart" },
  { page: "AI Prediction Engine", icon: "brain" }, { page: "Scientific Lab", icon: "flask" },
  { page: "Reports", icon: "file" }, { page: "Settings", icon: "settings" },
];

const dataRows = [
  ["SMP-001", "24.7", "6.81", "0.342", "Coastal", "Valid"],
  ["SMP-002", "25.2", "6.94", "0.365", "Coastal", "Valid"],
  ["SMP-003", "23.9", "7.12", "0.318", "Estuary", "Review"],
  ["SMP-004", "26.1", "6.77", "0.391", "Coastal", "Valid"],
  ["SMP-005", "24.4", "7.03", "0.329", "Offshore", "Valid"],
  ["SMP-006", "27.0", "6.68", "0.412", "Estuary", "Valid"],
  ["SMP-007", "25.8", "6.89", "0.378", "Offshore", "Valid"],
];

function Button({ children, icon, kind = "primary", onClick, disabled = false }: { children: React.ReactNode; icon?: IconName; kind?: "primary" | "secondary" | "ghost" | "danger"; onClick?: () => void; disabled?: boolean }) {
  return <button className={`btn ${kind}`} onClick={onClick} disabled={disabled}>{icon && <Icon name={icon} size={16}/>}<span>{children}</span></button>;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>;
}

function SectionTitle({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return <div className="section-title"><div><h2>{title}</h2>{sub && <p>{sub}</p>}</div>{action}</div>;
}

function Select({ label, children, value, onChange }: { label?: string; children: React.ReactNode; value?: string; onChange?: (v: string) => void }) {
  return <label className="field">{label && <span>{label}</span>}<select value={value} onChange={e => onChange?.(e.target.value)}>{children}</select></label>;
}

function Metric({ label, value, detail, icon, tone = "blue" }: { label: string; value: string; detail?: string; icon?: IconName; tone?: string }) {
  return <Card className="metric"><div className={`metric-icon ${tone}`}>{icon && <Icon name={icon}/>}</div><div className="metric-copy"><p>{label}</p><strong>{value}</strong>{detail && <small>{detail}</small>}</div></Card>;
}

function LineChart({ compact = false, purple = false }: { compact?: boolean; purple?: boolean }) {
  const values = purple ? [62, 50, 48, 42, 35, 29, 24, 31, 20, 17] : [72, 58, 62, 44, 49, 31, 39, 24, 28, 13];
  const points = values.map((v, i) => `${i * 11.1},${v}`).join(" ");
  return <svg className={compact ? "chart-svg compact" : "chart-svg"} viewBox="0 0 100 82" preserveAspectRatio="none" aria-label="Data trend chart">
    {[15, 35, 55, 75].map(y => <line key={y} x1="0" x2="100" y1={y} y2={y} className="gridline"/>)}
    <defs><linearGradient id={purple ? "fillp" : "fillb"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={purple ? "#8b5cf6" : "#3987ff"} stopOpacity=".25"/><stop offset="1" stopColor={purple ? "#8b5cf6" : "#3987ff"} stopOpacity="0"/></linearGradient></defs>
    <polygon points={`0,82 ${points} 100,82`} fill={`url(#${purple ? "fillp" : "fillb"})`}/>
    <polyline points={points} fill="none" stroke={purple ? "#8b5cf6" : "#3987ff"} strokeWidth="1.4" vectorEffect="non-scaling-stroke"/>
    {values.map((v,i) => <circle key={i} cx={i*11.1} cy={v} r="1.4" fill="#11182b" stroke={purple ? "#a78bfa" : "#60a5fa"} strokeWidth=".7"/>)}
  </svg>;
}

function BarChart() {
  return <svg className="chart-svg" viewBox="0 0 100 82" preserveAspectRatio="none">
    {[15,35,55,75].map(y=><line key={y} x1="0" x2="100" y1={y} y2={y} className="gridline"/>)}
    {[42,60,28,51,22,35,16].map((v,i)=><rect key={i} x={6+i*14} y={v} width="8" height={76-v} rx="1" fill={i===4 ? "#8b5cf6" : "#3987ff"} opacity={.65+i*.04}/>)}
  </svg>;
}

function Badge({ children, tone = "green" }: { children: React.ReactNode; tone?: "green" | "blue" | "amber" | "purple" | "gray" }) {
  return <span className={`badge ${tone}`}><i/>{children}</span>;
}

function Dashboard({ go, notify }: { go: (p: Page) => void; notify: (s: string) => void }) {
  const activities = [
    ["database", "Ocean_Samples_2024.csv", "Dataset imported", "12 min ago", "blue"],
    ["sigma", "Statistical analysis completed", "Temperature column", "1 hr ago", "purple"],
    ["brain", "Linear Regression trained", "R² score: 0.942", "3 hrs ago", "green"],
    ["file", "Quality report generated", "Water Quality Study", "Yesterday", "amber"],
  ] as const;
  return <div className="page">
    <div className="hero"><div><Badge tone="blue">SCIENTIFIC WORKSPACE</Badge><h1>Welcome to <em>SciSense AI</em></h1><p>Your intelligent workspace for scientific computing and data exploration.</p></div><Button icon="upload" onClick={() => go("Dataset Explorer")}>Import dataset</Button></div>
    <div className="metric-grid">
      <Metric label="Total datasets" value="12" detail="+2 this month" icon="database" tone="blue"/>
      <Metric label="Records analyzed" value="128.4K" detail="+18.2% from last month" icon="table" tone="purple"/>
      <Metric label="Models trained" value="28" detail="92.4% avg. accuracy" icon="brain" tone="green"/>
      <Metric label="Reports generated" value="46" detail="8 this month" icon="file" tone="amber"/>
    </div>
    <div className="dashboard-grid">
      <Card className="trend-card"><SectionTitle title="Data overview" sub="Measurement trends across active datasets" action={<select className="mini-select"><option>Last 30 days</option></select>}/><div className="chart-wrap"><div className="axis-y"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><LineChart/></div><div className="axis-x"><span>May 01</span><span>May 07</span><span>May 14</span><span>May 21</span><span>May 28</span></div><div className="chart-legend"><span><i className="dot blue"/>Temperature</span><span><i className="dot purple"/>Conductivity</span></div></Card>
      <Card><SectionTitle title="Recent activity" action={<button className="text-btn" onClick={() => notify("You're all caught up.")}>View all</button>}/><div className="activity-list">{activities.map(([icon,title,sub,time,tone])=><div className="activity" key={title}><div className={`activity-icon ${tone}`}><Icon name={icon}/></div><div><strong>{title}</strong><p>{sub}</p></div><time>{time}</time></div>)}</div></Card>
    </div>
    <Card><SectionTitle title="Quick actions" sub="Jump back into your scientific workflow"/><div className="quick-grid">{[
      ["upload","Import dataset","CSV or Excel","Dataset Explorer"],["sigma","Run analysis","Descriptive statistics","Statistical Analyzer"],["chart","Create chart","Visualize patterns","Visualization Studio"],["brain","Train AI model","Build predictions","AI Prediction Engine"],["flask","Scientific lab","Calculate & solve","Scientific Lab"]
    ].map(([i,t,s,p])=><button className="quick-action" key={t} onClick={()=>go(p as Page)}><span><Icon name={i as IconName}/></span><div><strong>{t}</strong><small>{s}</small></div><Icon name="arrow" size={15}/></button>)}</div></Card>
    <Card><SectionTitle title="Recent datasets" sub="Your latest imported data" action={<button className="text-btn" onClick={()=>go("Dataset Explorer")}>View all datasets <Icon name="arrow" size={14}/></button>}/><table><thead><tr><th>Dataset</th><th>Records</th><th>Columns</th><th>Imported</th><th>Status</th><th/></tr></thead><tbody>{[
      ["Ocean_Samples_2024.csv","24,840","18","May 28, 2025"],["Climate_Observations.xlsx","18,392","24","May 24, 2025"],["Lab_Results_Q2.csv","8,714","12","May 20, 2025"]
    ].map(r=><tr key={r[0]}><td><div className="file-cell"><span><Icon name="table" size={16}/></span><strong>{r[0]}</strong></div></td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td><Badge>Ready</Badge></td><td><button className="icon-btn"><Icon name="more"/></button></td></tr>)}</tbody></table></Card>
  </div>;
}

function DatasetExplorer({ notify, confirm }: { notify: (s: string, e?: boolean) => void; confirm: (title: string, body: string, action: () => void) => void }) {
  const [uploading,setUploading] = useState(false); const [search,setSearch] = useState(""); const fileRef=useRef<HTMLInputElement>(null);
  const upload=()=>{ setUploading(true); setTimeout(()=>{setUploading(false);notify("Dataset imported successfully.");},1200); };
  const rows=dataRows.filter(r=>r.some(c=>c.toLowerCase().includes(search.toLowerCase())));
  return <div className="page">
    <div className="page-heading"><div><h1>Dataset Explorer</h1><p>Import, inspect and prepare your scientific data.</p></div><div className="actions"><Button icon="refresh" kind="secondary" onClick={()=>notify("Dataset reloaded.")}>Reload</Button><Button icon="download" onClick={()=>notify("Dataset exported as CSV.")}>Export</Button></div></div>
    <Card className="upload-card"><input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" hidden onChange={upload}/><div className="upload-icon"><Icon name="upload" size={25}/></div><div><strong>{uploading ? "Importing Ocean_Samples_2024.csv…" : "Drop a dataset here to begin"}</strong><p>CSV, XLS or XLSX · Maximum file size 50 MB</p>{uploading && <div className="progress"><i style={{width:"68%"}}/></div>}</div><Button kind="secondary" onClick={()=>fileRef.current?.click()} disabled={uploading}>{uploading ? "Uploading 68%" : "Browse files"}</Button></Card>
    <div className="info-strip"><Metric label="Total rows" value="24,840" icon="table"/><Metric label="Columns" value="18" icon="database" tone="purple"/><Metric label="Missing values" value="1.8%" detail="447 cells" icon="warning" tone="amber"/><Metric label="Duplicate rows" value="12" detail="0.05% of data" icon="info" tone="green"/><Metric label="Memory usage" value="4.2 MB" icon="file"/></div>
    <div className="content-split">
      <Card className="table-card"><SectionTitle title="Dataset preview" sub="Ocean_Samples_2024.csv · 24,840 rows" action={<div className="table-tools"><label className="search"><Icon name="search" size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search data…"/></label><button className="icon-btn"><Icon name="filter"/></button></div>}/><div className="table-scroll"><table className="data-table"><thead><tr><th>#</th>{["Sample ID","Temperature","pH Level","Conductivity","Location","Quality"].map((h,i)=><th key={h}>{h}<small>{i===0||i===4 ? "Text" : i===5 ? "Category" : "Decimal"}</small></th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={r[0]}><td>{i+1}</td>{r.map((c,j)=><td key={j}>{j===5?<Badge tone={c==="Review"?"amber":"green"}>{c}</Badge>:c}</td>)}</tr>)}</tbody></table></div><div className="pagination"><span>Showing 1–7 of 24,840 rows</span><div><button>‹</button><button className="active">1</button><button>2</button><button>3</button><button>›</button></div></div></Card>
      <Card className="quality-panel"><SectionTitle title="Data quality" sub="Automated health assessment"/><div className="quality-score"><div className="score-ring">94<small>%</small></div><div><strong>Excellent quality</strong><p>Your dataset is analysis-ready.</p></div></div>{[["Completeness","98.2%","green"],["Uniqueness","99.9%","blue"],["Type consistency","100%","purple"],["Valid ranges","96.4%","amber"]].map(([n,v,c])=><div className="quality-row" key={n}><div><span>{n}</span><strong>{v}</strong></div><div className="bar"><i className={c} style={{width:v}}/></div></div>)}<div className="quality-actions"><Button kind="secondary" icon="spark" onClick={()=>notify("Data cleaning plan generated.")}>Clean dataset</Button><Button kind="danger" icon="trash" onClick={()=>confirm("Remove this dataset?","Ocean_Samples_2024.csv and its cached analyses will be removed.",()=>notify("Dataset removed."))}>Remove</Button></div></Card>
    </div>
  </div>;
}

const stats=[["Mean","24.87","Average of all values"],["Median","24.70","Middle ordered value"],["Mode","24.40","Most frequent value"],["Minimum","18.20","Lowest observed value"],["Maximum","31.60","Highest observed value"],["Range","13.40","Maximum minus minimum"],["Variance","7.82","Average squared deviation"],["Std. deviation","2.80","Spread around the mean"]];

function StatisticalAnalyzer({ notify }: { notify:(s:string)=>void }) {
  const [calculated,setCalculated]=useState(true);
  return <div className="page"><div className="page-heading"><div><h1>Statistical Analyzer</h1><p>Discover meaningful patterns with descriptive and advanced statistics.</p></div><div className="actions"><Button kind="ghost" onClick={()=>setCalculated(false)}>Reset</Button><Button icon="download" kind="secondary" onClick={()=>notify("Statistical results exported.")}>Export results</Button><Button icon="play" onClick={()=>{setCalculated(false);setTimeout(()=>{setCalculated(true);notify("Analysis completed.");},700)}}>Calculate statistics</Button></div></div>
    <Card className="control-bar"><Select label="Active dataset"><option>Ocean_Samples_2024.csv</option><option>Climate_Observations.xlsx</option></Select><Select label="Numerical column"><option>Temperature (°C)</option><option>pH Level</option><option>Conductivity</option></Select><Select label="Confidence level"><option>95%</option><option>99%</option></Select><div className="status-callout"><Icon name={calculated?"check":"refresh"}/><div><strong>{calculated?"Analysis complete":"Calculating…"}</strong><small>{calculated?"24,840 valid observations":"Processing dataset"}</small></div></div></Card>
    {calculated ? <><div className="stats-grid">{stats.map(([a,b,c],i)=><Card className="stat-result" key={a}><span>{a}</span><strong>{b}{i<6&&i!==2?<small> °C</small>:null}</strong><p>{c}</p></Card>)}</div>
    <div className="analysis-grid"><Card><SectionTitle title="Value distribution" sub="Temperature (°C) · Normal curve overlay"/><div className="histogram"><BarChart/></div><div className="axis-x"><span>18</span><span>21</span><span>24</span><span>27</span><span>30</span><span>33</span></div></Card><Card><SectionTitle title="Box plot" sub="Distribution and outliers"/><div className="boxplot"><span>18.2</span><i className="whisker"/><i className="box"><b/></i><i className="whisker right"/><span>31.6</span></div><div className="quartiles">{[["Q1","22.9"],["Q2","24.7"],["Q3","26.8"],["IQR","3.9"]].map(x=><div key={x[0]}><span>{x[0]}</span><strong>{x[1]}</strong></div>)}</div></Card></div>
    <Card><SectionTitle title="Advanced analysis" sub="Relationships and distribution characteristics"/><div className="advanced-grid"><div><h3>Distribution properties</h3>{[["Skewness","0.184","Slight positive skew"],["Kurtosis","−0.312","Platykurtic"],["95th percentile","29.42 °C","Upper threshold"],["Covariance","1.284","With conductivity"]].map(r=><div className="property" key={r[0]}><span>{r[0]}</span><strong>{r[1]}</strong><small>{r[2]}</small></div>)}</div><div><h3>Correlation matrix</h3><div className="heatmap"><span/><span className="h8">.82</span><span className="h4">.41</span><span className="hn">−.27</span><span className="h8">.82</span><span/><span className="h6">.63</span><span className="hn">−.18</span><span className="h4">.41</span><span className="h6">.63</span><span/><span className="h2">.12</span><span className="hn">−.27</span><span className="hn">−.18</span><span className="h2">.12</span><span/></div></div></div></Card></>:<Card className="loading-state"><div className="spinner"/><h2>Computing statistical profile</h2><p>Evaluating distributions, quartiles and correlations…</p></Card>}
  </div>;
}

const chartTypes=[["chart","Line chart"],["chart","Bar chart"],["spark","Scatter plot"],["chart","Histogram"],["grid","Pie chart"],["database","Box plot"],["table","Correlation heatmap"]] as [IconName,string][];
function VisualizationStudio({notify}:{notify:(s:string)=>void}) {
  const [type,setType]=useState("Line chart"); const [generated,setGenerated]=useState(true);
  return <div className="page studio"><div className="page-heading"><div><h1>Visualization Studio</h1><p>Transform scientific data into publication-ready visuals.</p></div><div className="actions"><Button kind="ghost" onClick={()=>setGenerated(false)}>Reset chart</Button><Button icon="download" kind="secondary" onClick={()=>notify("Chart saved as PNG.")}>Save as PNG</Button><Button icon="spark" onClick={()=>{setGenerated(true);notify("Visualization generated.")}}>Generate chart</Button></div></div>
    <div className="studio-layout"><aside className="studio-controls"><Card><SectionTitle title="Chart type"/><div className="chart-types">{chartTypes.map(([i,t])=><button className={type===t?"active":""} key={t} onClick={()=>setType(t)}><Icon name={i}/><span>{t}</span>{type===t&&<Icon name="check" size={14}/>}</button>)}</div></Card><Card><SectionTitle title="Configuration"/><div className="form-stack"><Select label="Dataset"><option>Ocean_Samples_2024.csv</option></Select><Select label="X-axis"><option>Sample date</option><option>Temperature</option></Select><Select label="Y-axis"><option>Temperature (°C)</option><option>pH Level</option></Select><label className="field"><span>Chart title</span><input defaultValue="Ocean temperature trend"/></label><div className="toggle-row"><span>Show legend</span><input type="checkbox" defaultChecked/></div><div className="toggle-row"><span>Show grid</span><input type="checkbox" defaultChecked/></div></div></Card></aside>
    <Card className="canvas"><div className="canvas-head"><div><Badge tone="purple">LIVE PREVIEW</Badge><h2>{type === "Line chart" ? "Ocean temperature trend" : type}</h2><p>Temperature (°C) by sample date · May 2025</p></div><button className="icon-btn"><Icon name="more"/></button></div>{generated?<div className="large-chart">{type==="Bar chart"||type==="Histogram"?<BarChart/>:<LineChart purple={type==="Scatter plot"}/>}<div className="axis-x"><span>May 01</span><span>May 07</span><span>May 14</span><span>May 21</span><span>May 28</span></div><div className="chart-legend"><span><i className="dot blue"/>Temperature °C</span><span>24,840 observations</span></div></div>:<div className="empty-state"><div><Icon name="chart" size={30}/></div><h3>Your canvas is ready</h3><p>Configure the chart and select Generate chart.</p></div>}<div className="canvas-foot"><span><Icon name="info" size={14}/> 1440 × 720 · Matplotlib compatible</span><Button kind="secondary" icon="download" onClick={()=>notify("Chart package exported.")}>Export chart</Button></div></Card></div>
  </div>;
}

function PredictionEngine({notify}:{notify:(s:string,e?:boolean)=>void}) {
  const [trained,setTrained]=useState(false); const [training,setTraining]=useState(false); const [prediction,setPrediction]=useState("");
  const train=()=>{setTraining(true);setTimeout(()=>{setTraining(false);setTrained(true);notify("Model training completed. R² = 0.942");},1400)};
  return <div className="page"><div className="page-heading"><div><h1>AI Prediction Engine</h1><p>Train, evaluate and deploy machine learning models.</p></div><div className="actions"><Badge tone={trained?"green":"amber"}>{trained?"MODEL TRAINED":"MODEL NOT TRAINED"}</Badge><Button icon="save" kind="secondary" disabled={!trained} onClick={()=>notify("Model saved.")}>Save model</Button><Button icon="play" onClick={train} disabled={training}>{training?"Training…":"Train model"}</Button></div></div>
    <div className="ml-layout"><Card><SectionTitle title="Model configuration" sub="Define your training pipeline"/><div className="form-grid"><Select label="Dataset"><option>Ocean_Samples_2024.csv</option></Select><Select label="Target variable"><option>Temperature (°C)</option></Select><label className="field full"><span>Input features</span><div className="tag-input"><b>pH Level <i>×</i></b><b>Conductivity <i>×</i></b><b>Depth <i>×</i></b><span>Add feature…</span></div></label><Select label="Algorithm"><option>Linear Regression</option></Select><label className="field"><span>Train / test split</span><input type="range" min="60" max="90" defaultValue="80"/><small>80% training · 20% testing</small></label></div><div className="algorithm-note"><Icon name="info"/><p><strong>Linear Regression</strong> is fully supported. Tree-based models will appear when validated for production use.</p></div></Card>
    <Card className="training-card"><SectionTitle title="Training status"/>{training?<div className="training-progress"><div className="orb"><Icon name="brain" size={28}/></div><h3>Training model…</h3><p>Optimizing coefficients and evaluating test data</p><div className="progress"><i style={{width:"72%"}}/></div><small>Epoch 72 of 100</small></div>:trained?<div className="trained-state"><div className="success-mark"><Icon name="check" size={26}/></div><h3>Training completed</h3><p>Your model is ready to generate predictions.</p><dl><div><dt>Algorithm</dt><dd>Linear Regression</dd></div><div><dt>Training rows</dt><dd>19,872</dd></div><div><dt>Testing rows</dt><dd>4,968</dd></div><div><dt>Duration</dt><dd>1.34s</dd></div></dl></div>:<div className="empty-state compact"><div><Icon name="brain" size={28}/></div><h3>No trained model</h3><p>Complete the configuration and train your model.</p></div>}</Card></div>
    <div className="metric-grid model-metrics">{[["R² Score",trained?"0.942":"—","Excellent fit"],["MAE",trained?"0.84":"—","Mean absolute error"],["MSE",trained?"1.12":"—","Mean squared error"],["RMSE",trained?"1.06":"—","Root mean squared error"]].map((x,i)=><Metric key={x[0]} label={x[0]} value={x[1]} detail={x[2]} tone={["blue","purple","green","amber"][i]}/>)}</div>
    <div className="analysis-grid"><Card><SectionTitle title="Actual vs. predicted" sub="Testing set performance"/>{trained?<><LineChart/><div className="chart-legend"><span><i className="dot blue"/>Actual</span><span><i className="dot purple"/>Predicted</span></div></>:<div className="locked-chart"><Icon name="brain"/><span>Train a model to view results</span></div>}</Card><Card><SectionTitle title="Make a prediction" sub="Enter new observation values"/><div className="prediction-form">{["pH Level","Conductivity","Depth (m)"].map((x,i)=><label className="field" key={x}><span>{x}</span><input defaultValue={["6.92","0.367","12.5"][i]}/></label>)}<Button icon="spark" disabled={!trained} onClick={()=>{if(trained){setPrediction("25.42 °C");notify("Prediction generated.")}}}>Generate prediction</Button>{prediction&&<div className="prediction-result"><span>Predicted temperature</span><strong>{prediction}</strong><small>95% interval: 23.8 – 27.1 °C</small></div>}</div></Card></div>
  </div>;
}

function ScientificLab({notify}:{notify:(s:string,e?:boolean)=>void}) {
  const [tab,setTab]=useState("Matrix Calculator"); const [result,setResult]=useState("[ 19   22 ]\n[ 43   50 ]");
  const tabs=["Matrix Calculator","Numerical Methods","Scientific Calculator"];
  return <div className="page"><div className="page-heading"><div><h1>Scientific Lab</h1><p>A focused environment for numerical and mathematical computing.</p></div><Badge tone="purple">NUMPY + SCIPY READY</Badge></div><div className="tabs">{tabs.map(x=><button className={tab===x?"active":""} onClick={()=>setTab(x)} key={x}>{x}</button>)}</div>
  {tab==="Matrix Calculator"&&<div className="lab-grid"><Card><SectionTitle title="Matrix inputs" sub="Enter numeric values separated by spaces"/><div className="matrix-select"><Select label="Operation"><option>Matrix multiplication</option><option>Matrix addition</option><option>Matrix subtraction</option><option>Transpose</option><option>Determinant</option><option>Inverse</option><option>Eigenvalues & eigenvectors</option></Select></div><div className="matrix-pair"><label className="field"><span>Matrix A · 2 × 2</span><textarea defaultValue={"1  2\n3  4"}/></label><span className="matrix-op">×</span><label className="field"><span>Matrix B · 2 × 2</span><textarea defaultValue={"5  6\n7  8"}/></label></div><div className="actions"><Button kind="ghost" onClick={()=>setResult("")}>Clear</Button><Button icon="play" onClick={()=>{setResult("[ 19   22 ]\n[ 43   50 ]");notify("Matrix operation completed.")}}>Calculate</Button></div></Card><Card className="result-card"><SectionTitle title="Result" action={<button className="text-btn" onClick={()=>notify("Result copied.")}>Copy</button>}/>{result?<><pre>{result}</pre><div className="result-meta"><Badge>VALID RESULT</Badge><span>Shape: 2 × 2</span></div></>:<div className="empty-state compact"><Icon name="sigma"/><p>Your result will appear here.</p></div>}</Card></div>}
  {tab==="Numerical Methods"&&<div className="lab-grid"><Card><SectionTitle title="Numerical solver" sub="Evaluate functions and solve equations"/><div className="form-stack"><Select label="Method"><option>Numerical integration</option><option>Root finding</option><option>Equation solving</option><option>Function evaluation</option></Select><label className="field"><span>Function f(x)</span><input defaultValue="sin(x) * exp(-x / 5)"/></label><div className="form-grid"><label className="field"><span>Lower bound</span><input defaultValue="0"/></label><label className="field"><span>Upper bound</span><input defaultValue="10"/></label></div><Button icon="play" onClick={()=>notify("Numerical solution computed.")}>Solve numerically</Button></div></Card><Card className="result-card"><SectionTitle title="Solution"/><strong className="big-result">1.347</strong><p>Absolute error estimate: 2.1 × 10⁻⁹</p><LineChart compact/></Card></div>}
  {tab==="Scientific Calculator"&&<div className="calculator"><Card><div className="calc-screen"><small>sin(π ÷ 4) + log(100)</small><strong>2.70710678</strong></div><div className="calc-keys">{["sin","cos","tan","ln","log","√","(",")","7","8","9","÷","4","5","6","×","1","2","3","−","0",".","π","+"].map(x=><button key={x}>{x}</button>)}<button className="clear">Clear</button><button className="equals" onClick={()=>notify("Calculation completed.")}>=</button></div></Card><Card><SectionTitle title="Calculation history"/>{["det([[1,2],[3,4]])  =  −2","√144 + 2³  =  20","sin(π ÷ 4)  =  0.7071"].map(x=><div className="history-row" key={x}>{x}</div>)}</Card></div>}</div>;
}

function Reports({notify,confirm}:{notify:(s:string)=>void;confirm:(t:string,b:string,a:()=>void)=>void}) {
  const [preview,setPreview]=useState(false);
  const reports=[["Complete Ocean Study","Complete Analysis","May 28, 2025","24 pages"],["Water Quality Summary","Dataset Quality","May 25, 2025","8 pages"],["Temperature Model","AI Prediction","May 22, 2025","12 pages"],["Q2 Statistical Review","Statistical Analysis","May 18, 2025","16 pages"]];
  return <div className="page"><div className="page-heading"><div><h1>Reports</h1><p>Compile findings into professional, shareable documents.</p></div><Button icon="plus" onClick={()=>{setPreview(true);notify("Report generated successfully.")}}>Generate report</Button></div><div className="metric-grid"><Metric label="Total reports" value="46" icon="file"/><Metric label="Generated this month" value="8" icon="spark" tone="purple"/><Metric label="Most used type" value="Statistical" icon="sigma" tone="green"/><Metric label="Storage used" value="84.6 MB" icon="database" tone="amber"/></div>
    <div className="report-layout"><Card><SectionTitle title="Report library" sub="All generated scientific reports" action={<label className="search"><Icon name="search"/><input placeholder="Search reports…"/></label>}/><div className="report-list">{reports.map((r,i)=><div className="report-item" key={r[0]}><div className={`report-icon r${i}`}><Icon name="file"/></div><div><strong>{r[0]}</strong><p>{r[1]} · {r[3]}</p></div><span>{r[2]}</span><Badge tone={i===0?"green":"gray"}>{i===0?"Ready":"Saved"}</Badge><button className="icon-btn" onClick={()=>setPreview(true)}><Icon name="arrow"/></button></div>)}</div></Card><Card className="report-preview"><SectionTitle title="Report preview" action={<button className="icon-btn"><Icon name="more"/></button>}/>{preview?<div className="paper"><Badge tone="blue">SCISENSE AI REPORT</Badge><h2>Complete Ocean Study</h2><p className="paper-sub">Scientific analysis report · May 28, 2025</p><div className="paper-rule"/><h3>Executive summary</h3><p>Analysis of 24,840 ocean samples identified stable temperature patterns and a significant relationship between pH and conductivity.</p><div className="mini-report-chart"><LineChart compact/></div><div className="paper-stats"><span><b>24.87°C</b>Mean</span><span><b>0.942</b>Model R²</span><span><b>94%</b>Data quality</span></div></div>:<div className="empty-state"><div><Icon name="file" size={28}/></div><h3>Select a report</h3><p>Choose a report from the library to preview it.</p></div>}<div className="report-actions"><Button kind="secondary" icon="download" onClick={()=>notify("CSV summary exported.")}>Export CSV</Button><Button icon="file" onClick={()=>notify("PDF generated successfully.")}>Generate PDF</Button>{preview&&<Button kind="danger" icon="trash" onClick={()=>confirm("Delete report?","This action cannot be undone.",()=>{setPreview(false);notify("Report deleted.")})}>Delete</Button>}</div></Card></div></div>;
}

function SettingsPage({notify}:{notify:(s:string)=>void}) {
  const [saved,setSaved]=useState(false);
  return <div className="page settings-page"><div className="page-heading"><div><h1>Settings</h1><p>Customize SciSense AI for your scientific workflow.</p></div><Button icon="save" onClick={()=>{setSaved(true);notify("Preferences saved.");}}>Save preferences</Button></div>{saved&&<div className="inline-success"><Icon name="check"/> Your preferences have been saved and applied.</div>}<div className="settings-layout"><nav>{["Appearance","Data & imports","Charts","Number formatting","Reports","About"].map((x,i)=><button className={i===0?"active":""} key={x}><Icon name={(["sun","database","chart","sigma","file","info"] as IconName[])[i]}/>{x}</button>)}</nav><div className="settings-content"><Card><SectionTitle title="Appearance" sub="Choose how SciSense AI looks on your device"/><div className="theme-options"><label className="selected"><input type="radio" name="theme" defaultChecked/><div className="theme-preview dark"><i/><i/><i/></div><strong>Deep space</strong><small>Recommended</small></label><label><input type="radio" name="theme"/><div className="theme-preview twilight"><i/><i/><i/></div><strong>Twilight</strong><small>High contrast</small></label><label><input type="radio" name="theme"/><div className="theme-preview light"><i/><i/><i/></div><strong>Light</strong><small>Coming soon</small></label></div></Card><Card><SectionTitle title="Data & number preferences"/><div className="form-grid"><Select label="Default dataset format"><option>CSV (.csv)</option><option>Excel (.xlsx)</option></Select><Select label="Decimal precision"><option>2 decimal places</option><option>4 decimal places</option><option>Scientific notation</option></Select><Select label="Missing value behavior"><option>Show warning</option><option>Drop automatically</option></Select><Select label="Default confidence level"><option>95%</option><option>99%</option></Select></div></Card><Card><SectionTitle title="Chart preferences"/>{[["Show grid lines by default",true],["Animate chart transitions",true],["Include chart metadata",false]].map(([t,c])=><div className="setting-row" key={t as string}><div><strong>{t as string}</strong><p>Applied to newly generated visualizations</p></div><input type="checkbox" defaultChecked={c as boolean}/></div>)}</Card><Card className="about-card"><div className="brand-mark"><Icon name="flask"/></div><div><h3>SciSense AI</h3><p>Version 1.0.0 · Scientific Computing Workspace</p></div><span>© 2025 SciSense Labs</span></Card></div></div></div>;
}

function Sidebar({page,setPage}:{page:Page;setPage:(p:Page)=>void}) {
  return <aside className="sidebar"><div className="brand"><div className="brand-mark"><Icon name="flask" size={20}/></div><div><strong>SciSense <em>AI</em></strong><small>SCIENTIFIC INTELLIGENCE</small></div></div><nav className="main-nav"><span>WORKSPACE</span>{nav.slice(0,6).map(x=><button className={page===x.page?"active":""} key={x.page} onClick={()=>setPage(x.page)}><Icon name={x.icon}/><span>{x.page}</span>{x.page==="AI Prediction Engine"&&<b>AI</b>}</button>)}<span>MANAGE</span>{nav.slice(6).map(x=><button className={page===x.page?"active":""} key={x.page} onClick={()=>setPage(x.page)}><Icon name={x.icon}/><span>{x.page}</span></button>)}</nav><div className="sidebar-foot"><button><Icon name="help"/><span>Help & support</span></button><div className="profile"><div className="avatar">AR</div><div><strong>Alex Rivera</strong><small>Research Analyst</small></div><Icon name="more"/></div><div className="version"><span>SciSense AI</span><small>v1.0.0</small></div></div></aside>;
}

function Topbar({page,go}:{page:Page;go:(p:Page)=>void}) {
  return <header className="topbar"><div className="crumbs"><button onClick={()=>go("Dashboard")}>Workspace</button><Icon name="chevron" size={13}/><span>{page}</span></div><div className="top-actions"><div className="dataset-status"><span className="live-dot"/><div><small>ACTIVE DATASET</small><strong>Ocean_Samples_2024.csv</strong></div><Icon name="chevron" size={14}/></div><button className="icon-btn"><Icon name="search"/></button><button className="icon-btn has-dot"><Icon name="bell"/></button><button className="icon-btn"><Icon name="sun"/></button><div className="top-avatar">AR</div></div></header>;
}

export default function App() {
  const [page,setPage]=useState<Page>("Dashboard");
  const [toast,setToast]=useState<{text:string;error?:boolean}|null>(null);
  const [modal,setModal]=useState<{title:string;body:string;action:()=>void}|null>(null);
  const notify=(text:string,error=false)=>{setToast({text,error});setTimeout(()=>setToast(null),3000)};
  const confirm=(title:string,body:string,action:()=>void)=>setModal({title,body,action});
  const screen=useMemo(()=>{
    if(page==="Dashboard") return <Dashboard go={setPage} notify={notify}/>;
    if(page==="Dataset Explorer") return <DatasetExplorer notify={notify} confirm={confirm}/>;
    if(page==="Statistical Analyzer") return <StatisticalAnalyzer notify={notify}/>;
    if(page==="Visualization Studio") return <VisualizationStudio notify={notify}/>;
    if(page==="AI Prediction Engine") return <PredictionEngine notify={notify}/>;
    if(page==="Scientific Lab") return <ScientificLab notify={notify}/>;
    if(page==="Reports") return <Reports notify={notify} confirm={confirm}/>;
    return <SettingsPage notify={notify}/>;
  },[page]);
  return <div className="app-shell"><Sidebar page={page} setPage={setPage}/><main><Topbar page={page} go={setPage}/><div className="viewport">{screen}</div></main>
    {toast&&<div className={`toast ${toast.error?"error":""}`}><span><Icon name={toast.error?"warning":"check"}/></span><div><strong>{toast.error?"Something went wrong":"Success"}</strong><p>{toast.text}</p></div><button onClick={()=>setToast(null)}><Icon name="x"/></button></div>}
    {modal&&<div className="modal-backdrop" onMouseDown={()=>setModal(null)}><div className="modal" onMouseDown={e=>e.stopPropagation()}><div className="modal-icon"><Icon name="warning" size={26}/></div><h2>{modal.title}</h2><p>{modal.body}</p><div className="actions"><Button kind="secondary" onClick={()=>setModal(null)}>Cancel</Button><Button kind="danger" onClick={()=>{modal.action();setModal(null)}}>Confirm</Button></div></div></div>}
    <SpeedInsights />
  </div>;
}
