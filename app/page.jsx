"use client";

import { useEffect, useId, useRef, useState } from "react";
import { faqs } from "../lib/faqs.mjs";
import { policies } from "../lib/policies.mjs";

const services = [
  { name: "Business digitalization", slug: "business-digitalization", short: "Digital presence", icon: "brand", headline: "A useful online presence, built around you.", description: "Help offline and traditional businesses establish and grow across marketplaces, social media, and other digital channels. Platforms are selected to fit your business; there is no fixed list.", deliverables: ["Business and channel discovery", "Marketplace and social presence", "Platform recommendations", "Scope tailored to your goals"], tags: ["MARKETPLACES", "SOCIAL MEDIA", "DIGITAL CHANNELS"] },
  { name: "7-Day Research & Content Planning", slug: "research-content-planning", short: "Research & planning", icon: "growth", headline: "Seven days to understand the work ahead.", description: "We research your business, niche, and current industry trends, then deliver a project file with the upcoming content plan and details. No editing or uploading happens during research.", deliverables: ["Business and niche research", "Current trend review", "Upcoming content plan", "Project file with content details"], tags: ["7 DAYS", "RESEARCH", "CONTENT PLAN"] },
  { name: "Reel Production & Editing", slug: "reel-production-editing", short: "Reels & editing", icon: "reels", headline: "Short-form stories with a clear direction.", description: "We create and edit short-form videos and Reels around the theme and sample agreed during the research phase.", deliverables: ["Theme and sample alignment", "Short-form video production", "Reel editing", "Up to three minor revisions per edit"], tags: ["REELS", "PRODUCTION", "EDITING"] },
  { name: "SEO", slug: "seo", short: "SEO support", icon: "growth", headline: "Help the right people find your business.", description: "Search engine optimization support is scoped to your goals and agreed before the contract is signed.", deliverables: ["SEO support scoped to your business", "Prior agreement before signing", "Clear deliverables in your contract"], tags: ["SEARCH", "DISCOVERY", "AGREED SCOPE"] },
  { name: "Paid Ads", slug: "paid-ads", short: "Paid ads", icon: "social", headline: "Campaign support with an agreed scope.", description: "Advertising campaigns are planned around your goals. Paid advertising is agreed before signing; later additions need extra payment or a separate contract.", deliverables: ["Campaign support", "Scope set before signing", "Clear costs and responsibilities"], tags: ["CAMPAIGNS", "ADVERTISING", "AGREED SCOPE"] },
  { name: "Social Media Management", slug: "social-media-management", short: "Social management", icon: "social", headline: "A steady rhythm for your social presence.", description: "Ongoing management, planning, and structured publishing based on your approved content plan and the platforms chosen for your business.", deliverables: ["Ongoing page management", "Content planning", "Structured publishing rhythm", "Platform scope agreed in writing"], tags: ["PLANNING", "PUBLISHING", "MANAGEMENT"] },
];



function Icon({ name, size = 24, ...props }) {
  const paths = {
    social: <><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /><path d="M17 7h.01" /></>,
    instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r=".7" fill="currentColor" stroke="none" /></>,
    linkedin: <><rect x="3.5" y="3.5" width="17" height="17" rx="2" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></>,
    whatsapp: <><path d="M20 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.1A8.5 8.5 0 1 1 20 11.5Z" /><path d="M8.5 8.2c.5 3 2.1 4.6 5.2 5.3l1.2-1.1 2 .9c-.2 1.4-1.2 2.2-2.5 2.2-3.8-.4-6.7-3.3-7.1-7.1 0-1.3.8-2.3 2.2-2.5l.9 2-1.1 1.2" /></>,
    reels: <><rect x="5" y="3" width="14" height="18" rx="3" /><path d="m10 9 5 3-5 3V9ZM5 7h14M9 3l2 4m3-4 2 4" /></>,
    brand: <><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" /></>,
    growth: <><path d="M4 20h16M6 16v-4m6 4V8m6 8V4" /><circle cx="6" cy="9" r="1" /><circle cx="12" cy="5" r="1" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
    phone: <path d="M8 3H5a2 2 0 0 0-2 2c0 9 7 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5Z" />,
    chat: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l-1 1v-9.5a9 9 0 0 1 18 0ZM7 11h10M7 15h6" />,
    pause: <path d="M8 5v14M16 5v14" />,
    play: <path d="m8 5 11 7-11 7V5Z" />,
    plus: <path d="M12 5v14M5 12h14" />,
    copy: <><rect x="8" y="8" width="12" height="13" rx="2" /><path d="M16 8V3H3v13h5" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name] || paths.brand}</svg>;
}

function Star({ className = "" }) {
  return <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="m50 0 9 32 26-17-17 26 32 9-32 9 17 26-26-17-9 32-9-32-26 17 17-26L0 50l32-9-17-26 26 17Z" /></svg>;
}

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return <article className={`faq-item${open ? " is-open" : ""}`}>
    <h3><button id={`${id}-question`} aria-expanded={open} aria-controls={`${id}-answer`} onClick={() => setOpen(!open)}>{question}<Icon name="plus" size={20} /></button></h3>
    <div className="faq-answer" id={`${id}-answer`} role="region" aria-labelledby={`${id}-question`} aria-hidden={!open}><div><p>{answer}</p></div></div>
  </article>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navRef = useRef(null);
  const [activeService, setActiveService] = useState(0);
  const [motionPaused, setMotionPaused] = useState(false);
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  const [compactNavigation, setCompactNavigation] = useState(false);
  const [compactServices, setCompactServices] = useState(false);
  const [selectedServices, setSelectedServices] = useState([]);
  const [brief, setBrief] = useState(null);
  const [briefPayload, setBriefPayload] = useState(null);
  const [sendState, setSendState] = useState({ status: "idle", message: "" });
  const [copyState, setCopyState] = useState("");
  const [year, setYear] = useState(2026);
  const sceneRef = useRef(null);
  const progressRef = useRef(null);
  const menuButtonRef = useRef(null);
  const briefPreviewRef = useRef(null);
  const siteRef = useRef(null);
  const pointerFrameRef = useRef(0);

  const quickContactRef = useRef(null);
  const sendAttemptRef = useRef(0);
  const sendingSubmissionRef = useRef(null);

  useEffect(() => {
    if (brief) briefPreviewRef.current?.focus({ preventScroll: false });
  }, [brief]);

  useEffect(() => {
    setYear(new Date().getFullYear());
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => { setMotionPaused(preference.matches); setSystemReducedMotion(preference.matches); };
    syncPreference();
    preference.addEventListener("change", syncPreference);
    const navigationQuery = window.matchMedia("(max-width: 900px)");
    const serviceQuery = window.matchMedia("(max-width: 650px)");
    const syncScreen = () => { setCompactNavigation(navigationQuery.matches); setCompactServices(serviceQuery.matches); };
    syncScreen();
    navigationQuery.addEventListener("change", syncScreen);
    serviceQuery.addEventListener("change", syncScreen);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("revealed"); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    document.querySelectorAll("[data-reveal]").forEach(element => { element.classList.add("reveal-ready"); observer.observe(element); });
    const motionObserver = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle("motion-offscreen", !entry.isIntersecting)), { rootMargin: "140px 0px" });

    document.querySelectorAll("[data-motion-region]").forEach(element => motionObserver.observe(element));
    const syncVisibility = () => siteRef.current?.classList.toggle("page-inactive", document.hidden);
    document.addEventListener("visibilitychange", syncVisibility);
    syncVisibility();
    let pending = 0;
    const heroSection = document.getElementById("home");
    const contactSection = document.getElementById("contact");
    const updateProgress = () => {
      if (pending) return;
      pending = window.requestAnimationFrame(() => {
        const range = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${range > 0 ? window.scrollY / range : 0})`;
        const pastHero = heroSection && heroSection.getBoundingClientRect().bottom < 80;
        const beforeContact = contactSection && contactSection.getBoundingClientRect().top > window.innerHeight + 80;
        quickContactRef.current?.classList.toggle("is-visible", Boolean(pastHero && beforeContact));
        const anchor = Math.min(window.innerHeight * 0.38, window.innerHeight - 100);
        const navigationSections = ["home", "services", "studio-approach", "clients", "growth-plan", "dedicated-team", "process", "studio", "policies", "faq", "contact"];
        const visibleSections = navigationSections.map(id => ({ id, rect: document.getElementById(id)?.getBoundingClientRect() })).filter(section => section.rect);
        const activeId = visibleSections.find(({ rect }) => rect.top <= anchor && rect.bottom > anchor)?.id
          ?? visibleSections.reduce((closest, section) => {
            const distance = section.rect.top > anchor ? section.rect.top - anchor : anchor - section.rect.bottom;
            return distance < closest.distance ? { id: section.id, distance } : closest;
          }, { id: "home", distance: Infinity }).id;
        setActiveSection(current => current === activeId ? current : activeId);
        pending = 0;
      });
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => { observer.disconnect(); motionObserver.disconnect(); preference.removeEventListener("change", syncPreference); navigationQuery.removeEventListener("change", syncScreen); serviceQuery.removeEventListener("change", syncScreen); document.removeEventListener("visibilitychange", syncVisibility); window.removeEventListener("scroll", updateProgress); window.cancelAnimationFrame(pending); window.cancelAnimationFrame(pointerFrameRef.current); };
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const updateIndicator = () => {
      const activeLink = nav.querySelector('a[aria-current="location"]:not(.button)');
      const indicator = nav.querySelector(".nav-active-indicator");
      if (!activeLink || !indicator || window.matchMedia("(max-width: 900px)").matches) { indicator?.classList.remove("is-visible"); return; }
      indicator.style.width = `${activeLink.offsetWidth}px`;
      indicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
      indicator.classList.add("is-visible");
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeSection]);

  useEffect(() => {
    if (!menuOpen || !compactNavigation) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [menuOpen, compactNavigation]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = event => { if (event.key === "Escape") { setMenuOpen(false); menuButtonRef.current?.focus(); } };
    const closeOnResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    const closeOutside = event => { if (!event.target.closest(".site-header")) setMenuOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    window.addEventListener("resize", closeOnResize);
    return () => { document.removeEventListener("keydown", closeOnEscape); document.removeEventListener("pointerdown", closeOutside); window.removeEventListener("resize", closeOnResize); };
  }, [menuOpen]);

  const clearPreparedBrief = () => {
    sendAttemptRef.current += 1;
    setBrief(null);
    setBriefPayload(null);
    setSendState({ status: "idle", message: "" });
  };
  const chooseService = name => { setSelectedServices(current => current.includes(name) ? current : [...current, name]); clearPreparedBrief(); };
  const moveScene = event => {
    if (motionPaused || event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    const rx = ((event.clientY - box.top) / box.height - .5) * -6;
    const ry = ((event.clientX - box.left) / box.width - .5) * 9;
    window.cancelAnimationFrame(pointerFrameRef.current);
    pointerFrameRef.current = window.requestAnimationFrame(() => { sceneRef.current?.style.setProperty("--rx", `${rx}deg`); sceneRef.current?.style.setProperty("--ry", `${ry}deg`); });
  };
  const resetScene = () => { window.cancelAnimationFrame(pointerFrameRef.current); sceneRef.current?.style.setProperty("--rx", "0deg"); sceneRef.current?.style.setProperty("--ry", "0deg"); };
  const prepareBrief = event => {
    event.preventDefault();
    if (sendState.status === "sending") return;
    for (const field of ["name", "business", "goal"]) {
      const input = event.currentTarget.elements.namedItem(field);
      if (!input.value.trim()) {
        input.setCustomValidity("Please add a little more than spaces.");
        input.reportValidity();
        return;
      }
    }
    const data = new FormData(event.currentTarget);
    sendAttemptRef.current += 1;
    setBriefPayload({
      name: data.get("name").trim(), business: data.get("business").trim(), email: data.get("email").trim(),
      services: [...selectedServices], page: data.get("page").trim(), goal: data.get("goal").trim(),
      company_url: String(data.get("company_url") || ""),
      submissionId: window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`,
    });
    setSendState({ status: "idle", message: "" });
    const text = `Hi Xach Media, I’d like to discuss a project.\n\nName: ${data.get("name").trim()}\nBusiness: ${data.get("business").trim()}\nEmail: ${data.get("email").trim()}\nInterested in: ${selectedServices.length ? selectedServices.join(", ") : "Help choosing the right service"}\nCurrent page: ${data.get("page").trim() || "Not shared"}\n\nMy goal:\n${data.get("goal").trim()}`;
    setBrief(text); setCopyState("");
  };
  const copyBrief = async () => {
    try { await navigator.clipboard.writeText(brief); setCopyState("Brief copied."); }
    catch { setCopyState("Select and copy the text above to share your brief."); }
  };
  const sendBrief = async () => {
    if (!briefPayload || sendState.status === "sending" || sendState.status === "sent" || sendingSubmissionRef.current === briefPayload.submissionId) return;
    const attempt = ++sendAttemptRef.current;
    const submissionId = briefPayload.submissionId;
    sendingSubmissionRef.current = submissionId;
    setSendState({ status: "sending", message: "Sending your enquiry to Xach Media…" });
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(briefPayload), signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      if (attempt !== sendAttemptRef.current) return;
      if (!response.ok || result?.success !== true) {
        setSendState({ status: "error", message: typeof result?.error === "string" ? result.error : "We couldn’t send your enquiry. Please try again, or use WhatsApp or the email draft below." });
        return;
      }
      setSendState({ status: "sent", message: "Thanks — we’ve received your enquiry. Our team will contact you as soon as possible." });
    } catch {
      if (attempt === sendAttemptRef.current) setSendState({ status: "error", message: "We couldn’t confirm your email was sent. Please retry, or use WhatsApp or the email draft below. Your brief is still here." });
    } finally {
      window.clearTimeout(timeout);
      if (sendingSubmissionRef.current === submissionId) sendingSubmissionRef.current = null;
    }
  };

  const activeNavSection = activeSection === "studio-approach" || activeSection === "growth-plan" ? "services" : activeSection;

  return <div ref={siteRef} className={`agency-site${motionPaused ? " motion-paused" : ""}${menuOpen ? " menu-open" : ""}`}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="container header-inner">
      <a className="wordmark" href="#home" aria-label="Xach Media home"><span className="logo-crop"><img src="/xach-purple-logo.png" alt="" width="52" height="52" /></span><span>Xach<span className="wordmark-media">media</span></span></a>
      <button className="menu-toggle" ref={menuButtonRef} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      <nav ref={navRef} className={`main-nav${menuOpen ? " is-open" : ""}`} id="main-navigation" aria-label="Main navigation" inert={compactNavigation && !menuOpen ? true : undefined}>
        {[['home', 'Home', '#home'], ['services', 'Services', '#services'], ['clients', 'Client Work', '#clients'], ['dedicated-team', 'Dedicated Team', '#dedicated-team'], ['process', 'Process', '#process'], ['policies', 'Policies', '#policies'], ['faq', 'FAQ', '#faq'], ['studio', 'About', '#studio']].map(([id, name, href]) => <a href={href} key={id} aria-current={activeNavSection === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>{name}</a>)}
        <span className="nav-active-indicator" aria-hidden="true" />
        <a className="button button-small" href="#contact" aria-current={activeNavSection === "contact" ? "location" : undefined} onClick={() => setMenuOpen(false)}>Start a project</a>
      </nav>
    </div><div className="scroll-progress" ref={progressRef} aria-hidden="true" /></header>
    <div className={`navigation-shade${menuOpen ? " is-open" : ""}`} aria-hidden="true" onClick={() => setMenuOpen(false)} />

    <main id="main">
      <section className="hero" id="home" data-motion-region><div className="container">
        <div className="hero-topline"><span className="eyebrow">XACH MEDIA · DIGITAL MARKETING STUDIO</span><span className="hero-top-note">Research first. Clear scope. Structured delivery.</span></div>
        <div className="hero-grid">
          <div className="hero-copy"><h1 className="brand-slogan">Built for Growth.<br /><span>Structured for Scale.</span></h1><p>Xach Media (spelled X-A-C-H) is a remote-first digital marketing agency led by Abdul Hadi Khan. We help businesses in Pakistan and internationally plan social media, content, and creative around real business goals.</p><div className="hero-actions"><a className="button" href="#contact">Start your project</a><a className="button button-outline" href="#contact">Get 3 Free Trend &amp; Growth Ideas</a><a className="text-link" href="#services">Explore our services</a></div><div className="hero-signature"><span className="signature-line" /><span>BUSINESS-FIRST RESEARCH.<br /><strong>STRUCTURED DELIVERY.</strong></span></div></div>
          <div className="hero-scene" onPointerMove={moveScene} onPointerLeave={resetScene} aria-label="Xach Media brand in motion">
            <div className="scene-grid" aria-hidden="true" /><div className="scene-glow" aria-hidden="true" />
            <div className="scene-object" ref={sceneRef}><div className="orbital-ring ring-one" /><div className="orbital-ring ring-two" /><div className="brand-disc"><div className="disc-edge" /><img src="/xach-purple-logo.png" alt="Xach Media purple metallic emblem" width="400" height="400" fetchPriority="high" /><div className="disc-sheen" /></div><div className="scene-satellite satellite-one"><Star /></div><div className="scene-satellite satellite-two" /></div>
            <div className="scene-note scene-note-top"><span className="tiny-icon"><Icon name="social" size={19} /></span><div>Ideas with direction.<small>CONTENT THAT FEELS LIKE YOU</small></div></div>
            <div className="scene-note scene-note-bottom"><span className="waveform" aria-hidden="true">{Array.from({length: 12}, (_, i) => <i key={i} />)}</span><div>Your story. In motion.<small>REELS & CREATIVE</small></div></div>
            <div className="scene-caption"><span>THE XACH PERSPECTIVE</span><button className="motion-control" aria-pressed={motionPaused} disabled={systemReducedMotion} onClick={() => setMotionPaused(!motionPaused)}><Icon name={motionPaused ? "play" : "pause"} size={14} />{systemReducedMotion ? "Reduced motion" : motionPaused ? "Resume motion" : "Pause motion"}</button></div>
          </div>
        </div>
        <div className="hero-bottom"><span>A clear voice. A consistent presence. A brand people recognize.</span><a href="#services">Discover what we do</a></div>
      </div></section>
      <div className="marquee" data-motion-region aria-label="Research, digitalization, structured delivery"><div className="marquee-track">{[0,1].map(group => <div className="marquee-group" key={group} aria-hidden={group === 1 ? true : undefined}>{["Research before production", "Platforms tailored to you", "Built for growth"].map(word => <span key={word}><Star />{word}</span>)}</div>)}</div></div>

      <section className="services-section section" id="services"><div className="container">
        <div className="section-heading" data-reveal><div><span className="eyebrow">WHAT WE BRING TO THE TABLE</span><h2>From first research<br /><span>to consistent delivery.</span></h2></div><p>We tailor platforms and services to your business. A broader platform list or wider scope takes more work and increases pricing.</p></div>
        <div className="expertise-layout" data-reveal><div className="service-tabs" role="tablist" aria-label="Agency expertise" aria-orientation={compactServices ? "horizontal" : "vertical"}>{services.map((service,index) => <button key={service.name} id={`service-tab-${index}`} role="tab" aria-selected={activeService === index} aria-controls={`service-panel-${index}`} tabIndex={activeService === index ? 0 : -1} className={activeService === index ? "is-active" : ""} onClick={() => setActiveService(index)} onKeyDown={event => { let next; if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % services.length; else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + services.length - 1) % services.length; else if (event.key === 'Home') next = 0; else if (event.key === 'End') next = services.length - 1; if (next !== undefined) { event.preventDefault(); setActiveService(next); document.getElementById(`service-tab-${next}`)?.focus(); } }}><Icon name={service.icon} /><span>{service.short}</span><span className="tab-indicator"><Icon name="plus" size={18} /></span></button>)}</div>
          {services.map((service,index) => <div className="service-panel" role="tabpanel" id={`service-panel-${index}`} aria-labelledby={`service-tab-${index}`} hidden={activeService !== index} key={service.name} tabIndex={0}><div className="panel-top"><span className="eyebrow">{service.name}</span><Icon name={service.icon} size={38} /></div><h3>{service.headline}</h3><p>{service.description}</p><ul className="deliverables">{service.deliverables.map(item => <li key={item}><Icon name="check" size={17} />{item}</li>)}</ul><div className="service-panel-bottom"><div className="tag-list">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="text-link" href="#contact" onClick={() => chooseService(service.name)}>Let’s talk about {service.short.toLowerCase()}</a></div></div>)}
        </div><p className="scope-note">No fixed platform list. We agree on channels, scope, deliverables, and pricing before the contract is signed.</p><div className="service-detail-links"><span className="eyebrow">EXPLORE EACH SERVICE</span><div>{services.map(service => <a href={`/services/${service.slug}`} key={service.slug}>{service.name}<span aria-hidden="true">↗</span></a>)}</div></div>
      </div></section>

      <section className="studio-approach-section section" id="studio-approach"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow">QUALITY OVER QUANTITY</span><h2>Why Work With<br /><span>Xach Media?</span></h2></div><p>We don’t sell a preset count of posts. We learn your business, study the market, and shape the work around what your audience needs to see.</p></div><article className="approach-callout" data-reveal><p className="approach-quote">“Your style. Our craft. A brand built around you.”</p><p>Your business sets the direction. We shape the strategy, identity, and creative around your theme and style, helping you build a recognizable presence in your industry from the ground up. Already have a Reel idea? We sharpen its hook and trend angle, then turn it into a clear creative direction.</p></article><div className="concept-heading" data-reveal><div><span className="eyebrow">ORIGINAL STUDIO CONCEPTS</span><h3>How We Think</h3></div><p>Creative explorations by Xach Media. These are not client work or campaign results.</p></div><div className="concept-grid" data-motion-region><article className="concept-card" data-reveal><span className="concept-label">SKINCARE · SOCIAL DIRECTION</span><h3>NŪRA</h3><a className="concept-artwork" href="/Xach-Media-Portfolio.pdf#page=5" target="_blank" rel="noopener noreferrer" aria-label="Open the NŪRA studio concept in the portfolio"><img className="concept-image" src="/xach-concept-nura.jpg" alt="Warm-toned skincare campaign artwork for the fictional NŪRA studio concept." width="1000" height="1250" /></a><dl><div><dt>Business goal</dt><dd>Build confidence in a considered skincare routine.</dd></div><div><dt>Market angle</dt><dd>Ingredient transparency and simple, credible education.</dd></div><div><dt>Creative &amp; offer</dt><dd>A calm routine-led Reel with a thoughtful starter-set invitation.</dd></div><div><dt>Why it’s different</dt><dd>It answers a real buying question instead of filling a posting quota.</dd></div></dl></article><article className="concept-card" data-reveal><span className="concept-label">FASHION &amp; CULTURE · BRAND PRESENCE</span><h3>OFFSCRIPT</h3><a className="concept-artwork" href="/Xach-Media-Portfolio.pdf#page=6" target="_blank" rel="noopener noreferrer" aria-label="Open the OFFSCRIPT studio concept in the portfolio"><img className="concept-image" src="/xach-concept-offscript.jpg" alt="Editorial fashion artwork for the fictional OFFSCRIPT studio concept." width="1000" height="1250" /></a><dl><div><dt>Business goal</dt><dd>Make a distinct point of view easy to recognize.</dd></div><div><dt>Market angle</dt><dd>Editorial styling, cultural references, and creator-led discovery.</dd></div><div><dt>Creative &amp; offer</dt><dd>A signature-look sequence paired with a limited seasonal edit.</dd></div><div><dt>Why it’s different</dt><dd>A repeatable visual language gives each release a reason to follow.</dd></div></dl></article><article className="concept-card" data-reveal><span className="concept-label">XACH MEDIA · MOTION &amp; REVEAL</span><h3>XACH MEDIA</h3><a className="concept-artwork concept-artwork-logo" href="/Xach-Media-Portfolio.pdf#page=7" target="_blank" rel="noopener noreferrer" aria-label="Open the Xach Media motion concept in the portfolio"><img className="concept-image" src="/xach-purple-logo.png" alt="Xach Media purple brand mark used in the motion concept." width="400" height="400" /></a><dl><div><dt>Business goal</dt><dd>Introduce the studio with a memorable brand moment.</dd></div><div><dt>Market angle</dt><dd>Short, tactile motion and a clear reveal suited to vertical video.</dd></div><div><dt>Creative &amp; offer</dt><dd>A logo reveal that resolves into “Built for Growth. Structured for Scale.”</dd></div><div><dt>Why it’s different</dt><dd>The motion carries the positioning, rather than relying on a generic trend.</dd></div></dl></article></div><div className="portfolio-actions" data-reveal><a className="button" href="/Xach-Media-Portfolio.pdf" target="_blank" rel="noopener noreferrer">View Portfolio (PDF)</a><a className="button button-outline" href="/Xach-Media-Portfolio.pdf" download>Download Portfolio PDF</a></div></div></section>

      <section className="client-work-section section" id="clients" aria-labelledby="client-work-title"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow">CURRENT CLIENT COLLABORATIONS</span><h2 id="client-work-title">Different businesses.<br /><span>Work shaped to fit.</span></h2></div><p>Two ongoing collaborations, each with a different split of planning and production. Xach Media’s role is agreed around how each client already works.</p></div><div className="client-work-grid" data-motion-region><article className="client-work-card" data-reveal><div className="client-card-top"><span className="client-index">01 / PLANNING</span><span className="client-mark" aria-hidden="true">CW</span></div><h3>Clean Wheels PK</h3><p>For each new car project, Clean Wheels PK comes to Xach Media for content ideas and a research-led plan delivered as a PDF. Their team handles the recording and editing.</p><div className="client-deliverable"><span className="eyebrow">XACH MEDIA’S ROLE</span><strong>Project-specific content ideas &amp; planning</strong></div><a className="client-profile-link" href="https://www.instagram.com/clean_wheels.pk/" target="_blank" rel="noopener noreferrer">View Clean Wheels PK on Instagram <span aria-hidden="true">↗</span></a></article><article className="client-work-card client-work-card-featured" data-reveal><div className="client-card-top"><span className="client-index">02 / CREATIVE PRODUCTION</span><span className="client-mark" aria-hidden="true">GL</span></div><h3>Grid &amp; Logic</h3><p>Grid &amp; Logic develops its content plan in-house. Xach Media creates the agreed social posts and Reels for the brand.</p><div className="client-deliverable"><span className="eyebrow">XACH MEDIA’S ROLE</span><strong>Social post &amp; Reel creation</strong></div><a className="client-profile-link" href="https://www.instagram.com/gridandlogic/" target="_blank" rel="noopener noreferrer">View Grid &amp; Logic on Instagram <span aria-hidden="true">↗</span></a></article></div></div></section>

      <section className="growth-plan-section section" id="growth-plan"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow">A USEFUL FIRST ENGAGEMENT</span><h2>Next-Month Growth Plan<br /><span>Strategy PDF.</span></h2></div><p>Get a tailored plan for your business, audience, current market trends, and creative direction, without committing to full execution first.</p></div><div className="growth-plan-grid"><article className="growth-plan-card" data-reveal><span className="eyebrow">STANDARD DELIVERY</span><h3>27-day lead time</h3><p>Deep research, quality analysis, trend-backed Reel concepts, and customer-focused offer ideas shaped into a next-month plan.</p></article><article className="growth-plan-card growth-plan-card-featured" data-reveal><span className="eyebrow">URGENT / RUSH DELIVERY</span><h3>3-day turnaround</h3><p>Priority planning for a faster start. A higher rush fee applies; confirm the fee and available slot before booking.</p></article></div><div className="growth-plan-terms" data-reveal><p><strong>40% advance to reserve your slot and start immediately · 60% on delivery.</strong></p><a className="button" href="#contact">Discuss a Growth Plan</a></div></div></section>

      <section className="dedicated-team-section section" id="dedicated-team"><div className="container"><article className="dedicated-team-card" data-reveal><div className="dedicated-team-heading"><span className="eyebrow">A TEAM SIZED TO YOUR SCOPE</span><span className="dedicated-team-range">1–5 SPECIALISTS</span></div><h2>Dedicated Team, Tailored to Your Scope</h2><p>Each agreed project receives a specific team of 1–5 specialists, selected for the work. Before we begin, we confirm the team size and specialist roles against your scope. The mix depends on your goals and investment; a broader scope can support deeper strategy, faster execution, and more hands-on creative output, with an option for exclusive, on-site focus at your location.</p><a className="button" href="#contact">Discuss a Dedicated Team</a></article></div></section>

      <section className="manifesto" data-motion-region><div className="container manifesto-inner" data-reveal><Star /><span className="eyebrow">BUILT FOR GROWTH. STRUCTURED FOR SCALE.</span><h2>Start with a plan.<br /><span>Move with purpose.</span></h2><div className="manifesto-bottom"><p>Seven days of research.<br />Thirty days of structured execution.</p><a className="button button-dark" href="#policies">Understand our process</a></div></div></section>

      <section className="process-section section" id="process"><div className="container process-layout"><div className="process-intro" data-reveal><span className="eyebrow">FROM FIRST HELLO TO WHAT’S NEXT</span><h2>Good work.<br /><span>Clear process.</span></h2><p>You should know what we’re making, why we’re making it, and what happens next.</p><a className="text-link" href="#contact">Tell us what you have in mind</a><div className="process-doodle" data-motion-region aria-hidden="true"><span>YOUR BUSINESS</span><div><i /><Star /><i /></div><strong>OUR CREATIVE ENERGY</strong></div></div><div className="process-steps">{[
          { title: "Discovery and cooperation.", text: "We learn about your business, goals, theme, niche, and priorities. Your input gives our research a useful foundation.", label: "DISCOVERY" },
          { title: "Seven days of research.", text: "We study your business and current industry trends, then deliver a project file with your upcoming content plan. No editing or uploading takes place in this phase.", label: "RESEARCH" },
          { title: "Thirty days of execution.", text: "We produce and edit the agreed content, then follow the structured publishing and approval rhythm in your plan.", label: "EXECUTION" },
          { title: "Review and next steps.", text: "You have 24 hours to approve content and up to three minor revisions per edit. Contract length and next steps are set around your needs.", label: "DELIVERY" },
        ].map(step => <article className="process-step" key={step.label} data-reveal><div className="process-marker"><span /></div><div><span className="eyebrow">{step.label}</span><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div></div></section>

      <section className="studio-section section" id="studio"><div className="container studio-layout"><div className="founder-visual" data-reveal data-motion-region><div className="founder-visual-top"><span>XACH MEDIA</span><Star /></div><div className="founder-art"><div className="founder-full-name" aria-hidden="true"><span>Abdul Hadi</span><span>Khan<span className="founder-name-star">✳</span></span><small>BUILT FOR GROWTH.<br />STRUCTURED FOR SCALE.</small></div><div className="founder-orbit" /><div className="founder-orbit orbit-offset" /><div className="founder-light" /></div><div className="founder-name"><h3>Abdul Hadi Khan</h3><span>Founder &amp; CEO, Xach Media</span></div></div><div className="studio-copy" data-reveal><span className="eyebrow">THE TEAM BEHIND THE WORK</span><h2>Business-first.<br /><span>Clear by design.</span></h2><p className="studio-lead">Xach Media helps businesses in Pakistan and internationally build an online presence suited to their goals.</p><p>Founded and led by student entrepreneur Abdul Hadi Khan, we research your business and niche, recommend tailored platforms, and deliver content and management within an agreed scope.</p><div className="studio-values"><span><Icon name="check" size={16} />Research before production</span><span><Icon name="check" size={16} />A clear scope and payment plan</span><span><Icon name="check" size={16} />Structured work and approvals</span></div><div className="founder-profile-links"><a className="text-link" href="/about/abdul-hadi-khan">Read Abdul’s founder profile</a><a className="text-link" href="https://www.linkedin.com/in/abdul-hadi-khan-/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a></div></div></div></section>

      <section className="insights-section section" id="insights"><div className="container"><div className="section-heading"><div><span className="eyebrow">FIELD NOTES FROM XACH MEDIA</span><h2>Useful thinking.<br /><span>Before the work begins.</span></h2></div><p>Guides by Abdul Hadi Khan on business digitalization, Pakistan’s marketing landscape, platform choices, and research-led content planning.</p></div><div className="home-insight-links"><a href="/insights/social-media-management-pakistan-scope-guide"><span className="eyebrow">SOCIAL MEDIA GUIDE</span><strong>What to Scope Before Hiring Social Media Management in Pakistan</strong><span className="text-link">Read the guide</span></a><a href="/insights/choose-digital-platforms-pakistan-business"><span className="eyebrow">PAKISTAN BUSINESS GUIDE</span><strong>How to Choose Digital Platforms for a Business in Pakistan</strong><span className="text-link">Read the guide</span></a><a href="/insights/choosing-digital-marketing-agency-pakistan"><span className="eyebrow">AGENCY SELECTION GUIDE</span><strong>How to Choose a Digital Marketing Agency in Pakistan</strong><span className="text-link">Read the guide</span></a><a href="/insights/seven-day-content-research-process"><span className="eyebrow">THE XACH PROCESS</span><strong>What Happens During a Seven-Day Content Research Phase?</strong><span className="text-link">Read the guide</span></a><a href="/insights" className="all-insights-link">Explore all insights <span aria-hidden="true">↗</span></a></div></div></section>

      <section className="policies-section section" id="policies"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow">CLEAR TERMS. SHARED EXPECTATIONS.</span><h2>How we work<br /><span>together.</span></h2></div><p>Your contract records the scope, schedule, payment terms, and any business-specific details that apply to your project.</p></div><div className="policy-grid">{policies.map(([title, text], index) => <article className="policy-card" key={title}><span className="policy-number">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="faq-section section" id="faq"><div className="container faq-layout"><div data-reveal><a className="eyebrow" href="#faq">XACH MEDIA FAQ</a><h2>Good questions.<br /><span>Straight answers.</span></h2><p>Still have something on your mind?<br /><a href="mailto:xachmedia@gmail.com" className="text-link">Ask us directly</a></p></div><div className="faq-list">{faqs.map(([question, answer]) => <FaqItem key={question} question={question} answer={answer} />)}</div></div></section>

      <section className="contact-section section" id="contact"><div className="container"><div className="contact-head" data-reveal><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Got a vision?<br /><span>Let’s give it presence.</span><Star /></h2></div><div className="contact-layout"><div className="contact-intro"><h3>Start with a conversation.</h3><p>Tell us a little about your business and what you have in mind. We’ll use that as the starting point for a plan.</p><p className="response-promise">Remote team · Replies within 24 hours.</p><a className="contact-direct" href="mailto:xachmedia@gmail.com"><Icon name="mail" /><span><small>DROP US A LINE</small>xachmedia@gmail.com</span></a><a className="contact-direct" href="tel:+923453186700"><Icon name="phone" /><span><small>CALL OR WHATSAPP</small>+92 345 3186700</span></a><a className="contact-whatsapp" href="https://wa.me/923453186700" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={20} />WhatsApp: +92 345 3186700</a><a className="contact-whatsapp" href="https://www.linkedin.com/company/xachmedia" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={20} />Xach Media on LinkedIn</a><a className="contact-whatsapp" href="https://www.linkedin.com/in/abdul-hadi-khan-/" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={20} />Abdul Hadi Khan on LinkedIn</a><div className="brief-note"><span>THE FIRST STEP</span><p>A few details. One useful conversation.<br />A clearer idea of what’s next.</p></div></div>
          <div className="brief-card"><form onInput={event => event.target.setCustomValidity?.("")} onSubmit={prepareBrief} onChange={() => { if (brief) clearPreparedBrief(); }}><fieldset className="brief-fields" disabled={sendState.status === "sending"}><label className="contact-honeypot" aria-hidden="true">Leave this field empty<input name="company_url" type="text" autoComplete="off" tabIndex={-1} /></label><div className="form-title"><h3>Your project brief</h3><span>LET’S GET TO KNOW YOU</span></div><div className="form-fields"><label>Your name<input name="name" autoComplete="name" enterKeyHint="next" placeholder="What should we call you?" required maxLength={100} /></label><label>Business / brand<input name="business" autoComplete="organization" enterKeyHint="next" placeholder="Your business name" required maxLength={150} /></label><label className="full-field">Email address<input name="email" type="email" autoComplete="email" enterKeyHint="next" placeholder="you@yourbusiness.com" required maxLength={200} /></label></div><fieldset className="service-choices"><legend>What would you like help with?</legend><p className="service-choice-help">Choose any that apply. Unsure? You can leave this blank.</p><div>{services.map(service => <label className={selectedServices.includes(service.name) ? "is-checked" : ""} key={service.name}><input type="checkbox" name="services" value={service.name} checked={selectedServices.includes(service.name)} onChange={event => { setSelectedServices(current => event.target.checked ? [...current, service.name] : current.filter(value => value !== service.name)); clearPreparedBrief(); }} /><span><Icon name={selectedServices.includes(service.name) ? "check" : "plus"} size={14} />{service.short}</span></label>)}</div></fieldset><label className="form-label">Your page or website <span>(optional)</span><input name="page" type="text" inputMode="url" enterKeyHint="next" autoCapitalize="none" spellCheck={false} placeholder="instagram.com/yourbrand" maxLength={300} /></label><label className="form-label">What would you like to achieve?<textarea name="goal" rows={3} placeholder="A little about your business, your goals, or the idea you can’t stop thinking about…" required maxLength={3000} /></label><button type="submit" className="button brief-submit">Prepare my project brief</button><p className="form-help">Review your brief, then send it directly to Xach Media or share it on WhatsApp.</p></fieldset></form>
          {brief && <section className="brief-preview" ref={briefPreviewRef} tabIndex={-1} aria-label="Your prepared brief" aria-live="polite"><span className="eyebrow">READY WHEN YOU ARE</span><h3>Review your project brief.</h3><label className="sr-only" htmlFor="prepared-brief">Prepared project brief</label><textarea id="prepared-brief" value={brief} readOnly rows={9} /><button className="button direct-send-button" type="button" onClick={sendBrief} disabled={sendState.status === "sending" || sendState.status === "sent"} aria-describedby="email-send-status">{sendState.status === "sending" ? <span className="send-spinner" aria-hidden="true" /> : <Icon name={sendState.status === "sent" ? "check" : "mail"} size={19} />}{sendState.status === "sending" ? "Sending your brief…" : sendState.status === "sent" ? "Enquiry sent" : sendState.status === "error" ? "Try sending again" : "Send to Xach Media"}</button><p className={`email-send-status is-${sendState.status}`} id="email-send-status" role={sendState.status === "error" ? "alert" : "status"}>{sendState.message || "Ready? Send this brief to our team directly from the website."}</p><p className="brief-alternatives-label">Or share it another way</p><div className="brief-share"><a className="button button-outline" href={`https://wa.me/923453186700?text=${encodeURIComponent(brief)}`} target="_blank" rel="noopener noreferrer">Open in WhatsApp</a><a className="button button-outline" href={`mailto:xachmedia@gmail.com?subject=${encodeURIComponent("New project enquiry — Xach Media")}&body=${encodeURIComponent(brief)}`}>Open email draft</a><button className="copy-button" type="button" onClick={copyBrief}><Icon name="copy" size={17} />Copy brief</button></div><p role="status">{copyState || "Your chosen app opens with this draft. You send it when you’re ready."}</p></section>}
          </div>
        </div></div></section>
    </main>
    <nav className="mobile-contact-bar" ref={quickContactRef} aria-label="Quick contact"><a className="button" href="#contact">Start a project</a><a className="mobile-whatsapp" href="https://wa.me/923453186700" target="_blank" rel="noopener noreferrer"><Icon name="chat" size={19} />WhatsApp</a></nav>
    <footer className="site-footer" data-motion-region><div className="footer-atmosphere" aria-hidden="true"><div className="footer-orbit orbit-primary" /><div className="footer-orbit orbit-secondary" /><div className="footer-light" /></div><div className="container"><div className="footer-invitation" data-reveal><div><span className="eyebrow">GOOD IDEAS DESERVE GOOD COMPANY.</span><a href="mailto:xachmedia@gmail.com" className="footer-email">Say hello.<Icon name="mail" size={38} /></a></div><a href="#contact" className="footer-seal" aria-label="Start your project with Xach Media"><Star /><span>YOUR NEXT<br />CHAPTER</span></a></div><div className="footer-top"><a className="wordmark" href="#home" aria-label="Xach Media home"><span className="logo-crop"><img src="/xach-purple-logo.png" alt="" width="52" height="52" loading="lazy" /></span><span>Xach<span className="wordmark-media">media</span></span></a><p className="footer-brand-slogan">Built for Growth.<br />Structured for Scale.</p><div><a href="#policies">Policies</a><a href="#services">Services</a><a href="#studio">About</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></div></div><div className="footer-bottom"><span>© {year} Xach Media. All rights reserved.</span><span>Led by Abdul Hadi Khan.</span><a href="#studio">About</a><a href="#home">Back to the beginning</a></div><div className="footer-contact-links"><a href="tel:+923453186700"><Icon name="phone" size={20} />Call: +92 345 3186700</a><a href="https://wa.me/923453186700" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +92 345 3186700"><Icon name="whatsapp" size={20} />WhatsApp: +92 345 3186700</a><a href="mailto:xachmedia@gmail.com"><Icon name="mail" size={20} />xachmedia@gmail.com</a><a href="https://www.linkedin.com/company/xachmedia" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={20} />Xach Media on LinkedIn</a><a href="https://www.linkedin.com/in/abdul-hadi-khan-/" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={20} />Abdul Hadi Khan on LinkedIn</a></div><div className="footer-portfolio-actions"><a className="button" href="/Xach-Media-Portfolio.pdf" target="_blank" rel="noopener noreferrer">View Portfolio (PDF)</a><a className="button button-outline" href="/Xach-Media-Portfolio.pdf" download>Download Portfolio PDF</a></div><div className="footer-giant" aria-hidden="true"><span className="footer-line-one">LET’S MAKE<Star /></span><span className="footer-line-two">AN IMPRESSION.</span></div></div><div className="footer-ticker" aria-hidden="true"><div>{[0,1].map(i => <span key={i}>BUILT FOR GROWTH. <b>STRUCTURED FOR SCALE.</b> <Star /> XACH MEDIA <Star /></span>)}</div></div></footer>
  </div>;
}
