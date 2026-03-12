
:root{
  --bg:#07101a;
  --bg-2:#0b1321;
  --panel:#111a2b;
  --panel-2:#16233a;
  --panel-3:#1b2942;
  --text:#eef3ff;
  --muted:#a3b3d2;
  --accent:#ffd54a;
  --accent-2:#ff5a36;
  --line:#28375a;
  --good:#56d28d;
  --alert:#ff8a66;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:radial-gradient(circle at top,rgba(255,90,54,.08),transparent 24%),linear-gradient(180deg,#050a12,#09111d 20%,#07101a);color:var(--text);font-family:Inter,Segoe UI,Arial,sans-serif}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
body{min-height:100vh}
.container{max-width:1360px;margin:0 auto;padding:20px}
.topbar{position:sticky;top:0;z-index:20;background:rgba(6,11,19,.88);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.topbar-inner{display:flex;gap:18px;align-items:center;justify-content:space-between;max-width:1360px;margin:0 auto;padding:14px 20px}
.brand{display:flex;align-items:center;gap:14px;font-weight:900;letter-spacing:.06em}
.brand-mark{width:44px;height:44px;border-radius:14px;background:linear-gradient(135deg,var(--accent),var(--accent-2));display:grid;place-items:center;color:#111;font-weight:900;box-shadow:0 12px 30px rgba(255,90,54,.28)}
.brand-copy small{display:block;color:var(--muted);font-size:12px;font-weight:700;letter-spacing:.08em}
.nav{display:flex;flex-wrap:wrap;gap:10px}
.nav a{padding:10px 14px;border:1px solid var(--line);border-radius:999px;color:var(--muted);font-weight:700;font-size:14px;background:rgba(255,255,255,.01)}
.nav a.active,.nav a:hover{background:var(--panel);color:var(--text);border-color:#425689}
.page-head{margin:24px 0 10px}
.page-head h1{margin:0 0 6px;font-size:38px}
.page-head p{margin:0;color:var(--muted)}
.hero{padding:30px 0 16px}
.hero-card{position:relative;overflow:hidden;padding:30px;border:1px solid var(--line);border-radius:28px;background:
 linear-gradient(130deg,rgba(255,213,74,.12),rgba(255,90,54,.08) 28%,rgba(17,26,43,.98) 72%),
 linear-gradient(180deg,var(--panel),#0c1423)}
.hero-card:after{content:'';position:absolute;right:-30px;top:-34px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(255,213,74,.16),transparent 60%)}
.hero h1{margin:0 0 8px;font-size:clamp(30px,4vw,54px);line-height:1}
.hero p{margin:0;color:var(--muted);font-size:16px;max-width:900px}
.pill-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.pill{padding:10px 14px;background:rgba(255,255,255,.03);border:1px solid var(--line);border-radius:999px;color:var(--muted);font-weight:700}
.highlight{color:var(--accent)}
.kpis,.grid,.grid-3,.grid-2{display:grid;gap:16px;margin:18px 0}
.kpis{grid-template-columns:repeat(4,minmax(0,1fr))}
.grid{grid-template-columns:2fr 1.25fr}
.grid-2{grid-template-columns:1.2fr .8fr}
.grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.card{background:linear-gradient(180deg,var(--panel),#0c1423);border:1px solid var(--line);border-radius:22px;padding:18px;box-shadow:0 10px 30px rgba(0,0,0,.16)}
.card h3{margin:0 0 6px;font-size:14px;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.08em}
.metric{font-size:34px;font-weight:900;line-height:1.05}
.metric-sub{margin-top:6px;color:var(--muted);font-size:13px}
.section-title{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;margin:8px 0 12px}
.section-title h2{margin:0;font-size:22px}
.section-title p{margin:0;color:var(--muted);font-size:14px}
.table-wrap{overflow:auto}
table{width:100%;border-collapse:collapse}
th,td{padding:12px 10px;border-bottom:1px solid rgba(255,255,255,.08);text-align:left;font-size:14px}
th{color:var(--muted);font-weight:700}
tbody tr:hover{background:rgba(255,255,255,.03)}
.rank{font-weight:900}
.right{text-align:right}
.center{text-align:center}
.badge{display:inline-flex;align-items:center;gap:6px;background:#1d2948;border:1px solid #34466f;color:#e8efff;padding:5px 10px;border-radius:999px;font-size:12px;font-weight:700}
.badge.core{background:rgba(86,210,141,.12);border-color:rgba(86,210,141,.35)}
.badge.guest{background:rgba(125,114,255,.12);border-color:rgba(125,114,255,.35)}
.badge.pending{background:rgba(255,213,74,.1);border-color:rgba(255,213,74,.25)}
.list{display:grid;gap:10px}
.list-item{display:flex;justify-content:space-between;gap:10px;padding:12px;border-radius:16px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06)}
.muted{color:var(--muted)}
.footer{padding:28px 0 50px;color:var(--muted);font-size:13px}
.track-map{border-radius:18px;border:1px solid var(--line);overflow:hidden;background:#0b1220}
.info-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.info-chip{padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06)}
.info-chip strong{display:block;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px}
.pick-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.pick-card{padding:12px 14px;border-radius:16px;background:linear-gradient(180deg,#121d33,#0e1628);border:1px solid #25375d}
.pick-card h4{margin:0 0 8px;font-size:16px}
.pick-nums{display:flex;gap:8px;flex-wrap:wrap}
.pick-num{min-width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:rgba(255,213,74,.12);border:1px solid rgba(255,213,74,.28);font-weight:900}
.pick-num.empty{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.08);color:var(--muted)}
.note-list{margin:0;padding-left:18px;color:var(--muted);display:grid;gap:6px}
.tv-shell{min-height:100vh;background:radial-gradient(circle at top,rgba(255,90,54,.12),transparent 26%),linear-gradient(180deg,#050914,#08101b 30%,#050914)}
.tv-wrap{max-width:1880px;margin:0 auto;padding:22px}
.tv-head{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;padding:6px 0 18px}
.tv-title{font-size:64px;font-weight:900;line-height:.95;letter-spacing:.03em}
.tv-sub{font-size:20px;color:var(--muted);font-weight:700}
.tv-topline{display:flex;gap:12px;flex-wrap:wrap}
.tv-chip{padding:10px 14px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.03);color:var(--muted);font-weight:700}
.tv-layout{display:grid;grid-template-columns:1.25fr .95fr;gap:18px}
.tv-board{border:1px solid #344163;border-radius:28px;overflow:hidden;background:linear-gradient(180deg,#0d1730,#09111f)}
.tv-table th,.tv-table td{padding:18px 18px;font-size:24px}
.tv-table th{font-size:16px;text-transform:uppercase;letter-spacing:.08em}
.tv-table tbody tr:nth-child(1){background:linear-gradient(90deg,rgba(255,213,74,.18),transparent)}
.tv-table tbody tr:nth-child(2){background:linear-gradient(90deg,rgba(255,255,255,.08),transparent)}
.tv-table tbody tr:nth-child(3){background:linear-gradient(90deg,rgba(255,90,54,.14),transparent)}
.tv-side{display:grid;gap:16px}
.tv-panel{background:linear-gradient(180deg,#0d1730,#09111f);border:1px solid #344163;border-radius:28px;padding:18px}
.tv-panel h3{margin:0 0 12px;font-size:18px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.tv-trackgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.tv-trackstats{display:grid;gap:10px}
.tv-stat{padding:12px 14px;border-radius:18px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07)}
.tv-stat strong{display:block;color:var(--muted);font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.tv-picks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-height:420px;overflow:auto}
.tv-pick{padding:12px 14px;border-radius:18px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07)}
.tv-pick h4{margin:0 0 8px;font-size:18px}
.ticker{position:relative;overflow:hidden;border-radius:18px;background:#0b1325;border:1px solid #344163;padding:14px 0}
.ticker-track{display:flex;gap:36px;white-space:nowrap;animation:ticker 30s linear infinite;padding-left:100%}
.ticker-item{display:inline-flex;align-items:center;gap:10px;font-weight:800;color:#fff}
.ticker-dot{width:10px;height:10px;border-radius:50%;background:var(--alert);box-shadow:0 0 14px rgba(255,138,102,.5)}
@keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-100%)}}
@media (max-width:1150px){
  .kpis,.grid,.grid-3,.grid-2,.tv-layout,.tv-trackgrid,.pick-grid,.tv-picks{grid-template-columns:1fr}
  .topbar-inner{align-items:flex-start;flex-direction:column}
}

.card p{line-height:1.45}
.tv-title{font-size:70px}
