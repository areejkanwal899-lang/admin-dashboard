import { useState } from "react";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "users", label: "Users", icon: "👥" },
  { id: "orders", label: "Orders", icon: "📦" },
  { id: "reports", label: "Reports", icon: "🗂️" },
  { id: "analytics", label: "Analytics", icon: "📈" },
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

const ACCENT = "#6366f1";
const ACCENT2 = "#8b5cf6";

function getTheme(dark) {
  return dark
    ? {
        bg: "#11121a", panel: "#181a25", border: "#262a3a", text: "#e7e9f3",
        sub: "#8891a8", muted: "#9aa3b8",
      }
    : {
        bg: "#f4f6fb", panel: "#ffffff", border: "#e6e9f2", text: "#1e2233",
        sub: "#8891a8", muted: "#5b6478",
      };
}

function getStyles(t) {
  return {
    app: { display:"flex", minHeight:"100vh", background:t.bg, color:t.text, fontFamily:"Inter,sans-serif" },
    sidebar: (open) => ({ width:240, minHeight:"100vh", background:t.panel, borderRight:`1px solid ${t.border}`, display:"flex", flexDirection:"column", position:"fixed", top:0, left: open?0:-260, zIndex:200, transition:"left .2s", boxShadow:"2px 0 16px rgba(99,102,241,0.06)" }),
    overlay: { position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", zIndex:150 },
    logo: { display:"flex", alignItems:"center", gap:10, padding:"22px 18px", borderBottom:`1px solid ${t.border}` },
    logoIcon: { width:42, height:42, borderRadius:12, background:`linear-gradient(135deg,${ACCENT},${ACCENT2})`, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:18, boxShadow:"0 4px 14px rgba(99,102,241,0.35)" },
    logoText: { fontSize:16, fontWeight:800, color:t.text },
    nav: { flex:1, padding:14, display:"flex", flexDirection:"column", gap:4, overflowY:"auto" },
    navItem: (active) => ({ display:"flex", alignItems:"center", gap:12, padding:"10px 14px", borderRadius:10, cursor:"pointer", fontSize:13.5, fontWeight:600, background: active?`linear-gradient(135deg,${ACCENT},${ACCENT2})`:"transparent", color: active?"#ffffff":t.muted, boxShadow: active?"0 6px 16px rgba(99,102,241,0.32)":"none" }),
    main: { flex:1, display:"flex", flexDirection:"column", minWidth:0 },
    topbar: { height:64, background:t.panel, borderBottom:`1px solid ${t.border}`, display:"flex", alignItems:"center", padding:"0 20px", gap:12, position:"sticky", top:0, zIndex:90 },
    search: { display:"flex", alignItems:"center", gap:8, background:t.bg, border:`1px solid ${t.border}`, borderRadius:10, padding:"8px 14px", flex:1, maxWidth:360 },
    searchInput: { background:"transparent", border:"none", outline:"none", color:t.text, fontSize:13, flex:1 },
    body: { padding:20 },
    pageTitle: { fontSize:23, fontWeight:800, marginBottom:4, color:t.text },
    pageSub: { fontSize:12, color:t.sub, marginBottom:26 },
    statGrid: { display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:18, marginBottom:26 },
    card: { background:t.panel, border:`1px solid ${t.border}`, borderRadius:14, padding:22, boxShadow:"0 4px 24px rgba(99,102,241,0.07)" },
    statVal: { fontSize:28, fontWeight:900, fontFamily:"monospace", margin:"10px 0 6px", color:t.text },
    statLabel: { fontSize:11, color:t.sub, textTransform:"uppercase", letterSpacing:1, fontWeight:700 },
    badge: (color) => ({ display:"inline-block", fontSize:11, fontWeight:700, padding:"4px 10px", borderRadius:20, background:color+"1A", color }),
    table: { width:"100%", borderCollapse:"collapse", fontSize:13.5 },
    th: { textAlign:"left", fontSize:11, color:t.sub, textTransform:"uppercase", letterSpacing:0.8, padding:"12px 14px", borderBottom:`1px solid ${t.border}`, fontWeight:700 },
    td: { padding:"14px 14px", borderBottom:`1px solid ${t.border}`, color:t.text },
    avatar: (bg) => ({ width:32, height:32, borderRadius:"50%", background:bg, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:12, flexShrink:0 }),
    toggleOff: { width:42, height:24, borderRadius:99, background:t.border, border:"none", cursor:"pointer", position:"relative" },
    toggleOn: { width:42, height:24, borderRadius:99, background:`linear-gradient(135deg,${ACCENT},${ACCENT2})`, border:"none", cursor:"pointer", position:"relative" },
    toggleDot: (on) => ({ position:"absolute", top:3, left: on?21:3, width:18, height:18, background:"#fff", borderRadius:"50%", transition:"left 0.18s" }),
    btnGhost: { padding:"7px 16px", borderRadius:10, border:`1px solid ${t.border}`, background:t.panel, color:t.muted, fontSize:13, fontWeight:600, cursor:"pointer" },
    btnPrimary: { padding:"11px 16px", borderRadius:10, border:"none", background:`linear-gradient(135deg,${ACCENT},${ACCENT2})`, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", boxShadow:"0 6px 16px rgba(99,102,241,0.32)" },
    iconBtn: { width:38, height:38, borderRadius:10, border:`1px solid ${t.border}`, background:t.panel, color:t.muted, fontSize:16, cursor:"pointer", position:"relative", display:"flex", alignItems:"center", justifyContent:"center" },
    hamburger: { width:38, height:38, borderRadius:10, border:`1px solid ${t.border}`, background:t.panel, color:t.text, fontSize:18, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" },
    input: { width:"100%", boxSizing:"border-box", padding:"11px 14px", borderRadius:10, border:`1px solid ${t.border}`, background:t.bg, color:t.text, fontSize:13.5, outline:"none" },
    label: { fontSize:12.5, fontWeight:600, color:t.muted, marginBottom:6, display:"block" },
  };
}

const USERS = [
  {id:1,name:"Sarah Johnson",email:"sarah@example.com",role:"Admin",status:"Active",color:"#6366f1",av:"SJ"},
  {id:2,name:"Marcus Chen",email:"m.chen@example.com",role:"Editor",status:"Active",color:"#7c3aed",av:"MC"},
  {id:3,name:"Aisha Patel",email:"aisha.p@example.com",role:"User",status:"Inactive",color:"#8b5cf6",av:"AP"},
  {id:4,name:"Tom Rivera",email:"t.rivera@example.com",role:"User",status:"Pending",color:"#a78bfa",av:"TR"},
  {id:5,name:"Elena Kovacs",email:"elena.k@example.com",role:"Editor",status:"Active",color:"#5b53e8",av:"EK"},
  {id:6,name:"James Okafor",email:"j.okafor@example.com",role:"Admin",status:"Active",color:"#4338ca",av:"JO"},
];

const ORDERS = [
  {id:"#ORD-3491",customer:"Sarah Johnson",item:"Pro Plan Subscription",amount:"$249.00",status:"Completed",date:"Jun 24, 2026"},
  {id:"#ORD-3490",customer:"Marcus Chen",item:"Add-on Seats x5",amount:"$120.00",status:"Completed",date:"Jun 23, 2026"},
  {id:"#ORD-3489",customer:"Aisha Patel",item:"Starter Plan",amount:"$49.00",status:"Pending",date:"Jun 23, 2026"},
  {id:"#ORD-3488",customer:"Tom Rivera",item:"Enterprise Upgrade",amount:"$899.00",status:"Failed",date:"Jun 22, 2026"},
  {id:"#ORD-3487",customer:"Elena Kovacs",item:"Pro Plan Subscription",amount:"$249.00",status:"Completed",date:"Jun 21, 2026"},
  {id:"#ORD-3486",customer:"James Okafor",item:"API Access Pack",amount:"$75.00",status:"Pending",date:"Jun 20, 2026"},
];

const REPORTS = [
  {name:"Q4 Financial Summary",type:"Finance",date:"Jun 20, 2026",size:"2.4 MB"},
  {name:"User Growth Report — May",type:"Growth",date:"Jun 15, 2026",size:"1.1 MB"},
  {name:"Churn Analysis 2026 H1",type:"Retention",date:"Jun 10, 2026",size:"3.0 MB"},
  {name:"Marketing Spend Breakdown",type:"Marketing",date:"Jun 5, 2026",size:"890 KB"},
  {name:"API Usage Audit",type:"Engineering",date:"Jun 1, 2026",size:"1.8 MB"},
];

const NOTIFICATIONS = [
  "New user Sarah Johnson registered",
  "Payment $1,200 received from TechCorp",
  "API rate limit at 80% warning",
  "Q4 report generated successfully",
];

const REVENUE = [42,55,49,63,58,71,66,80,75,92,88,104];
const VISITS = [120,150,135,170,190,160,210,230,205,250,240,275];

function LineChart({data, color, h=80}) {
  const max = Math.max(...data), min = Math.min(...data);
  const w = 100;
  const points = data.map((v,i)=>{
    const x = (i/(data.length-1))*w;
    const y = h - ((v-min)/(max-min||1))*h;
    return {x,y,v};
  });
  const pts = points.map(p=>`${p.x},${p.y}`).join(" ");
  const area = `0,${h} ${pts} ${w},${h}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{width:"100%",height:h,display:"block",overflow:"visible"}} preserveAspectRatio="none">
      <polygon points={area} fill={color} opacity="0.12"/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke"/>
      {points.map((p,i)=>(
        <circle key={i} cx={p.x} cy={p.y} r="2.2" fill={color} style={{cursor:"pointer"}}>
          <title>{p.v}</title>
        </circle>
      ))}
    </svg>
  );
}

function BarChart({data, color}) {
  const max = Math.max(...data);
  return (
    <div style={{display:"flex",alignItems:"flex-end",gap:6,height:140}}>
      {data.map((v,i)=>(
        <div key={i} title={v} style={{flex:1,height:`${(v/max)*100}%`,background:color,borderRadius:"4px 4px 0 0",opacity:0.85,cursor:"pointer",transition:"opacity .15s"}}
          onMouseEnter={e=>e.currentTarget.style.opacity=1}
          onMouseLeave={e=>e.currentTarget.style.opacity=0.85}
        />
      ))}
    </div>
  );
}

function StatCard({label,value,icon,change,up,S}) {
  return (
    <div style={S.card}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <span style={S.statLabel}>{label}</span>
        <span style={{fontSize:20}}>{icon}</span>
      </div>
      <div style={S.statVal}>{value}</div>
      <div style={{fontSize:12,fontWeight:600,color:up?"#16a34a":"#dc2626"}}>{up?"▲":"▼"} {change} vs last month</div>
    </div>
  );
}

function StatusBadge({status,S}) {
  const map = { Active:"#16a34a", Completed:"#16a34a", Inactive:"#dc2626", Failed:"#dc2626", Pending:"#d97706" };
  return <span style={S.badge(map[status]||ACCENT)}>{status}</span>;
}

function Dashboard({S,t}) {
  return (
    <div>
      <div style={S.pageTitle}>Dashboard Overview</div>
      <div style={S.pageSub}>Home › <span style={{color:ACCENT,fontWeight:600}}>Dashboard</span></div>
      <div style={S.statGrid}>
        <StatCard S={S} label="Total Revenue" value="$118K" icon="💰" change="12.5%" up/>
        <StatCard S={S} label="Active Users" value="11.2K" icon="👥" change="8.3%" up/>
        <StatCard S={S} label="New Orders" value="1,847" icon="📦" change="3.1%" up/>
        <StatCard S={S} label="Churn Rate" value="2.4%" icon="📉" change="0.8%" up={false}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1.3fr 1fr",gap:18,marginBottom:26}}>
        <div style={S.card}>
          <div style={{fontWeight:700,marginBottom:14,fontSize:14}}>Revenue Trend</div>
          <LineChart data={REVENUE} color={ACCENT}/>
        </div>
        <div style={S.card}>
          <div style={{fontWeight:700,marginBottom:14,fontSize:14}}>Visits</div>
          <BarChart data={VISITS} color={ACCENT2}/>
        </div>
      </div>
      <div style={S.card}>
        <div style={{fontWeight:700,marginBottom:14,fontSize:14}}>Recent Activity</div>
        {["New user Sarah Johnson registered","Payment $1,200 received from TechCorp","API rate limit at 80% warning","Q4 report generated successfully"].map((a,i)=>(
          <div key={i} style={{padding:"11px 0",borderBottom:`1px solid ${t.border}`,fontSize:13,color:t.muted}}>{a}</div>
        ))}
      </div>
    </div>
  );
}

function EditUserModal({S,t,user,onClose,onSave}) {
  const [form,setForm]=useState({...user});
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300,padding:20}} onClick={onClose}>
      <div style={{...S.card,width:"100%",maxWidth:380}} onClick={e=>e.stopPropagation()}>
        <div style={{fontSize:16,fontWeight:800,marginBottom:18}}>Edit User</div>
        <div style={{marginBottom:12}}>
          <label style={S.label}>Name</label>
          <input style={S.input} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        </div>
        <div style={{marginBottom:12}}>
          <label style={S.label}>Email</label>
          <input style={S.input} value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        </div>
        <div style={{marginBottom:12}}>
          <label style={S.label}>Role</label>
          <select style={S.input} value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
            <option>Admin</option><option>Editor</option><option>User</option>
          </select>
        </div>
        <div style={{marginBottom:20}}>
          <label style={S.label}>Status</label>
          <select style={S.input} value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
            <option>Active</option><option>Inactive</option><option>Pending</option>
          </select>
        </div>
        <div style={{display:"flex",gap:10}}>
          <button style={{...S.btnGhost,flex:1}} onClick={onClose}>Cancel</button>
          <button style={{...S.btnPrimary,flex:1}} onClick={()=>onSave(form)}>Save</button>
        </div>
      </div>
    </div>
  );
}

function Users({S,t}) {
  const [search,setSearch]=useState("");
  const [users,setUsers]=useState(USERS);
  const [editingUser,setEditingUser]=useState(null);
  const filtered=users.filter(u=>u.name.toLowerCase().includes(search.toLowerCase()));

  function handleDelete(id){
    if(window.confirm("Delete this user?")){
      setUsers(prev=>prev.filter(u=>u.id!==id));
    }
  }

  function handleSaveEdit(updated){
    setUsers(prev=>prev.map(u=>u.id===updated.id?updated:u));
    setEditingUser(null);
  }

  return (
    <div>
      <div style={S.pageTitle}>Users Management</div>
      <div style={S.pageSub}>Home › <span style={{color:ACCENT,fontWeight:600}}>Users</span></div>
      <div style={S.card}>
        <input style={{...S.search,width:"100%",maxWidth:340,marginBottom:18,padding:"9px 14px"}} placeholder="🔍 Search users…" value={search} onChange={e=>setSearch(e.target.value)}/>
        <div style={{overflowX:"auto"}}>
          <table style={S.table}>
            <thead><tr>{["#","Name","Email","Role","Status","Actions"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
            <tbody>
              {filtered.map((u,i)=>(
                <tr key={u.id}>
                  <td style={S.td}><span style={{color:t.sub}}>{i+1}</span></td>
                  <td style={S.td}><div style={{display:"flex",alignItems:"center",gap:10}}><div style={S.avatar(u.color)}>{u.av}</div><span style={{fontWeight:600}}>{u.name}</span></div></td>
                  <td style={{...S.td,color:t.muted}}>{u.email}</td>
                  <td style={S.td}><span style={S.badge(ACCENT)}>{u.role}</span></td>
                  <td style={S.td}><StatusBadge status={u.status} S={S}/></td>
                  <td style={S.td}>
                    <div style={{display:"flex",gap:8}}>
                      <button style={{...S.iconBtn,width:30,height:30,fontSize:13}} title="Edit" onClick={()=>setEditingUser(u)}>✏️</button>
                      <button style={{...S.iconBtn,width:30,height:30,fontSize:13}} title="Delete" onClick={()=>handleDelete(u.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length===0 && (
                <tr><td colSpan={6} style={{...S.td,textAlign:"center",color:t.sub}}>No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {editingUser && (
        <EditUserModal S={S} t={t} user={editingUser} onClose={()=>setEditingUser(null)} onSave={handleSaveEdit}/>
      )}
    </div>
  );
}

function OrderDetailsModal({S,t,order,onClose}) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300,padding:20}} onClick={onClose}>
      <div style={{...S.card,width:"100%",maxWidth:400}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
          <div style={{fontSize:16,fontWeight:800}}>Order Details</div>
          <StatusBadge status={order.status} S={S}/>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div><div style={S.label}>Order ID</div><div style={{fontFamily:"monospace",fontWeight:700,fontSize:14}}>{order.id}</div></div>
          <div><div style={S.label}>Customer</div><div style={{fontSize:13.5}}>{order.customer}</div></div>
          <div><div style={S.label}>Item</div><div style={{fontSize:13.5}}>{order.item}</div></div>
          <div><div style={S.label}>Amount</div><div style={{fontSize:16,fontWeight:800,color:ACCENT}}>{order.amount}</div></div>
          <div><div style={S.label}>Date</div><div style={{fontSize:13.5,color:t.sub}}>{order.date}</div></div>
        </div>
        <button style={{...S.btnGhost,width:"100%",marginTop:20}} onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

function Orders({S,t}) {
  const [search,setSearch]=useState("");
  const [statusFilter,setStatusFilter]=useState("All");
  const [selectedOrder,setSelectedOrder]=useState(null);

  const filtered = ORDERS.filter(o=>{
    const matchesSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase()) || o.item.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter==="All" || o.status===statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div style={S.pageTitle}>Orders</div>
      <div style={S.pageSub}>Home › <span style={{color:ACCENT,fontWeight:600}}>Orders</span></div>
      <div style={S.card}>
        <div style={{display:"flex",gap:12,marginBottom:18,flexWrap:"wrap"}}>
          <input style={{...S.search,maxWidth:320,padding:"9px 14px"}} placeholder="🔍 Search orders…" value={search} onChange={e=>setSearch(e.target.value)}/>
          <select style={{...S.input,width:"auto",maxWidth:160}} value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
            <option>All</option><option>Completed</option><option>Pending</option><option>Failed</option>
          </select>
        </div>
        <div style={{overflowX:"auto"}}>
          <table style={S.table}>
            <thead><tr>{["Order ID","Customer","Item","Amount","Status","Date"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
            <tbody>
              {filtered.map(o=>(
                <tr key={o.id} style={{cursor:"pointer"}} onClick={()=>setSelectedOrder(o)}>
                  <td style={{...S.td,fontFamily:"monospace",fontWeight:600}}>{o.id}</td>
                  <td style={S.td}>{o.customer}</td>
                  <td style={{...S.td,color:t.muted}}>{o.item}</td>
                  <td style={{...S.td,fontWeight:700}}>{o.amount}</td>
                  <td style={S.td}><StatusBadge status={o.status} S={S}/></td>
                  <td style={{...S.td,color:t.sub}}>{o.date}</td>
                </tr>
              ))}
              {filtered.length===0 && (
                <tr><td colSpan={6} style={{...S.td,textAlign:"center",color:t.sub}}>No orders found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {selectedOrder && <OrderDetailsModal S={S} t={t} order={selectedOrder} onClose={()=>setSelectedOrder(null)}/>}
    </div>
  );
}

function Reports({S,t}) {
  function handleDownload(report){
    const content = `Report: ${report.name}\nType: ${report.type}\nDate: ${report.date}\nSize: ${report.size}\n\n(This is a demo file generated for preview purposes.)`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = report.name.replace(/\s+/g,"_") + ".txt";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div>
      <div style={S.pageTitle}>Reports</div>
      <div style={S.pageSub}>Home › <span style={{color:ACCENT,fontWeight:600}}>Reports</span></div>
      <div style={S.card}>
        {REPORTS.map((r,i)=>(
          <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"15px 0",borderBottom: i<REPORTS.length-1?`1px solid ${t.border}`:"none"}}>
            <div style={{display:"flex",alignItems:"center",gap:14}}>
              <div style={{width:38,height:38,borderRadius:10,background:ACCENT+"1A",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>📄</div>
              <div>
                <div style={{fontSize:13.5,fontWeight:600}}>{r.name}</div>
                <div style={{fontSize:11.5,color:t.sub,marginTop:2}}>{r.type} · {r.date} · {r.size}</div>
              </div>
            </div>
            <button style={S.btnGhost} onClick={()=>handleDownload(r)}>Download</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const ANALYTICS_DATA = {
  "7D": { visits:[210,230,205,250,240,275,260], revenue:[80,75,92,88,104,98,110], stats:{views:"38.4K",viewsChange:"6.2%",bounce:"31.5%",bounceChange:"1.8%",session:"3m 50s",sessionChange:"4.1%",conv:"4.1%",convChange:"0.6%"} },
  "30D": { visits:VISITS, revenue:REVENUE, stats:{views:"543K",viewsChange:"21%",bounce:"34.2%",bounceChange:"4.1%",session:"4m 23s",sessionChange:"9.2%",conv:"3.8%",convChange:"1.5%"} },
  "90D": { visits:[90,110,135,150,170,190,160,210,230,205,250,240,275,260,290,310], revenue:[30,38,42,55,49,63,58,71,66,80,75,92,88,104,98,115], stats:{views:"1.6M",viewsChange:"34%",bounce:"29.8%",bounceChange:"2.3%",session:"4m 55s",sessionChange:"12.4%",conv:"4.6%",convChange:"2.1%"} },
};

function Analytics({S}) {
  const [range,setRange]=useState("30D");
  const { visits:visitsData, revenue:revenueData, stats } = ANALYTICS_DATA[range];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
        <div>
          <div style={S.pageTitle}>Analytics</div>
          <div style={S.pageSub}>Home › <span style={{color:ACCENT,fontWeight:600}}>Analytics</span></div>
        </div>
        <div style={{display:"flex",gap:8}}>
          {["7D","30D","90D"].map(r=>(
            <button key={r} style={range===r?{...S.btnGhost,background:ACCENT,color:"#fff",borderColor:ACCENT}:S.btnGhost} onClick={()=>setRange(r)}>{r}</button>
          ))}
        </div>
      </div>
      <div style={{...S.statGrid,marginTop:18}}>
        <StatCard S={S} label="Page Views" value={stats.views} icon="👁️" change={stats.viewsChange} up/>
        <StatCard S={S} label="Bounce Rate" value={stats.bounce} icon="↩️" change={stats.bounceChange} up={false}/>
        <StatCard S={S} label="Avg Session" value={stats.session} icon="⏱️" change={stats.sessionChange} up/>
        <StatCard S={S} label="Conversions" value={stats.conv} icon="🎯" change={stats.convChange} up/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
        <div style={S.card}>
          <div style={{fontWeight:700,marginBottom:14,fontSize:14}}>Traffic Trend ({range})</div>
          <LineChart data={visitsData} color={ACCENT}/>
        </div>
        <div style={S.card}>
          <div style={{fontWeight:700,marginBottom:14,fontSize:14}}>Monthly Revenue ({range})</div>
          <BarChart data={revenueData} color={ACCENT2}/>
        </div>
      </div>
    </div>
  );
}

function Profile({S,t}) {
  const [editing,setEditing]=useState(false);
  const [photo,setPhoto]=useState(null);
  const [form,setForm]=useState({
    name:"Alex Johnson",
    role:"Super Administrator",
    email:"alex@adminpro.io",
    phone:"+92 300 1234567",
    location:"Lahore, Pakistan",
    bio:"Building and managing AdminPro — passionate about clean dashboards and great UX.",
  });
  const [draft,setDraft]=useState(form);

  function startEdit(){ setDraft(form); setEditing(true); }
  function cancelEdit(){ setEditing(false); }
  function saveEdit(){ setForm(draft); setEditing(false); }

  function handlePhotoChange(e){
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  }

  const initials = form.name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();

  return (
    <div>
      <div style={S.pageTitle}>Profile</div>
      <div style={S.pageSub}>Home › <span style={{color:ACCENT,fontWeight:600}}>Profile</span></div>

      <div style={{...S.card,display:"flex",alignItems:"center",gap:28,marginBottom:18,flexWrap:"wrap"}}>
        <label style={{position:"relative",cursor:"pointer"}}>
          <input type="file" accept="image/*" style={{display:"none"}} onChange={handlePhotoChange}/>
          {photo ? (
            <img src={photo} alt="avatar" style={{width:80,height:80,borderRadius:"50%",objectFit:"cover",boxShadow:"0 6px 18px rgba(99,102,241,0.35)"}}/>
          ) : (
            <div style={{width:80,height:80,borderRadius:"50%",background:`linear-gradient(135deg,${ACCENT},${ACCENT2})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:28,fontWeight:900,boxShadow:"0 6px 18px rgba(99,102,241,0.35)"}}>{initials}</div>
          )}
          <div style={{position:"absolute",bottom:-2,right:-2,width:26,height:26,borderRadius:"50%",background:t.panel,border:`2px solid ${t.bg}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>📷</div>
        </label>
        <div style={{flex:1,minWidth:200}}>
          <div style={{fontSize:20,fontWeight:800}}>{form.name}</div>
          <div style={{color:t.sub,fontSize:13,marginTop:4}}>{form.role} · {form.email}</div>
          <div style={{display:"flex",gap:28,marginTop:14}}>
            {[["142","Tasks"],["38","Reports"],["5","Teams"]].map(([v,l])=>(
              <div key={l} style={{textAlign:"center"}}>
                <div style={{fontSize:18,fontWeight:900,fontFamily:"monospace",color:ACCENT}}>{v}</div>
                <div style={{fontSize:11,color:t.sub}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        {!editing && <button style={S.btnPrimary} onClick={startEdit}>Edit Profile</button>}
      </div>

      <div style={S.card}>
        <div style={{fontWeight:700,marginBottom:16,fontSize:14}}>Personal Information</div>
        {editing ? (
          <div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
              <div>
                <label style={S.label}>Full Name</label>
                <input style={S.input} value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})}/>
              </div>
              <div>
                <label style={S.label}>Role</label>
                <input style={S.input} value={draft.role} onChange={e=>setDraft({...draft,role:e.target.value})}/>
              </div>
              <div>
                <label style={S.label}>Email</label>
                <input style={S.input} type="email" value={draft.email} onChange={e=>setDraft({...draft,email:e.target.value})}/>
              </div>
              <div>
                <label style={S.label}>Phone</label>
                <input style={S.input} value={draft.phone} onChange={e=>setDraft({...draft,phone:e.target.value})}/>
              </div>
              <div style={{gridColumn:"1 / -1"}}>
                <label style={S.label}>Location</label>
                <input style={S.input} value={draft.location} onChange={e=>setDraft({...draft,location:e.target.value})}/>
              </div>
              <div style={{gridColumn:"1 / -1"}}>
                <label style={S.label}>Bio</label>
                <textarea style={{...S.input,minHeight:80,resize:"vertical",fontFamily:"inherit"}} value={draft.bio} onChange={e=>setDraft({...draft,bio:e.target.value})}/>
              </div>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button style={S.btnGhost} onClick={cancelEdit}>Cancel</button>
              <button style={S.btnPrimary} onClick={saveEdit}>Save Changes</button>
            </div>
          </div>
        ) : (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
            <div><div style={S.label}>Email</div><div style={{fontSize:13.5}}>{form.email}</div></div>
            <div><div style={S.label}>Phone</div><div style={{fontSize:13.5}}>{form.phone}</div></div>
            <div><div style={S.label}>Location</div><div style={{fontSize:13.5}}>{form.location}</div></div>
            <div><div style={S.label}>Role</div><div style={{fontSize:13.5}}>{form.role}</div></div>
            <div style={{gridColumn:"1 / -1"}}><div style={S.label}>Bio</div><div style={{fontSize:13.5,color:t.muted,lineHeight:1.6}}>{form.bio}</div></div>
          </div>
        )}
      </div>
    </div>
  );
}

function Toggle({on,onToggle,S}) {
  return (
    <button style={on?S.toggleOn:S.toggleOff} onClick={onToggle}>
      <span style={S.toggleDot(on)}/>
    </button>
  );
}

function Settings({S,t}) {
  const [s,setS]=useState({emails:true,push:false,twofa:true,api:false});
  return (
    <div>
      <div style={S.pageTitle}>Settings</div>
      <div style={S.pageSub}>Home › <span style={{color:ACCENT,fontWeight:600}}>Settings</span></div>
      <div style={S.card}>
        {[["emails","Email Notifications","Receive updates via email"],["push","Push Notifications","Browser alerts"],["twofa","Two-Factor Auth","Extra login security"],["api","API Access","Enable API key"]].map(([k,l,d])=>(
          <div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"15px 0",borderBottom:`1px solid ${t.border}`}}>
            <div>
              <div style={{fontSize:13.5,fontWeight:600}}>{l}</div>
              <div style={{fontSize:12,color:t.sub,marginTop:2}}>{d}</div>
            </div>
            <Toggle S={S} on={s[k]} onToggle={()=>setS(p=>({...p,[k]:!p[k]}))}/>
          </div>
        ))}
      </div>
    </div>
  );
}

function Login({S,t,onLogin}) {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");

  function handleSubmit(e){
    e.preventDefault();
    if(!email || !password){
      setError("Please enter both email and password.");
      return;
    }
    setError("");
    onLogin(email);
  }

  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:t.bg,padding:20}}>
      <div style={{...S.card,width:"100%",maxWidth:380}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:24,justifyContent:"center"}}>
          <div style={S.logoIcon}>AP</div>
          <span style={{fontSize:18,fontWeight:800,color:t.text}}>Admin<span style={{color:ACCENT}}>Pro</span></span>
        </div>
        <div style={{fontSize:18,fontWeight:800,textAlign:"center",marginBottom:4}}>Welcome back</div>
        <div style={{fontSize:12.5,color:t.sub,textAlign:"center",marginBottom:22}}>Sign in to access your dashboard</div>
        <form onSubmit={handleSubmit}>
          <div style={{marginBottom:14}}>
            <label style={S.label}>Email</label>
            <input style={S.input} type="email" placeholder="alex@adminpro.io" value={email} onChange={e=>setEmail(e.target.value)}/>
          </div>
          <div style={{marginBottom:8}}>
            <label style={S.label}>Password</label>
            <input style={S.input} type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)}/>
          </div>
          {error && <div style={{color:"#dc2626",fontSize:12.5,marginBottom:10}}>{error}</div>}
          <div style={{fontSize:11.5,color:t.sub,marginBottom:18}}>Demo mode — any email/password works.</div>
          <button type="submit" style={{...S.btnPrimary,width:"100%"}}>Sign In</button>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  const [loggedIn,setLoggedIn]=useState(false);
  const [userEmail,setUserEmail]=useState("");
  const [page,setPage]=useState("dashboard");
  const [dark,setDark]=useState(false);
  const [sidebarOpen,setSidebarOpen]=useState(false);
  const [globalSearch,setGlobalSearch]=useState("");
  const [showSearchResults,setShowSearchResults]=useState(false);
  const [showNotifs,setShowNotifs]=useState(false);
  const [unread,setUnread]=useState(true);
  const t = getTheme(dark);
  const S = getStyles(t);

  if (!loggedIn) {
    return <Login S={S} t={t} onLogin={(email)=>{ setUserEmail(email); setLoggedIn(true); }}/>;
  }

  const pages={
    dashboard:<Dashboard S={S} t={t}/>,
    users:<Users S={S} t={t}/>,
    orders:<Orders S={S} t={t}/>,
    reports:<Reports S={S} t={t}/>,
    analytics:<Analytics S={S} t={t}/>,
    profile:<Profile S={S} t={t}/>,
    settings:<Settings S={S} t={t}/>,
  };

  const searchResults = (()=>{
    const q = globalSearch.trim().toLowerCase();
    if(!q) return [];
    const results = [];
    USERS.forEach(u=>{ if(u.name.toLowerCase().includes(q)||u.email.toLowerCase().includes(q)) results.push({type:"User",label:u.name,page:"users"}); });
    ORDERS.forEach(o=>{ if(o.customer.toLowerCase().includes(q)||o.id.toLowerCase().includes(q)||o.item.toLowerCase().includes(q)) results.push({type:"Order",label:`${o.id} — ${o.customer}`,page:"orders"}); });
    REPORTS.forEach(r=>{ if(r.name.toLowerCase().includes(q)) results.push({type:"Report",label:r.name,page:"reports"}); });
    return results.slice(0,8);
  })();

  return (
    <div style={S.app}>
      <style>{`
        @media (min-width: 901px) {
          .ap-sidebar { left: 0 !important; }
          .ap-main { margin-left: 240px; }
          .ap-hamburger { display: none !important; }
          .ap-overlay { display: none !important; }
        }
        @media (max-width: 900px) {
          .ap-main { margin-left: 0; }
        }
      `}</style>

      {sidebarOpen && <div className="ap-overlay" style={S.overlay} onClick={()=>setSidebarOpen(false)}/>}

      <aside className="ap-sidebar" style={S.sidebar(sidebarOpen)}>
        <div style={S.logo}>
          <div style={S.logoIcon}>AP</div>
          <span style={S.logoText}>Admin<span style={{color:ACCENT}}>Pro</span></span>
        </div>
        <nav style={S.nav}>
          {NAV.map(n=>(
            <div key={n.id} style={S.navItem(page===n.id)} onClick={()=>{setPage(n.id); setSidebarOpen(false);}}>
              <span style={{fontSize:16}}>{n.icon}</span>{n.label}
            </div>
          ))}
        </nav>
        <div style={{padding:14,borderTop:`1px solid ${t.border}`}}>
          <div style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:`linear-gradient(135deg,${ACCENT},${ACCENT2})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:12}}>AJ</div>
            <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600}}>Alex Johnson</div><div style={{fontSize:11,color:t.sub}}>Super Admin</div></div>
            <button title="Log out" style={{...S.iconBtn,width:32,height:32,fontSize:14}} onClick={()=>setLoggedIn(false)}>⏻</button>
          </div>
        </div>
      </aside>

      <div className="ap-main" style={S.main}>
        <header style={S.topbar}>
          <button className="ap-hamburger" style={S.hamburger} onClick={()=>setSidebarOpen(o=>!o)}>☰</button>
          <div style={{position:"relative",flex:1,maxWidth:360}}>
            <div style={S.search}>
              <span style={{color:t.sub}}>🔍</span>
              <input style={S.searchInput} placeholder="Search anything…" value={globalSearch} onChange={e=>setGlobalSearch(e.target.value)} onFocus={()=>setShowSearchResults(true)} onBlur={()=>setTimeout(()=>setShowSearchResults(false),150)}/>
            </div>
            {showSearchResults && globalSearch.trim() && (
              <div style={{position:"absolute",top:"110%",left:0,right:0,background:t.panel,border:`1px solid ${t.border}`,borderRadius:10,boxShadow:"0 12px 30px rgba(0,0,0,0.15)",zIndex:300,maxHeight:280,overflowY:"auto"}}>
                {searchResults.length===0 && <div style={{padding:14,fontSize:13,color:t.sub}}>No results for "{globalSearch}"</div>}
                {searchResults.map((r,i)=>(
                  <div key={i} style={{padding:"10px 14px",fontSize:13,borderBottom: i<searchResults.length-1?`1px solid ${t.border}`:"none",cursor:"pointer"}} onMouseDown={()=>{setPage(r.page); setGlobalSearch(""); setShowSearchResults(false);}}>
                    <span style={{color:t.sub,fontSize:11,textTransform:"uppercase",marginRight:8}}>{r.type}</span>
                    <span style={{fontWeight:600}}>{r.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:10,position:"relative"}}>
            <button style={S.btnGhost} onClick={()=>setDark(d=>!d)}>{dark?"☀️ Light":"🌙 Dark"}</button>
            <button style={S.iconBtn} onClick={()=>{setShowNotifs(o=>!o); setUnread(false);}}>
              🔔
              {unread && <span style={{width:7,height:7,background:"#dc2626",borderRadius:"50%",position:"absolute",top:7,right:7,display:"block"}}/>}
            </button>
            {showNotifs && (
              <div style={{position:"absolute",top:"110%",right:60,width:280,background:t.panel,border:`1px solid ${t.border}`,borderRadius:10,boxShadow:"0 12px 30px rgba(0,0,0,0.15)",zIndex:300}}>
                <div style={{padding:"12px 14px",fontWeight:700,fontSize:13,borderBottom:`1px solid ${t.border}`}}>Notifications</div>
                {NOTIFICATIONS.map((n,i)=>(
                  <div key={i} style={{padding:"10px 14px",fontSize:12.5,borderBottom: i<NOTIFICATIONS.length-1?`1px solid ${t.border}`:"none",color:t.muted}}>{n}</div>
                ))}
              </div>
            )}
            <div style={{width:34,height:34,borderRadius:"50%",background:`linear-gradient(135deg,${ACCENT},${ACCENT2})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}>AJ</div>
          </div>
        </header>
        <div style={S.body}>{pages[page]}</div>
      </div>
    </div>
  );
}