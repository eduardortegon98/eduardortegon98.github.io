import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Pause, Play, Sparkles, MousePointer2, Code2, Send, Layers3 } from "lucide-react";
import { useLanguage } from "../i18n/Language";
import { products, services } from "../Marketing/content.mjs";
import robot from "../assets/ortegon-robot-hero.webp";
import heroArt from "../assets/glass-hero.webp";
import aiArt from "../assets/glass-ai.webp";
import websiteArt from "../assets/glass-development.webp";
import crmArt from "../assets/glass-crm.webp";
import workflowArt from "../assets/glass-automation.webp";
import ortwebArt from "../assets/glass-ortweb.webp";
import "./BentoShowcase.css";

function pointerGlow(event) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  element.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
  element.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
}

function Scene({ src, className = "", eager = false, priority = false }) {
  return <div className={`glass-scene ${className}`} aria-hidden="true">
    <img src={src} alt="" width="768" height="512" loading={eager ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async"/>
  </div>;
}

function Tile({ area, title, summary, to, id, dark = false, children, foot, className = "" }) {
  return <article id={id} className={`glass-tile glass-${area} ${dark ? "glass-dark" : ""} ${className}`} data-motion-card onPointerMove={pointerGlow}>
    {children}
    <Link to={to} className="glass-tile-link" aria-label={title}>
      <div className="glass-tile-copy">
        <h2>{title}</h2>
        {summary && <p>{summary}</p>}
      </div>
      <span className="glass-tile-arrow" aria-hidden="true"><ArrowUpRight size={19}/></span>
      {foot && <span className="glass-price">{foot}</span>}
    </Link>
  </article>;
}

function AiVisual() {
  return <div className="glass-ai-console" aria-hidden="true">
    <div className="glass-console-row"><span className="glass-console-spark"><Sparkles size={17}/></span><span className="glass-console-lines"><i/><i/></span><span className="glass-console-dots">···</span></div>
    <div className="glass-wave-row"><span className="glass-console-spark"><Code2 size={16}/></span><div className="glass-wave">{[6,10,17,8,13,21,8,15,19,8,11,5].map((h,i)=><i key={i} style={{height:h,animationDelay:`${i*-0.115}s`}}/>)}</div></div>
  </div>;
}

function DeskVisual() {
  return <div className="glass-desk-art" aria-hidden="true">
    <div className="glass-desk-floor"/>
    <div className="glass-desk-robot"><img src={robot} width="1000" height="1000" alt="" loading="lazy" decoding="async"/></div>
    <div className="glass-bubble glass-bubble-one"><i/><i/><i/></div>
    <div className="glass-bubble glass-bubble-two"><span/><span/><Send size={13}/></div>
  </div>;
}

export default function BentoShowcase() {
  const { language } = useLanguage();
  const en = language === "en";
  const t = (es, english) => en ? english : es;
  const root = useRef(null);
  const [paused, setPaused] = useState(false);
  const [motionReady, setMotionReady] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.toggleAttribute("data-in-view", entry.isIntersecting));
      }, { threshold: 0.15 });
      element.querySelectorAll("[data-motion-card]").forEach(card=>observer.observe(card));
    }
    const start = () => setMotionReady(true);
    const desktop = window.matchMedia("(min-width: 701px) and (pointer: fine)").matches;
    const timeout = desktop ? window.setTimeout(start, 1500) : undefined;
    window.addEventListener("scroll", start, { passive:true, once:true });
    window.addEventListener("pointerdown", start, { passive:true, once:true });
    window.addEventListener("keydown", start, { once:true });
    return () => {
      observer?.disconnect();
      if (timeout !== undefined) window.clearTimeout(timeout);
      window.removeEventListener("scroll", start);
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, []);
  const [web, automation, agency] = services;
  const crm = products.find(p=>p.key==="ortcrm");
  const desk = products.find(p=>p.key==="ortdesk");
  const site = products.find(p=>p.key==="ortweb");

  return <section ref={root} className={`glass-showcase ${paused ? "glass-paused" : ""} ${motionReady ? "glass-ready" : ""}`} aria-labelledby="glass-home-title">
    <div className="glass-shell">
      <div className="glass-mosaic">
        <article className="glass-tile glass-intro" data-motion-card onPointerMove={pointerGlow}>
          <div className="glass-hero-image" aria-hidden="true"><img src={heroArt} alt="" width="1024" height="1536" loading="eager" fetchPriority="high" decoding="async"/></div>
          <div className="glass-intro-content">
            <p className="glass-eyebrow">SOLUCIONES TECNOLÓGICAS ORTEGÓN</p>
            <h1 id="glass-home-title">{t("Tu próxima gran idea.", "Your next big idea.")}<br/><em>{t("Hagámosla realidad.", "Let's make it real.")}</em></h1>
            <p className="glass-intro-description">{t("Software, automatización e inteligencia artificial para que tu negocio avance.", "Software, automation and artificial intelligence to move your business forward.")}</p>
            <div className="glass-intro-actions">
              <Link to="/cotizar" className="glass-primary">{t("Hablemos de tu proyecto", "Let's talk about your project")}<ArrowRight size={20}/></Link>
              <a className="glass-secondary" href="#servicios">{t("Explorar soluciones", "Explore solutions")}<ArrowUpRight size={16}/></a>
            </div>
          </div>
          <button className="glass-motion" onClick={()=>setPaused(value=>!value)} type="button" aria-label={paused?t("Reanudar animaciones","Resume animations"):t("Pausar animaciones","Pause animations")} aria-pressed={paused}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>
        </article>

        <Tile area="ai" id="servicios" title={t("Inteligencia artificial","Artificial intelligence")} summary={t("Asistentes inteligentes para tu empresa.","Intelligent assistants for your business.")} to={automation.path} dark>
          <Scene src={aiArt} eager className="glass-ai-scene"/>
          <AiVisual/>
        </Tile>

        <Tile area="development" title={t("Desarrollo web","Web development")} summary={t("Sitios, tiendas y experiencias digitales.","Websites, stores and digital experiences.")} to={web.path} foot={en?web.priceEn:web.price}>
          <Scene src={websiteArt}/>
          <MousePointer2 className="glass-mouse" size={22} aria-hidden="true"/>
        </Tile>

        <Tile area="crm" id="products" title="ORTCRM" summary={t("Gestión comercial y contactos.","Sales management and contacts.")} to={crm.path}>
          <Scene src={crmArt}/>
        </Tile>

        <Tile area="automation" title={t("Automatización","Automation")} summary={t("Conectamos tus procesos y herramientas.","Connect your processes and tools.")} to={automation.path} dark>
          <Scene src={workflowArt} className="glass-flow-scene"/>
          <span className="glass-flow-light" aria-hidden="true"/>
        </Tile>

        <Tile area="desk" title="ORTDESK AI" summary={t("Asistentes para web y WhatsApp.","Web and WhatsApp assistants.")} to={desk.path}><DeskVisual/></Tile>

        <Tile area="web" title="ORTWEB" summary={t("Tu presencia digital.","Your digital presence.")} to={site.path}><Scene src={ortwebArt} className="glass-ortweb-scene"/></Tile>

        <article className="glass-tile glass-quote" data-motion-card onPointerMove={pointerGlow}>
          <div className="glass-quote-sculpture" aria-hidden="true"><i/><i/><i/></div>
          <Link className="glass-quote-link" to="/cotizar">
            <h2>{t("Cotiza tu proyecto","Request a quote")}</h2>
            <span className="glass-quote-arrow"><ArrowRight size={25}/></span>
          </Link>
        </article>
      </div>
      <div className="glass-after">
        <Link to={agency.path} className="glass-agency"><Layers3 size={19}/><span>{t("Desarrollo de marca blanca para agencias","White-label development for agencies")}</span><ArrowUpRight size={17}/></Link>
        <Link to="/contacto" className="glass-after-contact">{t("Contacta con nosotros","Contact us")}<ArrowUpRight size={17}/></Link>
      </div>
    </div>
  </section>;
}
