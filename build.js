/* The screenplay: the REAL code of the page being built, chunk by chunk.
   html chunks join into result.html, css into styles.css, js into script.js. */
(function(root){
var BUILD = { chunks: [

{ f:'html', en:'HTML skeleton', ar:'هيكل HTML', code:
`<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tito Sumo \u00b7 web builder</title>
</head>
<body>
<div class="grain"></div>

<nav class="nav">
  <span class="logo">tito<em>.</em>sumo</span>
  <span class="pill"><i></i><b data-i18n="avail">Available for work</b></span>
  <button class="langbtn" id="langBtn" type="button">\u0639\u0631\u0628\u064a</button>
</nav>
` },

{ f:'css', en:'base styles', ar:'التنسيقات الأساسية', code:
`@font-face{font-family:"KOMission";src:url("fonts/KOMission-Black.otf");font-weight:900;font-display:swap}
@font-face{font-family:"Tajarib";src:url("fonts/Tajarib-Black.otf");font-weight:900;font-display:swap}
@font-face{font-family:"AlanSans";src:url("fonts/AlanSans-Variable.ttf");font-weight:100 900;font-display:swap}
@font-face{font-family:"KA Naskh";src:url("fonts/KAAlNaskhPro-Regular.ttf");font-weight:400;font-display:swap}

:root{
  --bg:#0a0b12; --panel:#10131e; --ink:#f2f5fb; --dim:#99a2b8; --faint:#5f687d;
  --teal:#8bf3e6; --sky:#46b7ff; --line:rgba(255,255,255,.09);
  --grad:linear-gradient(100deg,#8bf3e6,#46b7ff 55%,#2e7dff);
  --disp:"KOMission","Tajarib",sans-serif; --body:"AlanSans","KA Naskh",sans-serif;
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  background:
    radial-gradient(1000px 480px at 80% -8%,rgba(46,125,255,.16),transparent 60%),
    radial-gradient(800px 420px at 10% 108%,rgba(139,243,230,.08),transparent 55%),
    var(--bg);
  color:var(--ink); font-family:var(--body); overflow-x:hidden;
}
::selection{background:rgba(70,183,255,.35)}
.grain{position:fixed;inset:0;pointer-events:none;z-index:50;opacity:.05;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")}
` },

{ f:'css', en:'nav styling', ar:'تنسيق الشريط العلوي', code:
`.nav{
  position:sticky; top:14px; z-index:10; display:flex; align-items:center; gap:14px;
  max-width:1060px; margin:14px auto 0; padding:10px 16px;
  border:1px solid var(--line); border-radius:999px;
  background:rgba(13,16,26,.62); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px);
}
.logo{font:900 17px var(--disp);letter-spacing:.02em}
.logo em{font-style:normal;color:var(--sky)}
.pill{display:inline-flex;align-items:center;gap:8px;padding:6px 13px;border-radius:999px;
  border:1px solid rgba(139,243,230,.35);background:rgba(139,243,230,.07);
  font-size:10.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--teal)}
.pill i{width:7px;height:7px;border-radius:50%;background:var(--teal);animation:pulse 1.6s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(139,243,230,.5)}50%{opacity:.5;box-shadow:0 0 0 5px rgba(139,243,230,0)}}
.nav .langbtn{margin-inline-start:auto;padding:7px 16px;border-radius:999px;cursor:pointer;
  border:1px solid var(--line);background:transparent;color:var(--ink);font:700 13px "Tajarib","KOMission",sans-serif;transition:.2s}
.nav .langbtn:hover{border-color:rgba(70,183,255,.5)}
` },

{ f:'html', en:'hero markup', ar:'قسم البداية', code:
`
<header class="hero">
  <p class="eyebrow"><span class="edot"></span><span data-i18n="eyebrow">Designer &amp; web builder, Giza, Egypt</span></p>
  <h1 data-i18n-html="h1">Websites that <em>build themselves.</em></h1>
  <p class="sub" data-i18n="sub">I design and code interactive sites, scroll stories and dashboards, then ship them live.</p>
  <div class="cta">
    <a class="btn primary" href="#work" data-i18n="cta1">See the work</a>
    <a class="btn ghost" href="#contact" data-i18n="cta2">Start a project</a>
  </div>
  <div class="stats">
    <div><b data-count="7">0</b><span data-i18n="s1">live projects</span></div>
    <div><b data-count="2">0</b><span data-i18n="s2">languages</span></div>
    <div><b data-count="0">0</b><span data-i18n="s3">templates</span></div>
  </div>
</header>
` },

{ f:'css', en:'hero styles', ar:'تنسيق قسم البداية', code:
`.hero{max-width:1060px;margin:0 auto;padding:110px 24px 84px;text-align:center}
.eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:11.5px;font-weight:700;
  letter-spacing:.18em;text-transform:uppercase;color:var(--dim)}
.edot{width:8px;height:8px;background:var(--teal);transform:rotate(45deg);flex:0 0 auto}
.hero h1{margin-top:22px;font:900 clamp(44px,8vw,96px)/0.98 var(--disp);letter-spacing:-.02em}
.hero h1 em{font-style:normal;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{max-width:560px;margin:24px auto 0;color:var(--dim);font-size:18px;line-height:1.7}
.cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:36px}
.btn{display:inline-flex;align-items:center;padding:14px 28px;border-radius:999px;
  font:700 14px var(--body);text-decoration:none;transition:.25s}
.btn.primary{background:var(--grad);color:#04101c;box-shadow:0 8px 30px rgba(46,125,255,.35)}
.btn.primary:hover{box-shadow:0 10px 42px rgba(70,183,255,.5)}
.btn.ghost{border:1px solid var(--line);color:var(--ink)}
.btn.ghost:hover{border-color:rgba(139,243,230,.5)}
.stats{display:flex;gap:44px;justify-content:center;flex-wrap:wrap;margin-top:60px}
.stats b{display:block;font:900 32px var(--disp)}
.stats span{color:var(--faint);font-size:11.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
` },

{ f:'html', en:'marquee band', ar:'الشريط المتحرك', code:
`
<div class="marquee" aria-hidden="true">
  <div class="track" id="track">
    <span data-i18n="m1">Interactive websites</span><i></i>
    <span data-i18n="m2">Scroll stories</span><i></i>
    <span data-i18n="m3">Presentations</span><i></i>
    <span data-i18n="m4">Data dashboards</span><i></i>
    <span data-i18n="m5">Audio visuals</span><i></i>
  </div>
</div>
` },

{ f:'css', en:'marquee motion', ar:'حركة الشريط', code:
`.marquee{direction:ltr;overflow:hidden;border-block:1px solid var(--line);
  padding:18px 0;background:rgba(255,255,255,.02)}
.track{display:flex;gap:36px;width:max-content;animation:slide 26s linear infinite;
  font:900 22px var(--disp);letter-spacing:.06em;text-transform:uppercase;
  color:transparent;-webkit-text-stroke:1px rgba(139,243,230,.55)}
.track i{width:9px;height:9px;background:var(--sky);transform:rotate(45deg);align-self:center;flex:0 0 auto}
@keyframes slide{to{transform:translateX(-50%)}}
.marquee:hover .track{animation-play-state:paused}
` },

{ f:'html', en:'work grid', ar:'شبكة الأعمال', code:
`
<section class="work reveal" id="work">
  <p class="eyebrow"><span class="edot"></span><span data-i18n="wk">Selected work</span></p>
  <h2 data-i18n-html="wk_h">Shipped, live, <em>real.</em></h2>
  <div class="grid">
    <a class="card" href="https://unkowen10.github.io/gamr-restaurant/" target="_blank" rel="noopener">
      <div class="thumb t1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 3-2 4.5 0 7 1.5-1 2-2.5 2-4 2 2 3 4 3 6a5 5 0 0 1-10 0c0-3.5 2.5-5.5 5-9z"/></svg></div>
      <div class="cbody"><h3 data-i18n="p1t">Gamr</h3><p data-i18n="p1d">Cinematic Egyptian restaurant</p></div>
      <svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>
    </a>
    <a class="card" href="https://unkowen10.github.io/bones-presentation/" target="_blank" rel="noopener">
      <div class="thumb t2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 9.5a2.5 2.5 0 1 1 3-3l4.5 4.5a2.5 2.5 0 1 1 3 3 2.5 2.5 0 1 1-3 3L10.5 12.5a2.5 2.5 0 1 1-3-3z"/></svg></div>
      <div class="cbody"><h3 data-i18n="p2t">Bones</h3><p data-i18n="p2d">Scroll-driven anatomy deck</p></div>
      <svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>
    </a>
    <a class="card" href="https://unkowen10.github.io/sumo-os/" target="_blank" rel="noopener">
      <div class="thumb t3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/><path d="M6.5 6.6h.01M9.5 6.6h.01"/></svg></div>
      <div class="cbody"><h3 data-i18n="p3t">Sumo OS</h3><p data-i18n="p3d">A desktop OS in the browser</p></div>
      <svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>
    </a>
    <a class="card" href="https://unkowen10.github.io/resonance-audio-visuals/" target="_blank" rel="noopener">
      <div class="thumb t4"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h2l2.5-7 3 14 3-10 2 3h5.5"/></svg></div>
      <div class="cbody"><h3 data-i18n="p4t">Resonance</h3><p data-i18n="p4d">Audio-reactive 3D visuals</p></div>
      <svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>
    </a>
    <a class="card" href="https://unkowen10.github.io/egypt-map-story/" target="_blank" rel="noopener">
      <div class="thumb t5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg></div>
      <div class="cbody"><h3 data-i18n="p5t">Where Egypt Lives</h3><p data-i18n="p5d">A data story on a map</p></div>
      <svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>
    </a>
    <a class="card" href="https://unkowen10.github.io/designer-portfolio/" target="_blank" rel="noopener">
      <div class="thumb t6"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg></div>
      <div class="cbody"><h3 data-i18n="p6t">Designer Portfolio</h3><p data-i18n="p6d">Selected design work</p></div>
      <svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>
    </a>
  </div>
</section>
` },

{ f:'css', en:'card styles', ar:'تنسيق الكروت', code:
`.work,.services,.contact{max-width:1060px;margin:0 auto;padding:96px 24px}
.work h2,.services h2,.contact h2{margin-top:18px;font:900 clamp(30px,5vw,54px)/1.05 var(--disp);letter-spacing:-.01em}
.work h2 em,.services h2 em,.contact h2 em{font-style:normal;
  background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:42px}
.card{position:relative;display:flex;flex-direction:column;border:1px solid var(--line);
  border-radius:16px;overflow:hidden;background:var(--panel);color:var(--ink);text-decoration:none;
  transition:transform .3s,border-color .3s,box-shadow .3s}
.card:hover{transform:translateY(-5px);border-color:rgba(70,183,255,.45);box-shadow:0 24px 50px rgba(2,8,23,.6)}
.thumb{height:128px;display:grid;place-items:center}
.thumb svg{width:40px;height:40px;opacity:.95}
.t1{background:linear-gradient(135deg,#3d1508,#b4501e 60%,#e8b04b)}
.t2{background:linear-gradient(135deg,#101a2e,#2e5a8f 60%,#9fc6e8)}
.t3{background:linear-gradient(135deg,#16112e,#5b3a8f 60%,#b48ce8)}
.t4{background:linear-gradient(135deg,#062a26,#0f766e 60%,#5eead4)}
.t5{background:linear-gradient(135deg,#0f2415,#2c6e3f 60%,#a3d9a5)}
.t6{background:linear-gradient(135deg,#2b0f1e,#8f2e56 60%,#e89fc0)}
.cbody{padding:16px 18px 20px}
.cbody h3{font:900 17px var(--disp)}
.cbody p{margin-top:5px;color:var(--dim);font-size:13.5px}
.go{position:absolute;top:12px;inset-inline-end:12px;width:17px;height:17px;opacity:.85}
` },

{ f:'html', en:'services', ar:'الخدمات', code:
`
<section class="services reveal">
  <p class="eyebrow"><span class="edot"></span><span data-i18n="sv">What I do</span></p>
  <h2 data-i18n-html="sv_h">Design to deploy, <em>one pair of hands.</em></h2>
  <div class="svc">
    <div class="scard">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l7 17 2.5-7.5L21 11z"/></svg>
      <h3 data-i18n="v1t">Interactive websites</h3>
      <p data-i18n="v1d">Sites that react, move and feel alive. Never templates.</p>
    </div>
    <div class="scard">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>
      <h3 data-i18n="v2t">Scroll presentations</h3>
      <p data-i18n="v2d">Decks rebuilt as scroll-driven web stories.</p>
    </div>
    <div class="scard">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-8"/><path d="M22 20H2"/></svg>
      <h3 data-i18n="v3t">Data dashboards</h3>
      <p data-i18n="v3d">Numbers turned into maps, charts and stories.</p>
    </div>
  </div>
</section>
` },

{ f:'css', en:'service styles', ar:'تنسيق الخدمات', code:
`.svc{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:42px}
.scard{border:1px solid var(--line);border-radius:16px;padding:26px 22px;
  background:var(--panel);transition:transform .3s,border-color .3s}
.scard:hover{transform:translateY(-4px);border-color:rgba(139,243,230,.4)}
.scard svg{width:26px;height:26px;color:var(--teal)}
.scard h3{margin:14px 0 8px;font:900 17px var(--disp)}
.scard p{color:var(--dim);font-size:14px;line-height:1.65}
` },

{ f:'html', en:'contact + footer', ar:'التواصل والذيل', code:
`
<section class="contact reveal" id="contact">
  <h2 data-i18n-html="c_h">Let us build <em>yours.</em></h2>
  <p class="sub" data-i18n="c_p">One person, start to finish: design, code, deploy.</p>
  <a class="btn primary big" href="https://github.com/unkowen10" target="_blank" rel="noopener">github.com/unkowen10</a>
</section>

<footer class="foot">
  <span>\u00a9 <span id="yr">2026</span> Tito Sumo</span>
  <span data-i18n="fmeta">This page wrote itself, live.</span>
</footer>
</body>
</html>
` },

{ f:'css', en:'responsive + rtl', ar:'التجاوب والعربي', code:
`.contact{text-align:center}
.btn.big{margin-top:32px;font-size:15px}
.foot{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;
  max-width:1060px;margin:0 auto;padding:26px 24px 34px;
  border-top:1px solid var(--line);color:var(--faint);font-size:12.5px}
html[dir=rtl] body{--disp:"Tajarib","KOMission",sans-serif;--body:"KA Naskh","AlanSans",sans-serif}
.reveal{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s ease}
.reveal.in{opacity:1;transform:none}
@media(max-width:820px){.grid,.svc{grid-template-columns:1fr 1fr}}
@media(max-width:560px){
  .grid,.svc{grid-template-columns:1fr}
  .hero{padding:76px 18px 60px}
  .stats{gap:24px}
  .nav{top:8px;margin:8px 10px 0;flex-wrap:wrap;border-radius:22px}
  .work,.services,.contact{padding:64px 18px}
}
@media(prefers-reduced-motion:reduce){
  .track{animation:none}
  .reveal{transition:none;opacity:1;transform:none}
}
` },

{ f:'js', en:'translations', ar:'الترجمات', code:
`var I18N = {
  en: {
    avail: "Available for work",
    eyebrow: "Designer & web builder, Giza, Egypt",
    h1: "Websites that <em>build themselves.</em>",
    sub: "I design and code interactive sites, scroll stories and dashboards, then ship them live.",
    cta1: "See the work", cta2: "Start a project",
    s1: "live projects", s2: "languages", s3: "templates",
    m1: "Interactive websites", m2: "Scroll stories", m3: "Presentations",
    m4: "Data dashboards", m5: "Audio visuals",
    wk: "Selected work", wk_h: "Shipped, live, <em>real.</em>",
    p1t: "Gamr", p1d: "Cinematic Egyptian restaurant",
    p2t: "Bones", p2d: "Scroll-driven anatomy deck",
    p3t: "Sumo OS", p3d: "A desktop OS in the browser",
    p4t: "Resonance", p4d: "Audio-reactive 3D visuals",
    p5t: "Where Egypt Lives", p5d: "A data story on a map",
    p6t: "Designer Portfolio", p6d: "Selected design work",
    sv: "What I do", sv_h: "Design to deploy, <em>one pair of hands.</em>",
    v1t: "Interactive websites", v1d: "Sites that react, move and feel alive. Never templates.",
    v2t: "Scroll presentations", v2d: "Decks rebuilt as scroll-driven web stories.",
    v3t: "Data dashboards", v3d: "Numbers turned into maps, charts and stories.",
    c_h: "Let us build <em>yours.</em>",
    c_p: "One person, start to finish: design, code, deploy.",
    fmeta: "This page wrote itself, live."
  },
  ar: {
    avail: "متاح لمشاريع جديدة",
    eyebrow: "مصمم ومطور مواقع، الجيزة، مصر",
    h1: "مواقع <em>بتبني نفسها.</em>",
    sub: "بصمم وببرمج مواقع تفاعلية وقصص بالاسكرول وداشبوردز، وبرفعها لايف.",
    cta1: "شوف الشغل", cta2: "ابدأ مشروعك",
    s1: "مشاريع لايف", s2: "لغتين", s3: "قوالب جاهزة",
    m1: "مواقع تفاعلية", m2: "قصص بالاسكرول", m3: "عروض تقديمية",
    m4: "لوحات بيانات", m5: "مرئيات صوتية",
    wk: "شغل مختار", wk_h: "اتنشر وشغال <em>بجد.</em>",
    p1t: "جمر", p1d: "موقع مطعم مصري سينمائي",
    p2t: "العظام", p2d: "عرض تشريحي بالاسكرول",
    p3t: "Sumo OS", p3d: "نظام تشغيل كامل جوه المتصفح",
    p4t: "Resonance", p4d: "مرئيات ثلاثية الأبعاد بتتفاعل مع الصوت",
    p5t: "فين بتعيش مصر", p5d: "قصة بيانات على خريطة",
    p6t: "بورتفوليو التصميم", p6d: "أعمال تصميم مختارة",
    sv: "بعمل إيه", sv_h: "من التصميم للنشر، <em>إيد واحدة.</em>",
    v1t: "مواقع تفاعلية", v1d: "مواقع بتتفاعل وبتتحرك وتحسها عايشة، مش قوالب.",
    v2t: "عروض بالاسكرول", v2d: "البرزنتيشن بتاعك بتتبني من تاني كقصة ويب بالاسكرول.",
    v3t: "داشبورد وبيانات", v3d: "الأرقام بتتحول لخرايط ورسوم وقصص.",
    c_h: "يلا نبني <em>بتاعك.</em>",
    c_p: "شخص واحد من الأول للآخر: تصميم وكود ونشر.",
    fmeta: "الصفحة دي كتبت نفسها، لايف."
  }
};
` },

{ f:'js', en:'language toggle', ar:'زر اللغة', code:
`var docEl = document.documentElement;
var lang = localStorage.getItem("ts-lang") || "en";

function setLang(l) {
  lang = l;
  localStorage.setItem("ts-lang", l);
  docEl.lang = l;
  docEl.dir = (l === "ar") ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(function(el) {
    var v = I18N[l][el.getAttribute("data-i18n")];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function(el) {
    var v = I18N[l][el.getAttribute("data-i18n-html")];
    if (v) el.innerHTML = v;
  });
  document.getElementById("langBtn").textContent = (l === "ar") ? "EN" : "عربي";
}

document.getElementById("langBtn").addEventListener("click", function() {
  setLang(lang === "ar" ? "en" : "ar");
});
setLang(lang);
` },

{ f:'js', en:'counters + reveal', ar:'العدّادات والظهور', code:
`var track = document.getElementById("track");
track.innerHTML += track.innerHTML;

document.querySelectorAll("[data-count]").forEach(function(el) {
  var n = +el.getAttribute("data-count"), t0 = null;
  function step(t) {
    if (!t0) t0 = t;
    var p = Math.min(1, (t - t0) / 900);
    el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
  setTimeout(function() { el.textContent = n; }, 1300);
});

var io = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(function(el) { io.observe(el); });

document.getElementById("yr").textContent = new Date().getFullYear();
` }

]};
root.BUILD = BUILD;
})(typeof window !== "undefined" ? window : globalThis);
