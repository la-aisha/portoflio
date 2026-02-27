import { useState, useEffect, useRef } from "react";

const ORANGE = "#FF4500";
const DARK = "#0a0a0a";
const DARK2 = "#141414";
const DARK3 = "#1e1e1e";
const DARK4 = "#2a2a2a";
const GRAY = "#888";
const WHITE = "#f0f0f0";

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Section({ children, id, style }) {
  const [ref, inView] = useInView(0.08);
  return (
    <section ref={ref} id={id} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(50px)",
      transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
      ...style,
    }}>
      {children}
    </section>
  );
}

function SectionTitle({ tag, title }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 56 }}>
      <p style={{ color: ORANGE, fontWeight: 600, fontSize: 12, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>{tag}</p>
      <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: -1 }}>{title}</h2>
    </div>
  );
}

// Typing animation
function TypingSlogan() {
  const lines = [
    { text: "Coder proprement, ", highlight: "c'est bien.", pause: 800 },
    { text: "Livrer de l'impact, ", highlight: "c'est mieux.", pause: 0 },
  ];
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [started, setStarted] = useState(false);
  const fullLine = (l) => l.text + l.highlight;

  useEffect(() => { const t = setTimeout(() => setStarted(true), 1200); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (!started) return;
    const current = lines[lineIndex];
    const full = fullLine(current);
    if (charIndex < full.length) {
      const speed = 50 + Math.random() * 40;
      const t = setTimeout(() => setCharIndex((c) => c + 1), speed);
      return () => clearTimeout(t);
    } else if (lineIndex < lines.length - 1) {
      const t = setTimeout(() => { setLineIndex((l) => l + 1); setCharIndex(0); }, current.pause);
      return () => clearTimeout(t);
    }
  }, [charIndex, lineIndex, started]);
  useEffect(() => { const t = setInterval(() => setShowCursor((c) => !c), 530); return () => clearInterval(t); }, []);

  const renderLine = (line, li) => {
    const full = fullLine(line);
    const isCurrentLine = li === lineIndex;
    const isPastLine = li < lineIndex;
    const chars = isPastLine ? full.length : isCurrentLine ? charIndex : 0;
    const displayed = full.slice(0, chars);
    const normalLen = line.text.length;
    const normalPart = displayed.slice(0, Math.min(normalLen, displayed.length));
    const highlightPart = displayed.length > normalLen ? displayed.slice(normalLen) : "";
    const isActive = isCurrentLine && started;
    const isDone = isPastLine || (isCurrentLine && charIndex >= full.length);
    const cursorEl = (
      <span style={{ display: "inline-block", width: 2, height: "1.1em", background: ORANGE, marginLeft: 2, verticalAlign: "text-bottom", opacity: showCursor ? 1 : 0, transition: "opacity 0.1s" }} />
    );
    return (
      <span key={li} style={{ display: "block", minHeight: "1.6em" }}>
        <span style={{ color: GRAY }}>{normalPart}</span>
        <span style={{ color: ORANGE, fontWeight: 700 }}>{highlightPart}</span>
        {((isActive && !isDone) || (isDone && li === lines.length - 1)) && cursorEl}
      </span>
    );
  };

  return (
    <p style={{ fontSize: "clamp(16px, 2.5vw, 22px)", marginTop: 24, lineHeight: 1.7, maxWidth: 620, margin: "24px auto 0", minHeight: "3.5em" }}>
      {lines.map((line, i) => renderLine(line, i))}
    </p>
  );
}

// Phone mockup slider
function PhoneSlider({ images }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (images.length <= 1) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % images.length), 3500);
    return () => clearInterval(t);
  }, [images.length]);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div style={{
        width: 180, height: 370, borderRadius: 24, background: "#000", padding: 5,
        boxShadow: `0 16px 50px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.08)`, position: "relative", overflow: "hidden"
      }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 19, overflow: "hidden", position: "relative", background: DARK3 }}>
          {images.map((src, i) => (
            <img key={i} src={src} alt="" style={{
              position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover",
              opacity: current === i ? 1 : 0, transition: "opacity .6s ease-in-out",
            }} />
          ))}
        </div>
        <div style={{ position: "absolute", top: 6, left: "50%", transform: "translateX(-50%)", width: 50, height: 4, borderRadius: 2, background: "#333" }} />
      </div>
      {images.length > 1 && (
        <div style={{ display: "flex", gap: 6 }}>
          {images.map((_, i) => (
            <div key={i} onClick={() => setCurrent(i)} style={{
              width: current === i ? 20 : 6, height: 6, borderRadius: 3,
              background: current === i ? ORANGE : DARK4,
              transition: "all .3s", cursor: "pointer"
            }} />
          ))}
        </div>
      )}
    </div>
  );
}

// Laptop mockup slider
function LaptopSlider({ images }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (images.length <= 1) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % images.length), 4000);
    return () => clearInterval(t);
  }, [images.length]);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: "100%" }}>
      <div style={{
        width: "100%", borderRadius: 10, background: "#222", padding: "6px 6px 0",
        boxShadow: `0 16px 50px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.06)`
      }}>
        <div style={{ width: "100%", aspectRatio: "16/10", borderRadius: "6px 6px 0 0", overflow: "hidden", position: "relative", background: DARK3 }}>
          {images.map((src, i) => (
            <img key={i} src={src} alt="" style={{
              position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover",
              opacity: current === i ? 1 : 0, transition: "opacity .6s ease-in-out",
            }} />
          ))}
        </div>
        <div style={{ height: 12, background: "linear-gradient(#333, #1a1a1a)", borderRadius: "0 0 4px 4px", marginTop: 2 }} />
      </div>
      <div style={{ width: "105%", height: 6, background: "#222", borderRadius: "0 0 50% 50%" }} />
      {images.length > 1 && (
        <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
          {images.map((_, i) => (
            <div key={i} onClick={() => setCurrent(i)} style={{
              width: current === i ? 20 : 6, height: 6, borderRadius: 3,
              background: current === i ? ORANGE : DARK4,
              transition: "all .3s", cursor: "pointer"
            }} />
          ))}
        </div>
      )}
    </div>
  );
}

// Tech badge
function TechBadge({ name, color }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px",
      background: `${color || ORANGE}15`, border: `1px solid ${color || ORANGE}30`,
      borderRadius: 50, fontSize: 12, fontWeight: 600, color: color || ORANGE,
      transition: "all .3s", cursor: "default",
    }}>
      {name}
    </span>
  );
}

const experiences = [
  { period: "Mar 2023 – Août 2023", role: "Dev Full-Stack", company: "TRANSPORTEO", location: "Dakar", type: "Contrat de prestation", desc: "Mise en place d'une plateforme pour les prestataires. Création du MCD avec Workbench, développement avec PHP, JavaScript et MySQL.", stack: ["PHP", "JavaScript", "MySQL"] },
  { period: "Avr 2023 – Sep 2023", role: "Développeur Laravel / Symfony", company: "FREELANCE", location: "Dakar", type: "Freelance", desc: "Création de sites web et applications.", stack: ["Laravel", "Symfony"] },
  { period: "Oct 2023 – Déc 2023", role: "Développeur Flutter", company: "ROHAYAHOLDING", location: "Dakar", type: "Mission", desc: "Conception d'application mobile avec Flutter et Firebase.", stack: ["Flutter", "Firebase"] },
  { period: "Jan 2024 – Mai 2024", role: "Dev Full-Stack & UX/UI Designer", company: "PROBOUTIK", location: "Dakar", type: "Mission", desc: "Mise en place de l'application mobile pour la gestion des commandes clients.", stack: ["Flutter", "Django"] },
  { period: "Juin 2024 – Déc 2024", role: "Développeur Mobile & UX/UI Designer", company: "HIZBUT-TARQIYYAH", location: "Dakar", type: "Freelance", desc: "Mise en place et maintenance de leur application mobile.", stack: ["Flutter", "Figma"] },
  { period: "Juil 2024 – Déc 2024", role: "Développeur Full-Stack", company: "INTECHGROUP", location: "Dakar", type: "CDD", desc: "Mise en place et maintenance de leur application mobile.", stack: ["Laravel", "Flutter"] },
  { period: "Avr 2025 – Août 2025", role: "Lead Dev Full-Stack", company: "MIRAHTEC", location: "Dakar", type: "CDD", desc: "Application KaisoDoc de gestion documentaire et Sénomètre pour les relevés compteurs SENEAU.", stack: ["Django", "Flutter"] },
  { period: "Sep 2025 – Jan 2026", role: "Lead IT", company: "DIOKO", location: "Dakar", type: "CDD", desc: "Application de paiement et gestion d'interopérabilité, plateforme pour Vivos Sénégal.", stack: ["Django", "Flutter", "Angular"] },
  { period: "Fév 2026 – Présent", role: "Responsable IT & Sales Manager", company: "FAST AND FLASH", location: "Dakar", type: "CDI", desc: "Gestion du département informatique, stratégie digitale et déploiement de solutions technologiques innovantes.", stack: ["Full-Stack"], current: true },
];

const techStack = [
  { category: "Frontend", items: [
    { name: "React", pct: 90, color: "#61DAFB" },
    { name: "Angular", pct: 85, color: "#DD0031" },
    { name: "Next.js", pct: 85, color: "#fff" },
    { name: "Vue.js", pct: 75, color: "#42B883" },
  ]},
  { category: "Backend", items: [
    { name: "Django", pct: 95, color: "#092E20" },
    { name: "Laravel", pct: 90, color: "#FF2D20" },
    { name: "Spring Boot", pct: 75, color: "#6DB33F" },
    { name: "Symfony", pct: 80, color: "#000" },
  ]},
  { category: "Mobile", items: [
    { name: "Flutter", pct: 95, color: "#02569B" },
    { name: "Dart", pct: 92, color: "#0175C2" },
    { name: "React Native", pct: 70, color: "#61DAFB" },
  ]},
  { category: "Database & Tools", items: [
    { name: "MySQL", pct: 90, color: "#4479A1" },
    { name: "MongoDB", pct: 82, color: "#47A248" },
    { name: "Firebase", pct: 88, color: "#FFCA28" },
    { name: "Git/GitHub", pct: 92, color: "#F05032" },
  ]},
  { category: "Design & CM", items: [
    { name: "Figma", pct: 88, color: "#A259FF" },
    { name: "Adobe Illustrator", pct: 80, color: "#FF9A00" },
    { name: "Canva", pct: 90, color: "#00C4CC" },
    { name: "Social Media", pct: 85, color: "#E1306C" },
  ]},
];

const projects = [
  { title: "KaisoDoc", desc: "Application de gestion documentaire + version mobile", stack: ["Django", "Flutter"], cat: "fullstack", color: "#FF4500" },
  { title: "Sénomètre", desc: "Relevés compteurs en eau pour SENEAU", stack: ["Django", "Flutter"], cat: "mobile", color: "#02569B" },
  { title: "App Paiement Interopérabilité", desc: "Plateforme de paiement & gestion d'interopérabilité", stack: ["Django", "Flutter", "Angular"], cat: "fullstack", color: "#845EF7" },
  { title: "App Livraison", desc: "Application de livraison pour la restauration avec géolocalisation", stack: ["Flutter", "Dart", "Firebase"], cat: "mobile", color: "#00C9A7" },
  { title: "E-Commerce Platform", desc: "Site e-commerce avec interface admin et paiement", stack: ["Angular"], cat: "web", color: "#DD0031" },
  { title: "Gestion Hospitalière", desc: "Système de gestion hospitalière complet", stack: ["Flutter", "Angular", "Laravel", "Firebase"], cat: "fullstack", color: "#FFC107" },
  { title: "Recherche Immobilière", desc: "App de recherche de biens immobiliers", stack: ["Flutter", "Node.js", "MongoDB"], cat: "mobile", color: "#47A248" },
  { title: "App Logistique", desc: "Application de livraison type Yango & Deliveroo", stack: ["Flutter", "Dart", "Firebase"], cat: "mobile", color: "#FFCA28" },
  { title: "Gestion Bancaire", desc: "Gestion des clients et transactions bancaires", stack: ["PHP", "JavaScript", "MySQL"], cat: "web", color: "#4479A1" },
  { title: "Gestion de Stock", desc: "CRUD avec rôles et sécurité", stack: ["Symfony"], cat: "web", color: "#fff" },
];

const formations = [
  { period: "2023 – 2024", title: "Master 2 en Génie Logiciel", school: "Institut Supérieur d'Informatique", location: "Dakar" },
  { period: "2021 – 2022", title: "Licence 3 en Génie Logiciel", school: "Institut Supérieur d'Informatique", location: "Dakar" },
  { period: "2017 – 2018", title: "Diplôme Supérieur de Technologie", school: "École Supérieure Polytechnique de Dakar", location: "Dakar" },
  { period: "2014 – 2015", title: "Baccalauréat Série S2", school: "Lycée de MBao", location: "Dakar" },
];

const services = [
  { icon: "💻", title: "Développement Web", desc: "Applications web performantes avec React, Angular, Django, Laravel et Next.js." },
  { icon: "📱", title: "Développement Mobile", desc: "Applications iOS & Android natives avec Flutter et Dart." },
  { icon: "🎨", title: "UX/UI Design", desc: "Interfaces intuitives et modernes conçues sur Figma et Adobe Illustrator." },
  { icon: "⚙️", title: "API & Backend", desc: "Architecture backend robuste, REST APIs et bases de données." },
  { icon: "📢", title: "Community Management", desc: "Gestion et animation de communautés en ligne, création de contenus visuels et stratégie social media." },
  { icon: "🚀", title: "Lead Technique", desc: "Pilotage d'équipes tech, choix d'architecture et revue de code." },
  { icon: "📊", title: "Stratégie Digitale", desc: "Plans de communication digitale, marketing et analyse de performance." },
];

const categories = ["tout", "fullstack", "web", "mobile"];

// Featured projects with images
const featuredProjects = [
  { title: "DIOKO", desc: "App de paiement et interopérabilité entre services de transfert et cryptomonnaies.", stack: ["Django", "Flutter", "Angular"], type: "Full-Stack", cat: "Full-Stack", color: "#0891B2", images: ["/images/dioko.png", "/images/dioko2.png", "/images/dioko3.png"], mockup: "phone" },
  { title: "Sénomètre", desc: "Relevés des compteurs d'eau pour SENEAU — inscription, dashboard et suivi conso.", stack: ["Django", "Flutter", "Figma"], type: "Mobile", cat: "Mobile", color: "#4479A1", images: ["/images/senometre.png", "/images/senometre2.png", "/images/seter1.png", "/images/seterr2.png", "/images/seterr3.png"], mockup: "phone" },
  { title: "App Logistique", desc: "Application de livraison type Yango & Deliveroo avec géolocalisation.", stack: ["Flutter", "Dart", "Firebase"], type: "Mobile", cat: "Mobile", color: "#DC2626", images: ["/images/livraison.png", "/images/livraison2.png", "/images/Acceuil -loader.png"], mockup: "phone" },
  { title: "KaisoDoc", desc: "Application de gestion documentaire complète + version mobile.", stack: ["Django", "Flutter"], type: "Full-Stack", cat: "Full-Stack", color: "#FF4500", images: ["/images/kaisodoc.png", "/images/kaisodoc2.png"], mockup: "phone" },
  { title: "Recherche Immobilière", desc: "App de recherche de biens immobiliers avec filtres et géolocalisation.", stack: ["Flutter", "Node.js", "MongoDB"], type: "Mobile", cat: "Mobile", color: "#47A248", images: ["/images/immo1.png", "/images/immo2.png"], mockup: "phone" },
  { title: "ProBoutik", desc: "Application mobile de gestion des commandes clients pour les commerces.", stack: ["Flutter", "Django"], type: "Mobile", cat: "Mobile", color: "#845EF7", images: ["/images/proboutique.png", "/images/proboutique2.png", "/images/proboutique3.png"], mockup: "phone" },
  { title: "Whole Order", desc: "Application de commande et livraison pour la restauration.", stack: ["Flutter", "Dart", "Firebase"], type: "Mobile", cat: "Mobile", color: "#00C9A7", images: ["/images/wholeordeur.png", "/images/wholeorder2.png", "/images/wholeorder3.png"], mockup: "phone" },
  { title: "Hizbut-Tarqiyyah", desc: "Application mobile pour la communauté — contenu, événements et notifications.", stack: ["Flutter", "Figma"], type: "Mobile", cat: "Mobile", color: "#1B5E20", images: ["/images/hizbu.png", "/images/hizbu2.png", "/images/hizbu3.png"], mockup: "phone" },
];

// UX projects with images
const uxProjects = [
  { title: "Innov", desc: "App d'enrollment biométrique — connexion, dashboard et gestion des inscriptions.", stack: ["Figma", "UX/UI"], type: "UX/UI Mobile", color: "#00897B", images: ["/images/innov.png", "/images/innov2.png"], mockup: "phone" },
  { title: "GreenSenegal", desc: "Plateforme écologique — reboiser, recycler, sensibiliser pour un Sénégal plus vert.", stack: ["Figma", "UX/UI", "Web Design"], type: "UX/UI Web", color: "#2E7D32", images: ["/images/grensenegalux.png", "/images/greensenegalux2.png", "/images/greensenegalux3.png"], mockup: "laptop" },
  { title: "ProCash", desc: "Solution de paiement commerciale — TPE, fonctionnalités clés et interface pro.", stack: ["Figma", "UX/UI", "Web Design"], type: "UX/UI Web", color: "#1E40AF", images: ["/images/prochasuxui.png", "/images/procash ux ui2.png", "/images/procashux3.png", "/images/ProcashLandingPage2.png"], mockup: "laptop" },
  { title: "Restaurant UI", desc: "Design d'interface pour une application de restauration — menu, commandes et réservations.", stack: ["Figma", "UX/UI"], type: "UX/UI Mobile", color: "#E65100", images: ["/images/restaurantui.png", "/images/restaurantui2.png", "/images/restaurantui3.png"], mockup: "phone" },
];

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCat, setActiveCat] = useState("tout");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [activeExp, setActiveExp] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filtered = activeCat === "tout" ? projects : projects.filter((p) => p.cat === activeCat);

  const navLinks = [
    { label: "Accueil", href: "#hero" },
    { label: "À propos", href: "#about" },
    { label: "Parcours", href: "#experience" },
    { label: "Stack", href: "#skills" },
    { label: "Projets", href: "#projects" },
    { label: "Designs", href: "#designs" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div style={{ background: DARK, color: WHITE, fontFamily: "'Outfit', sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,700;1,700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        ::selection { background:${ORANGE}; color:#fff; }
        ::-webkit-scrollbar { width:5px; }
        ::-webkit-scrollbar-track { background:${DARK}; }
        ::-webkit-scrollbar-thumb { background:${ORANGE}; border-radius:3px; }
        a { text-decoration:none; color:inherit; }

        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
        @keyframes slideUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 20px ${ORANGE}20} 50%{box-shadow:0 0 40px ${ORANGE}40} }

        .nav-link { position:relative; padding:4px 0; transition:color .3s; }
        .nav-link::after { content:''; position:absolute; bottom:-2px; left:0; width:0; height:2px; background:${ORANGE}; transition:width .3s; }
        .nav-link:hover::after { width:100%; }
        .nav-link:hover { color:${ORANGE}; }

        .card-hover { transition:all .4s cubic-bezier(0.16,1,0.3,1); }
        .card-hover:hover { transform:translateY(-6px); box-shadow:0 20px 60px rgba(255,69,0,.12); border-color:${ORANGE}40 !important; }

        .project-card { position:relative; overflow:hidden; border-radius:16px; cursor:pointer; transition:all .4s; }
        .project-card:hover { transform:translateY(-5px); }
        .project-card .overlay { position:absolute; inset:0; background:rgba(0,0,0,.75); display:flex; flex-direction:column; align-items:center; justify-content:center; opacity:0; transition:opacity .4s; gap:8px; padding:20px; }
        .project-card:hover .overlay { opacity:1; }

        .skill-bar { height:5px; border-radius:3px; background:${DARK4}; overflow:hidden; }
        .skill-fill { height:100%; border-radius:3px; transition:width 1.5s cubic-bezier(0.16,1,0.3,1); }

        .timeline-item { position:relative; padding-left:36px; padding-bottom:36px; border-left:2px solid ${DARK4}; cursor:pointer; transition:all .3s; }
        .timeline-item:last-child { border-left-color:transparent; padding-bottom:0; }
        .timeline-item::before { content:''; position:absolute; left:-7px; top:4px; width:12px; height:12px; border-radius:50%; background:${DARK}; border:2px solid ${DARK4}; z-index:1; transition:all .3s; }
        .timeline-item.current::before { background:${ORANGE}; border-color:${ORANGE}; box-shadow:0 0 12px ${ORANGE}; }
        .timeline-item:hover::before { border-color:${ORANGE}; }
        .timeline-item.active { border-left-color:${ORANGE}40; }
        .timeline-item.active::before { background:${ORANGE}; border-color:${ORANGE}; }

        .btn-primary { background:${ORANGE}; color:#fff; border:none; padding:14px 32px; border-radius:50px; font-size:14px; font-weight:600; cursor:pointer; transition:all .3s; font-family:'Outfit',sans-serif; letter-spacing:.5px; }
        .btn-primary:hover { background:#e03e00; transform:scale(1.05); box-shadow:0 8px 30px rgba(255,69,0,.35); }
        .btn-outline { background:transparent; color:${WHITE}; border:2px solid ${ORANGE}; padding:12px 30px; border-radius:50px; font-size:14px; font-weight:600; cursor:pointer; transition:all .3s; font-family:'Outfit',sans-serif; }
        .btn-outline:hover { background:${ORANGE}; color:#fff; }

        .cat-btn { background:none; border:1px solid ${DARK4}; color:${GRAY}; padding:8px 20px; border-radius:50px; cursor:pointer; font-size:12px; font-weight:600; transition:all .3s; font-family:'Outfit',sans-serif; text-transform:uppercase; letter-spacing:1.5px; }
        .cat-btn.active, .cat-btn:hover { background:${ORANGE}; border-color:${ORANGE}; color:#fff; }

        .input-field { width:100%; padding:14px 18px; background:${DARK3}; border:1px solid ${DARK4}; border-radius:12px; color:${WHITE}; font-size:14px; font-family:'Outfit',sans-serif; outline:none; transition:border .3s; }
        .input-field:focus { border-color:${ORANGE}; }
        .input-field::placeholder { color:#555; }

        .social-icon { width:44px; height:44px; border-radius:50%; border:1px solid ${DARK4}; display:flex; align-items:center; justify-content:center; transition:all .3s; cursor:pointer; font-size:16px; }
        .social-icon:hover { background:${ORANGE}; border-color:${ORANGE}; transform:scale(1.15); }

        .code-tag { font-family:'JetBrains Mono',monospace; font-size:11px; color:${ORANGE}; background:${ORANGE}12; padding:2px 8px; border-radius:4px; }

        .hamburger { display:none; flex-direction:column; gap:5px; cursor:pointer; z-index:1001; }
        .hamburger span { width:22px; height:2px; background:${WHITE}; transition:all .3s; }

        @media (max-width:768px) {
          .hamburger { display:flex; }
          .desktop-nav { position:fixed; top:0; right:-100%; width:70%; height:100vh; background:${DARK2}; flex-direction:column; padding:80px 40px; gap:24px; transition:right .4s; z-index:1000; box-shadow:-10px 0 40px rgba(0,0,0,.5); }
          .desktop-nav.open { right:0; }
          .grid-2 { grid-template-columns:1fr !important; }
          .grid-3 { grid-template-columns:1fr !important; }
          .grid-skills { grid-template-columns:1fr !important; }
        }

        .grain { position:fixed; top:0; left:0; width:100%; height:100%; pointer-events:none; z-index:9999; opacity:0.025;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
      `}</style>

      <div className="grain" />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(10,10,10,.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        padding: scrolled ? "10px 5%" : "18px 5%",
        transition: "all .4s", display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: scrolled ? `1px solid ${DARK3}` : "none"
      }}>
        <a href="#hero" style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>
          <span style={{ color: ORANGE }}>&lt;</span>Aisha<span style={{ color: ORANGE }}>/&gt;</span>
        </a>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span style={menuOpen ? { transform: "rotate(45deg) translate(5px,5px)" } : {}} />
          <span style={menuOpen ? { opacity: 0 } : {}} />
          <span style={menuOpen ? { transform: "rotate(-45deg) translate(5px,-5px)" } : {}} />
        </div>
        <div className={`desktop-nav ${menuOpen ? "open" : ""}`} style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="nav-link" onClick={() => setMenuOpen(false)}
              style={{ fontSize: 12, fontWeight: 500, letterSpacing: 1.5, textTransform: "uppercase", color: GRAY }}>
              {l.label}
            </a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        padding: "120px 5% 80px", position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: "8%", right: "8%", width: 350, height: 350, borderRadius: "50%", background: `radial-gradient(circle, ${ORANGE}12, transparent 70%)`, animation: "float 7s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "12%", left: "5%", width: 250, height: 250, borderRadius: "50%", background: `radial-gradient(circle, #02569B15, transparent 70%)`, animation: "float 9s ease-in-out infinite 1s" }} />

        <div style={{ maxWidth: 900, textAlign: "center", animation: "slideUp 1s ease-out" }}>
          <div style={{ display: "inline-flex", gap: 8, marginBottom: 24, flexWrap: "wrap", justifyContent: "center" }}>
            {["Full-Stack", "Mobile", "UX/UI", "Community Manager"].map((t) => (
              <span key={t} style={{ padding: "5px 14px", borderRadius: 50, border: `1px solid ${ORANGE}40`, color: ORANGE, fontSize: 12, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase" }}>{t}</span>
            ))}
          </div>
          <h1 style={{ fontSize: "clamp(44px, 8vw, 88px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: -2 }}>
            AISSATOU
            <br />
            <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: ORANGE }}>SEYE</span>
          </h1>
          <TypingSlogan />

          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 44, flexWrap: "wrap" }}>
            <a href="#projects"><button className="btn-primary">Voir mes projets</button></a>
            <a href="#contact"><button className="btn-outline">Me contacter</button></a>
          </div>

          <div style={{
            marginTop: 56, background: DARK2, border: `1px solid ${DARK4}`, borderRadius: 12, padding: "12px 20px",
            fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: GRAY, textAlign: "left", maxWidth: 480, margin: "56px auto 0",
            display: "inline-block"
          }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28CA41" }} />
            </div>
            <span style={{ color: "#28CA41" }}>aisha@dev</span><span style={{ color: GRAY }}>:</span><span style={{ color: "#61DAFB" }}>~</span><span style={{ color: GRAY }}>$ </span>
            <span style={{ color: WHITE }}>5+ ans d'expérience • Master Génie Logiciel</span>
          </div>

          <div style={{ marginTop: 60, animation: "pulse 2s infinite" }}>
            <div style={{ width: 22, height: 38, border: `2px solid ${GRAY}`, borderRadius: 11, margin: "0 auto", position: "relative" }}>
              <div style={{ width: 3, height: 7, background: ORANGE, borderRadius: 2, position: "absolute", top: 6, left: "50%", transform: "translateX(-50%)", animation: "float 1.5s infinite" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" style={{ padding: "100px 5%", maxWidth: 1100, margin: "0 auto" }}>
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
          <div>
            <div style={{ width: "100%", aspectRatio: "4/5", borderRadius: 20, background: `linear-gradient(135deg, ${DARK2}, ${DARK3})`, position: "relative", overflow: "hidden", border: `1px solid ${DARK4}` }}>
              <img src="/images/photo2.jpeg" alt="Aissatou Seye" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: `linear-gradient(to top, ${ORANGE}20, transparent)` }} />
              <div style={{ position: "absolute", top: 16, right: 16, background: ORANGE, color: "#fff", padding: "5px 14px", borderRadius: 50, fontSize: 11, fontWeight: 700, letterSpacing: .5 }}>SENIOR DEV & CM</div>
              <div style={{ position: "absolute", bottom: 16, left: 16, display: "flex", gap: 6 }}>
                {["Django", "Flutter", "Figma", "CM"].map((t) => (
                  <span key={t} style={{ background: "rgba(0,0,0,.6)", backdropFilter: "blur(8px)", padding: "4px 10px", borderRadius: 50, fontSize: 10, fontWeight: 600, color: WHITE }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
          <div>
            <p style={{ color: ORANGE, fontWeight: 600, fontSize: 12, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>À propos</p>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 40px)", fontWeight: 800, lineHeight: 1.15, marginBottom: 24 }}>
              Dev Full-Stack, Mobile<br />& CM basée à <span style={{ color: ORANGE }}>Dakar</span>
            </h2>
            <p style={{ color: GRAY, lineHeight: 1.85, fontSize: 14, marginBottom: 16 }}>
              Développeuse Web et Mobile, UX/UI Designer et Community Manager avec plus de 5 ans d'expérience. Spécialisée dans la conception d'applications web et mobiles performantes et la création de contenus visuels impactants.
            </p>
            <p style={{ color: GRAY, lineHeight: 1.85, fontSize: 14, marginBottom: 28 }}>
              Maîtrise de frameworks modernes tels que Django, Flutter, Angular, Laravel, React, Next.js et Spring Boot. Compétences en design UI/UX, gestion de communautés en ligne et stratégie digitale. Rigoureuse, créative et orientée résultats.
            </p>
            <div style={{ display: "flex", gap: 36, flexWrap: "wrap" }}>
              {[
                { n: "5+", l: "Années d'XP" },
                { n: "10+", l: "Projets livrés" },
                { n: "8+", l: "Entreprises" },
                { n: "50+", l: "Designs créés" },
              ].map((s) => (
                <div key={s.l}>
                  <div style={{ fontSize: 32, fontWeight: 900, color: ORANGE }}>{s.n}</div>
                  <div style={{ fontSize: 12, color: GRAY, marginTop: 4, fontWeight: 500 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" style={{ padding: "100px 5%", maxWidth: 850, margin: "0 auto" }}>
        <SectionTitle tag="Parcours" title="Expérience Professionnelle" />
        <div>
          {experiences.map((exp, i) => (
            <div key={i} className={`timeline-item ${exp.current ? "current" : ""} ${activeExp === i ? "active" : ""}`}
              onClick={() => setActiveExp(activeExp === i ? null : i)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <span style={{ fontSize: 11, color: ORANGE, fontWeight: 600, letterSpacing: 1, fontFamily: "'JetBrains Mono', monospace" }}>{exp.period}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 700, marginTop: 6 }}>{exp.role}</h3>
                  <p style={{ fontSize: 14, color: GRAY, marginTop: 3 }}>{exp.company} — {exp.location}</p>
                </div>
                <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 50, background: `${ORANGE}15`, color: ORANGE, fontWeight: 600 }}>{exp.type}</span>
              </div>
              {activeExp === i && (
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${DARK4}`, animation: "slideUp .4s" }}>
                  <p style={{ fontSize: 13, color: GRAY, lineHeight: 1.7, marginBottom: 10 }}>{exp.desc}</p>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {exp.stack.map((s) => <TechBadge key={s} name={s} />)}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 56 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: ORANGE }}>🎓</span> Formation
          </h3>
          <div style={{ display: "grid", gap: 12 }}>
            {formations.map((f, i) => (
              <div key={i} style={{ padding: 20, background: DARK2, borderRadius: 14, borderLeft: `3px solid ${i === 0 ? ORANGE : DARK4}`, border: `1px solid ${DARK4}`, borderLeftWidth: 3, borderLeftColor: i === 0 ? ORANGE : DARK4 }}>
                <span className="code-tag">{f.period}</span>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginTop: 8 }}>{f.title}</h4>
                <p style={{ color: GRAY, fontSize: 13, marginTop: 3 }}>{f.school} • {f.location}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* TECH STACK */}
      <Section id="skills" style={{ padding: "100px 5%", maxWidth: 1000, margin: "0 auto" }}>
        <SectionTitle tag="Expertise" title="Stack Technique" />
        <div className="grid-skills" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          {techStack.map((cat) => {
            const [ref, inView] = useInView(0.2);
            return (
              <div key={cat.category} ref={ref} style={{ background: DARK2, borderRadius: 20, padding: 28, border: `1px solid ${DARK4}` }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 20, color: ORANGE, letterSpacing: 1, textTransform: "uppercase" }}>{cat.category}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {cat.items.map((s) => (
                    <div key={s.name}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                        <span style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</span>
                        <span style={{ fontSize: 12, color: ORANGE, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>{s.pct}%</span>
                      </div>
                      <div className="skill-bar">
                        <div className="skill-fill" style={{ width: inView ? `${s.pct}%` : "0%", background: `linear-gradient(90deg, ${ORANGE}, ${ORANGE}90)` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* PROJECTS - Web & Mobile */}
      <Section id="projects" style={{ padding: "100px 5%", maxWidth: 1200, margin: "0 auto" }}>
        <SectionTitle tag="Réalisations" title="Projets Web & Mobile" />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }} className="grid-3">
          {featuredProjects.map((p, i) => (
            <div key={i} className="card-hover" style={{ background: DARK2, borderRadius: 20, overflow: "hidden", border: `1px solid ${DARK4}` }}>
              <div style={{ padding: "28px 24px 16px", display: "flex", justifyContent: "center", background: `linear-gradient(180deg, ${DARK3}, ${DARK2})` }}>
                {p.mockup === "phone" ? <PhoneSlider images={p.images} /> : <LaptopSlider images={p.images} />}
              </div>
              <div style={{ padding: "16px 22px 22px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <h3 style={{ fontSize: 17, fontWeight: 800 }}>{p.title}</h3>
                  <span className="code-tag">{p.cat}</span>
                </div>
                <p style={{ fontSize: 12, color: GRAY, lineHeight: 1.7, marginBottom: 12 }}>{p.desc}</p>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                  {p.stack.map((s) => <TechBadge key={s} name={s} />)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects Grid */}
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, textAlign: "center", color: GRAY, marginTop: 56 }}>Autres projets</h3>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 32, flexWrap: "wrap" }}>
          {categories.map((c) => (
            <button key={c} className={`cat-btn ${activeCat === c ? "active" : ""}`} onClick={() => setActiveCat(c)}>
              {c === "tout" ? "Tout" : c === "fullstack" ? "Full-Stack" : c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
        <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {filtered.filter(p => !["App Logistique", "Sénomètre", "App Livraison", "KaisoDoc", "App Paiement Interopérabilité", "Recherche Immobilière"].includes(p.title)).map((p, i) => (
            <div key={i} className="project-card" style={{ aspectRatio: "5/4", background: `linear-gradient(135deg, ${DARK2}, ${DARK3})`, border: `1px solid ${DARK4}` }}>
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${p.color}10, transparent)` }} />
              <div style={{ position: "absolute", top: 14, left: 14 }}>
                <span className="code-tag">{p.cat}</span>
              </div>
              <div style={{ position: "absolute", bottom: 18, left: 18, right: 18 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 5 }}>{p.title}</h3>
                <p style={{ fontSize: 11, color: GRAY, lineHeight: 1.5 }}>{p.desc}</p>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 8 }}>
                  {p.stack.map((s) => <span key={s} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 50, background: `${ORANGE}12`, color: ORANGE, fontWeight: 600 }}>{s}</span>)}
                </div>
              </div>
              <div className="overlay">
                <div style={{ background: ORANGE, width: 44, height: 44, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700 }}>↗</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* DESIGNS UX/UI */}
      <Section id="designs" style={{ padding: "100px 5%", maxWidth: 1200, margin: "0 auto" }}>
        <SectionTitle tag="Créations visuelles" title="Projets UX/UI Design" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 28 }} className="grid-3">
          {uxProjects.map((p, i) => (
            <div key={i} className="card-hover" style={{ background: DARK2, borderRadius: 20, overflow: "hidden", border: `1px solid ${DARK4}` }}>
              <div style={{ padding: p.mockup === "laptop" ? "20px 16px 12px" : "28px 24px 16px", display: "flex", justifyContent: "center", background: `linear-gradient(180deg, ${DARK3}, ${DARK2})` }}>
                {p.mockup === "phone" ? <PhoneSlider images={p.images} /> : <LaptopSlider images={p.images} />}
              </div>
              <div style={{ padding: "16px 22px 22px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <h3 style={{ fontSize: 17, fontWeight: 800 }}>{p.title}</h3>
                  <span style={{ fontSize: 9, padding: "4px 12px", borderRadius: 20, background: `${p.color}25`, color: p.color, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>{p.type}</span>
                </div>
                <p style={{ fontSize: 12, color: GRAY, lineHeight: 1.7, marginBottom: 12 }}>{p.desc}</p>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                  {p.stack.map((s) => <TechBadge key={s} name={s} />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SERVICES */}
      <Section id="services" style={{ padding: "100px 5%", maxWidth: 1100, margin: "0 auto" }}>
        <SectionTitle tag="Ce que je fais" title="Mes Services" />
        <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 18 }}>
          {services.map((s, i) => (
            <div key={i} className="card-hover" style={{ background: DARK2, borderRadius: 18, padding: 30, border: `1px solid ${DARK4}`, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, right: 0, width: 100, height: 100, background: `radial-gradient(circle at top right, ${ORANGE}08, transparent)` }} />
              <div style={{ fontSize: 32, marginBottom: 14 }}>{s.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ color: GRAY, fontSize: 13, lineHeight: 1.75 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" style={{ padding: "100px 5%", maxWidth: 1000, margin: "0 auto" }}>
        <SectionTitle tag="Parlons de votre projet" title="Contactez-moi" />
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <input className="input-field" placeholder="Votre nom" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              <input className="input-field" placeholder="Votre email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              <textarea className="input-field" placeholder="Décrivez votre projet..." rows={5} style={{ resize: "none" }} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
              <button className="btn-primary" style={{ width: "100%" }}>
                Envoyer le message
              </button>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 24 }}>
            {[
              { icon: "📍", label: "Localisation", value: "Petit Mbao, Dakar, Sénégal" },
              { icon: "📧", label: "Email", value: "aishaseye074@gmail.com" },
              { icon: "📞", label: "Téléphone", value: "+221 70 407 26 68" },
              { icon: "💻", label: "GitHub", value: "github.com/la-aisha" },
            ].map((c) => (
              <div key={c.label} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: DARK2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, border: `1px solid ${DARK4}`, flexShrink: 0 }}>
                  {c.icon}
                </div>
                <div>
                  <p style={{ fontSize: 11, color: GRAY, fontWeight: 500, letterSpacing: .5 }}>{c.label}</p>
                  <p style={{ fontSize: 14, fontWeight: 600 }}>{c.value}</p>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              {[
                { icon: "🐙", label: "GitHub" },
                { icon: "in", label: "LinkedIn" },
                { icon: "📸", label: "Instagram" },
                { icon: "💬", label: "WhatsApp" },
              ].map((s, i) => (
                <div key={i} className="social-icon" title={s.label}>{s.icon}</div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer style={{ padding: "36px 5%", borderTop: `1px solid ${DARK3}`, textAlign: "center", marginTop: 60 }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: GRAY }}>
          <span style={{ color: ORANGE }}>&lt;</span> © 2026 <span style={{ fontWeight: 600, color: WHITE }}>Aissatou Seye</span> — Tous droits réservés <span style={{ color: ORANGE }}>/&gt;</span>
        </div>
      </footer>
    </div>
  );
}
