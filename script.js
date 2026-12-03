var I18N = {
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
var docEl = document.documentElement;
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
var track = document.getElementById("track");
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
