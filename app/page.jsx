"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.xachmedia.com/#faq",
  "mainEntity": faqs.map(([question, answer]) => ({
    "@type": "Question",
    "name": question,
    "acceptedAnswer": { "@type": "Answer", "text": answer },
  })),
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navRef = useRef(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  const [compactNavigation, setCompactNavigation] = useState(false);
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
    const syncScreen = () => { setCompactNavigation(navigationQuery.matches); };
    syncScreen();
    navigationQuery.addEventListener("change", syncScreen);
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
        const navigationSections = ["clients", "services", "dedicated-team", "pricing", "process", "policies", "faq", "contact"];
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
    return () => { observer.disconnect(); motionObserver.disconnect(); preference.removeEventListener("change", syncPreference); navigationQuery.removeEventListener("change", syncScreen); document.removeEventListener("visibilitychange", syncVisibility); window.removeEventListener("scroll", updateProgress); window.cancelAnimationFrame(pending); window.cancelAnimationFrame(pointerFrameRef.current); };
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

  const activeNavSection = activeSection;

  return <div ref={siteRef} className={`agency-site${motionPaused ? " motion-paused" : ""}${menuOpen ? " menu-open" : ""}`}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="container header-inner">
      <a className="wordmark" href="#home" aria-label="Xach Media home"><span className="logo-crop"><Image src="/xach-purple-logo.png" alt="" width="52" height="52" /></span><span>Xach<span className="wordmark-media">media</span></span></a>
      <button className="menu-toggle" ref={menuButtonRef} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      <nav ref={navRef} className={`main-nav${menuOpen ? " is-open" : ""}`} id="main-navigation" aria-label="Main navigation" inert={compactNavigation && !menuOpen ? true : undefined}>
        {[['clients', 'Clients', '#clients'], ['services', 'Services', '#services'], ['dedicated-team', 'Dedicated Team', '#dedicated-team'], ['pricing', 'Pricing', '#pricing'], ['process', 'Process', '#process'], ['policies', 'Policies', '#policies'], ['faq', 'FAQ', '#faq'], ['contact', 'Contact', '#contact']].map(([id, name, href]) => <a href={href} key={id} aria-current={activeNavSection === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>{name}</a>)}
        <span className="nav-active-indicator" aria-hidden="true" />
        <a className="button button-small" href="#contact" aria-current={activeNavSection === "contact" ? "location" : undefined} onClick={() => setMenuOpen(false)}>Start a Project</a>
      </nav>
    </div><div className="scroll-progress" ref={progressRef} aria-hidden="true" /></header>
    <div className={`navigation-shade${menuOpen ? " is-open" : ""}`} aria-hidden="true" onClick={() => setMenuOpen(false)} />

    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <section className="hero" id="home" data-motion-region><div className="container">
        <div className="hero-topline"><span className="eyebrow">SOCIAL MEDIA &amp; DIGITAL MARKETING AGENCY IN PAKISTAN</span><span className="hero-top-note">Research first. Clear scope. Structured delivery.</span></div>
        <div className="hero-grid">
          <div className="hero-copy"><h1 className="brand-slogan">Xach Media — Built for Growth.<br /><span>Structured for Scale.</span></h1><p>Xach Media plans content, creates posts and Reels, and manages publishing for businesses in Karachi, Lahore and across Pakistan. Our remote team can take on one part of the work or manage the whole month.</p><div className="hero-actions"><a className="button" href="#contact">Start a Project</a><a className="button button-outline hero-portfolio-link" href="/Xach-Media-Portfolio.pdf" target="_blank" rel="noopener noreferrer">Explore Our Portfolio <span aria-hidden="true">↗</span></a></div><a className="text-link hero-work-link" href="#services">Explore Services <span aria-hidden="true">↗</span></a><div className="hero-signature"><span className="signature-line" /><span>XACH MEDIA · X-A-C-H<br /><strong>RESEARCH-LED EXECUTION</strong></span></div></div>
          <div className="hero-scene" onPointerMove={moveScene} onPointerLeave={resetScene} aria-label="Xach Media brand in motion">
            <div className="scene-grid" aria-hidden="true" /><div className="scene-glow" aria-hidden="true" />
            <div className="scene-object" ref={sceneRef}><div className="orbital-ring ring-one" /><div className="orbital-ring ring-two" /><div className="brand-disc"><div className="disc-edge" /><Image src="/xach-purple-logo.png" alt="Xach Media purple metallic emblem" width="400" height="400" priority /><div className="disc-sheen" /></div><div className="scene-satellite satellite-one"><Star /></div><div className="scene-satellite satellite-two" /></div>
            <div className="scene-note scene-note-top"><span className="tiny-icon"><Icon name="social" size={19} /></span><div>Ideas with direction.<small>CONTENT THAT FEELS LIKE YOU</small></div></div>
            <div className="scene-note scene-note-bottom"><span className="waveform" aria-hidden="true">{Array.from({length: 12}, (_, i) => <i key={i} />)}</span><div>Your story. In motion.<small>REELS & CREATIVE</small></div></div>
            <div className="scene-caption"><span>THE XACH PERSPECTIVE</span><button className="motion-control" aria-pressed={motionPaused} disabled={systemReducedMotion} onClick={() => setMotionPaused(!motionPaused)}><Icon name={motionPaused ? "play" : "pause"} size={14} />{systemReducedMotion ? "Reduced motion" : motionPaused ? "Resume motion" : "Pause motion"}</button></div>
          </div>
        </div>
        <div className="hero-bottom"><span>A clear voice. A consistent presence. A brand people recognize.</span><a href="#services">Discover what we do</a></div>
      </div></section>

      <section className="client-work-section section" id="clients" aria-labelledby="client-work-title"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow">OUR CURRENT CLIENTS</span><h2 id="client-work-title">Different businesses.<br /><span>Work shaped to fit.</span></h2></div><p>Two ongoing collaborations, each with a different split of planning and production. Xach Media’s role is agreed around how each client already works.</p></div><div className="client-work-grid" data-motion-region><article className="client-work-card" data-reveal><div className="client-card-top"><span className="client-index">01 / PLANNING</span><span className="client-mark" aria-hidden="true">CW</span></div><h3>Clean Wheels PK</h3><p>For each new car project, Clean Wheels PK comes to Xach Media for content ideas and a research-led plan delivered as a PDF. Their team handles the recording and editing.</p><div className="client-deliverable"><span className="eyebrow">XACH MEDIA’S ROLE</span><strong>Project-specific content ideas &amp; planning</strong></div><a className="client-profile-link" href="/work/clean-wheels-pk-content-planning">Read project notes <span aria-hidden="true">↗</span></a><a className="client-profile-link" href="https://www.instagram.com/clean_wheels.pk/" target="_blank" rel="noopener noreferrer">View Clean Wheels PK on Instagram <span aria-hidden="true">↗</span></a></article><article className="client-work-card client-work-card-featured" data-reveal><div className="client-card-top"><span className="client-index">02 / CREATIVE PRODUCTION</span><img className="project-logo" src="/grid-and-logic.png" width="144" height="41" alt="Grid &amp; Logic logo" loading="lazy" /></div><h3>Grid &amp; Logic</h3><p>Grid &amp; Logic develops its content plan in-house. Xach Media creates the agreed social posts and Reels for the brand.</p><div className="client-deliverable"><span className="eyebrow">XACH MEDIA’S ROLE</span><strong>Social post &amp; Reel creation</strong></div><a className="client-profile-link" href="/work/grid-and-logic-social-content">Read project notes <span aria-hidden="true">↗</span></a><a className="client-profile-link" href="https://www.instagram.com/gridandlogic/" target="_blank" rel="noopener noreferrer">View Grid &amp; Logic on Instagram <span aria-hidden="true">↗</span></a></article></div><aside className="client-proof-panel"><div><span className="eyebrow">A CLEAR VIEW OF THE WORK</span><h3>See what Xach Media plans, makes, and delivers.</h3><p>Browse the portfolio for the studio’s approach, service scope, and selected creative direction. Client work is shared only where confidentiality allows.</p></div><a className="button button-outline" href="/work">Explore client project notes <span aria-hidden="true">↗</span></a><a className="button button-outline" href="/Xach-Media-Portfolio.pdf" target="_blank" rel="noopener noreferrer">View the Xach Media Portfolio <span aria-hidden="true">↗</span></a></aside></div></section>

      <section className="services-section section" id="services"><div className="container">
        <div className="section-heading" data-reveal><div><span className="eyebrow">WHAT WE BRING TO THE TABLE</span><h2>From first research<br /><span>to consistent delivery.</span></h2></div><p>We tailor platforms and services to your business. A broader platform list or wider scope takes more work and increases pricing.</p></div>
        <div className="service-card-grid" data-reveal>{services.map((service,index)=><article className="service-card" key={service.name}><div className="service-card-meta"><span className="eyebrow">{String(index+1).padStart(2,"0")} / {service.short}</span><Icon name={service.icon} size={25} /></div><h3>{service.name}</h3><p>{service.description}</p><ul>{service.deliverables.slice(0,3).map(item=><li key={item}>{item}</li>)}</ul><a className="text-link" href="#contact" onClick={()=>chooseService(service.name)}>Discuss {service.short.toLowerCase()} <span aria-hidden="true">↗</span></a></article>)}</div><p className="scope-note">No fixed platform list. We agree on channels, scope, deliverables, and pricing before the contract is signed.</p><div className="service-detail-links"><span className="eyebrow">EXPLORE EACH SERVICE</span><div>{services.map(service => <a href={`/services/${service.slug}`} key={service.slug}>{service.name}<span aria-hidden="true">↗</span></a>)}</div></div>
      </div></section>







      <section className="dedicated-team-section section" id="dedicated-team"><div className="container"><article className="dedicated-team-card" data-reveal><div className="dedicated-team-heading"><span className="eyebrow">A TEAM SIZED TO YOUR SCOPE</span><span className="dedicated-team-range">1–5 SPECIALISTS</span></div><h2>Dedicated Team, Tailored to Your Scope</h2><p>Depending on your project goals and investment, we assign a dedicated team of 1–5 specialists to focus personally on your business. Greater scope and investment unlock deeper strategy, faster execution, and more hands-on creative output—including an option for exclusive, on-site focus at your location.</p><a className="button" href="#contact">Discuss a Dedicated Team</a></article></div></section>



      <section className="pricing-section section" id="pricing" aria-labelledby="pricing-title"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow">HOW PROJECT PRICING IS SET</span><h2 id="pricing-title">Pricing shaped<br /><span>around the work.</span></h2></div><p>Every quote reflects the agreed project scope and these three factors.</p></div><div className="pricing-factor-grid"><article className="pricing-factor-card"><span className="policy-number">01 / DURATION</span><h3>Contract duration</h3><p>The agreed contract length shapes the total scope, schedule, and investment.</p></article><article className="pricing-factor-card"><span className="policy-number">02 / EDITING</span><h3>Editing complexity</h3><p>Footage, edit style, creative requirements, and revision needs affect the production effort.</p></article><article className="pricing-factor-card"><span className="policy-number">03 / MARKET</span><h3>Competition in your market</h3><p>A more crowded category can call for deeper research and more distinct creative direction.</p></article></div><p className="pricing-scope-note">We confirm the scope and price before you sign. <a className="text-link" href="/insights/social-media-management-pakistan-scope-guide">Compare social media management proposals</a></p></div></section>

      <section className="process-section section" id="process"><div className="container process-layout"><div className="process-intro" data-reveal><span className="eyebrow">FROM FIRST HELLO TO WHAT’S NEXT</span><h2>Good work.<br /><span>Clear process.</span></h2><p>You should know what we’re making, why we’re making it, and what happens next. Xach Media, led by CEO Abdul Hadi Khan, follows a clear research and delivery process for each agreed project.</p><a className="text-link" href="#contact">Tell us what you have in mind</a></div><div className="process-steps">{[
          { title: "Discovery.", text: "We learn your business, goals, audience, and priorities, then agree on scope and responsibilities.", label: "01 / DISCOVERY" },
          { title: "7-Day Research & Project File.", text: "We study your business and current industry trends, then deliver a project file with the upcoming content plan. No editing or uploading takes place during research.", label: "02 / RESEARCH" },
          { title: "30-Day Execution & Bulk Delivery.", text: "We create and edit the agreed content, then deliver it in the agreed schedule and format for your review and publishing plan.", label: "03 / EXECUTION" },
          { title: "Review & Next Cycle.", text: "We review approvals and revisions, discuss what comes next, and set the next cycle around your goals and agreement.", label: "04 / REVIEW" },
        ].map(step => <article className="process-step" key={step.label} data-reveal><div className="process-marker"><span /></div><div><span className="eyebrow">{step.label}</span><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div><p className="process-confidentiality">Client work and shared business information are kept private under a mutual NDA that remains active after the contract ends.</p></div></section>





      <section className="policies-section section" id="policies"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow">CLEAR TERMS. SHARED EXPECTATIONS.</span><h2>How we work<br /><span>together.</span></h2></div><p>Your contract records the scope, schedule, payment terms, and any business-specific details that apply to your project.</p></div><div className="policy-grid">{policies.map(([title, text], index) => <article className="policy-card" key={title}><span className="policy-number">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="faq-section section" id="faq"><div className="container faq-layout"><div data-reveal><a className="eyebrow" href="#faq">XACH MEDIA FAQ</a><h2>Good questions.<br /><span>Straight answers.</span></h2><p>Still have something on your mind?<br /><a href="mailto:xachmedia@gmail.com" className="text-link">Ask us directly</a></p></div><div className="faq-list">{faqs.map(([question, answer]) => <FaqItem key={question} question={question} answer={answer} />)}</div></div></section>

      <section className="contact-section section" id="contact"><div className="container"><div className="contact-head" data-reveal><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Got a vision?<br /><span>Let’s give it presence.</span><Star /></h2></div><div className="contact-layout"><div className="contact-intro"><h3>Start with a conversation.</h3><p>Tell us a little about your business and what you have in mind. We’ll use that as the starting point for a plan.</p><p className="response-promise">Remote team · Replies within 24 hours.</p><a className="contact-direct" href="mailto:xachmedia@gmail.com"><Icon name="mail" /><span><small>DROP US A LINE</small>xachmedia@gmail.com</span></a><a className="contact-direct" href="tel:+923453186700"><Icon name="phone" /><span><small>CALL OR WHATSAPP</small>+92 3453186700</span></a><a className="contact-whatsapp" href="https://wa.me/923453186700" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={20} />WhatsApp: +92 3453186700</a><div className="brief-note"><span>THE FIRST STEP</span><p>A few details. One useful conversation.<br />A clearer idea of what’s next.</p></div></div>
          <div className="brief-card"><form onInput={event => event.target.setCustomValidity?.("")} onSubmit={prepareBrief} onChange={() => { if (brief) clearPreparedBrief(); }}><fieldset className="brief-fields" disabled={sendState.status === "sending"}><label className="contact-honeypot" aria-hidden="true">Leave this field empty<input name="company_url" type="text" autoComplete="off" tabIndex={-1} /></label><div className="form-title"><h3>Your project brief</h3><span>LET’S GET TO KNOW YOU</span></div><div className="form-fields"><label>Your name<input name="name" autoComplete="name" enterKeyHint="next" placeholder="What should we call you?" required maxLength={100} /></label><label>Business / brand<input name="business" autoComplete="organization" enterKeyHint="next" placeholder="Your business name" required maxLength={150} /></label><label className="full-field">Email address<input name="email" type="email" autoComplete="email" enterKeyHint="next" placeholder="you@yourbusiness.com" required maxLength={200} /></label></div><fieldset className="service-choices"><legend>What would you like help with?</legend><p className="service-choice-help">Choose any that apply. Unsure? You can leave this blank.</p><div>{services.map(service => <label className={selectedServices.includes(service.name) ? "is-checked" : ""} key={service.name}><input type="checkbox" name="services" value={service.name} checked={selectedServices.includes(service.name)} onChange={event => { setSelectedServices(current => event.target.checked ? [...current, service.name] : current.filter(value => value !== service.name)); clearPreparedBrief(); }} /><span><Icon name={selectedServices.includes(service.name) ? "check" : "plus"} size={14} />{service.short}</span></label>)}</div></fieldset><label className="form-label">Your page or website <span>(optional)</span><input name="page" type="text" inputMode="url" enterKeyHint="next" autoCapitalize="none" spellCheck={false} placeholder="instagram.com/yourbrand" maxLength={300} /></label><label className="form-label">What would you like to achieve?<textarea name="goal" rows={3} placeholder="A little about your business, your goals, or the idea you can’t stop thinking about…" required maxLength={3000} /></label><button type="submit" className="button brief-submit">Prepare my project brief</button><p className="form-help">Review your brief, then send it directly to Xach Media or share it on WhatsApp.</p></fieldset></form>
          {brief && <section className="brief-preview" ref={briefPreviewRef} tabIndex={-1} aria-label="Your prepared brief" aria-live="polite"><span className="eyebrow">READY WHEN YOU ARE</span><h3>Review your project brief.</h3><label className="sr-only" htmlFor="prepared-brief">Prepared project brief</label><textarea id="prepared-brief" value={brief} readOnly rows={9} /><button className="button direct-send-button" type="button" onClick={sendBrief} disabled={sendState.status === "sending" || sendState.status === "sent"} aria-describedby="email-send-status">{sendState.status === "sending" ? <span className="send-spinner" aria-hidden="true" /> : <Icon name={sendState.status === "sent" ? "check" : "mail"} size={19} />}{sendState.status === "sending" ? "Sending your brief…" : sendState.status === "sent" ? "Enquiry sent" : sendState.status === "error" ? "Try sending again" : "Send to Xach Media"}</button><p className={`email-send-status is-${sendState.status}`} id="email-send-status" role={sendState.status === "error" ? "alert" : "status"}>{sendState.message || "Ready? Send this brief to our team directly from the website."}</p><p className="brief-alternatives-label">Or share it another way</p><div className="brief-share"><a className="button button-outline" href={`https://wa.me/923453186700?text=${encodeURIComponent(brief)}`} target="_blank" rel="noopener noreferrer">Open in WhatsApp</a><a className="button button-outline" href={`mailto:xachmedia@gmail.com?subject=${encodeURIComponent("New project enquiry — Xach Media")}&body=${encodeURIComponent(brief)}`}>Open email draft</a><button className="copy-button" type="button" onClick={copyBrief}><Icon name="copy" size={17} />Copy brief</button></div><p role="status">{copyState || "Your chosen app opens with this draft. You send it when you’re ready."}</p></section>}
          </div>
        </div></div></section>
    </main>
    <nav className="mobile-contact-bar" ref={quickContactRef} aria-label="Quick contact"><a className="button" href="#contact">Start a Project</a><a className="mobile-whatsapp" href="https://wa.me/923453186700" target="_blank" rel="noopener noreferrer"><Icon name="chat" size={19} />WhatsApp</a></nav>
    <footer className="site-footer" data-motion-region><div className="footer-atmosphere" aria-hidden="true"><div className="footer-orbit orbit-primary" /><div className="footer-orbit orbit-secondary" /><div className="footer-light" /></div><div className="container"><div className="footer-invitation" data-reveal><div><span className="eyebrow">GOOD IDEAS DESERVE GOOD COMPANY.</span><a href="mailto:xachmedia@gmail.com" className="footer-email">Say hello.<Icon name="mail" size={38} /></a></div><a href="#contact" className="footer-seal" aria-label="Start your project with Xach Media"><Star /><span>YOUR NEXT<br />CHAPTER</span></a></div><div className="footer-top"><a className="wordmark" href="#home" aria-label="Xach Media home"><span className="logo-crop"><Image src="/xach-purple-logo.png" alt="" width="52" height="52" loading="lazy" /></span><span>Xach<span className="wordmark-media">media</span></span></a><p className="footer-brand-slogan">Built for Growth.<br />Structured for Scale.</p><div><a href="#services">Services</a><a href="#dedicated-team">Dedicated Team</a><a href="#process">Process</a><a href="#policies">Policies</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></div></div><div className="footer-bottom"><span>© {year} Xach Media. All rights reserved.</span><span>Xach Media, led by CEO Abdul Hadi Khan.</span><a href="/insights">Marketing guides</a><a href="/about/abdul-hadi-khan">Founder</a><a href="#home">Back to the beginning</a></div><div className="footer-contact-links"><a href="tel:+923453186700"><Icon name="phone" size={20} />Call: +92 3453186700</a><a href="https://wa.me/923453186700" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +92 3453186700"><Icon name="whatsapp" size={20} />WhatsApp: +92 3453186700</a><a href="mailto:xachmedia@gmail.com"><Icon name="mail" size={20} />xachmedia@gmail.com</a></div><div className="footer-portfolio-actions"><a className="button" href="/Xach-Media-Portfolio.pdf" target="_blank" rel="noopener noreferrer">View Portfolio (PDF)</a><a className="button button-outline" href="/Xach-Media-Portfolio.pdf" download>Download Portfolio PDF</a></div><div className="footer-giant" aria-hidden="true"><span className="footer-line-one">LET’S MAKE<Star /></span><span className="footer-line-two">AN IMPRESSION.</span></div></div><div className="footer-ticker" aria-hidden="true"><div>{[0,1].map(i => <span key={i}>BUILT FOR GROWTH. <b>STRUCTURED FOR SCALE.</b> <Star /> XACH MEDIA <Star /></span>)}</div></div></footer>
  </div>;
}
