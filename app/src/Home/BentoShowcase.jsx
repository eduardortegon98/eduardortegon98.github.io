import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Bot, Code2, Globe2, Layers3, MessageCircle, MonitorSmartphone, Pause, Play, Workflow, Zap } from "lucide-react";
import { useLanguage } from "../i18n/Language";
import { products, services, quoteHref } from "../Marketing/content.mjs";
import { PRODUCTS } from "../Products/constants";
import robot from "../assets/ortegon-robot-hero.webp";
import "./BentoShowcase.css";

function spotlight(event) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  card.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

function Card({ className = "", children, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const card = ref.current;
    if (!card || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      card.toggleAttribute("data-in-view", entry.isIntersecting);
    }, { threshold: 0.18 });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);
  return <article ref={ref} className={`neo-card ${className}`} onPointerMove={spotlight} {...props}>{children}</article>;
}

// Decorative examples of the capabilities, not live dashboards or fabricated client metrics.
function BrowserVisual() {
  return <div className="neo-web-art" aria-hidden="true">
    <div className="neo-browser">
      <div className="neo-browser-chrome"><i/><i/><i/><span/></div>
      <div className="neo-browser-inner"><div className="neo-browser-copy"><span/><strong/><strong/><i/><b/></div><div className="neo-browser-shape"><div/><div/><div/></div></div>
      <div className="neo-browser-foot"><span/><span/><span/></div>
    </div>
    <div className="neo-phone"><div className="neo-phone-camera"/><div className="neo-phone-visual"/><i/><i/><b/></div>
    <div className="neo-web-chip"><MonitorSmartphone size={18}/><span>Responsive</span></div>
  </div>;
}

function WorkflowVisual() {
  return <div className="neo-flow-art" aria-hidden="true">
    <div className="neo-flow-rail neo-flow-rail-a"/><div className="neo-flow-rail neo-flow-rail-b"/>
    <div className="neo-flow-node neo-flow-a"><MessageCircle size={23}/></div>
    <div className="neo-flow-node neo-flow-b"><Bot size={33}/></div>
    <div className="neo-flow-node neo-flow-c"><Zap size={23}/></div>
    <i className="neo-flow-packet neo-packet-a"/><i className="neo-flow-packet neo-packet-b"/>
  </div>;
}

function AgencyVisual() {
  return <div className="neo-agency-art" aria-hidden="true">
    <div className="neo-agency-layer neo-agency-back"><Layers3 size={46}/></div>
    <div className="neo-agency-layer neo-agency-mid"><Globe2 size={44}/></div>
    <div className="neo-agency-layer neo-agency-front"><Code2 size={50}/></div>
  </div>;
}

export default function BentoShowcase() {
  const { language } = useLanguage();
  const en = language === "en";
  const t = (es, english) => en ? english : es;
  const [paused, setPaused] = useState(false);
  const [motionReady, setMotionReady] = useState(false);
  useEffect(() => {
    // Start ambient animations after first interaction on small screens.
    // On desktop, allow first paint to complete before activating the scene.
    const start = () => setMotionReady(true);
    const desktop = window.matchMedia("(min-width: 701px) and (pointer: fine)").matches;
    const timeout = desktop ? window.setTimeout(start, 1200) : undefined;
    window.addEventListener("scroll", start, { passive: true, once: true });
    window.addEventListener("pointerdown", start, { passive: true, once: true });
    window.addEventListener("keydown", start, { once: true });
    return () => {
      if (timeout !== undefined) window.clearTimeout(timeout);
      window.removeEventListener("scroll", start);
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, []);
  const serviceIcons = [Globe2, Workflow, Layers3];
  const visuals = [BrowserVisual, WorkflowVisual, AgencyVisual];

  return <div className={`neo-showcase ${paused ? "neo-paused" : ""} ${motionReady ? "neo-motion-ready" : ""}`}>
    <div className="neo-shell">
      <section className="neo-hero" aria-labelledby="hero-title">
        <div className="neo-hero-grid">
          <Card className="neo-intro">
            <div className="neo-intro-content">
              <div className="neo-kicker"><span/>SOLUCIONES TECNOLÓGICAS ORTEGÓN</div>
              <h1 id="hero-title">{t("Tu próxima gran idea.", "Your next big idea.")}<br/><em>{t("Hagámosla realidad.", "Let's make it real.")}</em></h1>
              <p>{t("Software, automatización e inteligencia artificial para que tu negocio avance. Un aliado tecnológico que convierte tus retos en soluciones.", "Software, automation and artificial intelligence to move your business forward. A technology partner turning your challenges into solutions.")}</p>
              <div className="neo-actions"><Link className="neo-primary" to="/cotizar">{t("Hablemos de tu proyecto", "Let's talk about your project")}<ArrowUpRight size={19}/></Link><a className="neo-secondary" href="#servicios">{t("Explorar soluciones", "Explore solutions")}<ArrowDown size={17}/></a></div>
            </div>
            <div className="neo-intro-grid" aria-hidden="true"/>
          </Card>
          <Card className="neo-mascot-card">
            <div className="neo-mascot-grid" aria-hidden="true"/>
            <div className="neo-orbit neo-orbit-a" aria-hidden="true"/><div className="neo-orbit neo-orbit-b" aria-hidden="true"/>
            <div className="neo-mascot-pool" aria-hidden="true"/>
            <img src={robot} alt={t("Robot de Ortegón con una tablet", "Ortegón robot holding a tablet")} width="1000" height="1000" loading="eager" fetchPriority="high" decoding="async" className="neo-mascot"/>
            <div className="neo-orbit-icon neo-orbit-code" aria-hidden="true"><Code2 size={24}/></div><div className="neo-orbit-icon neo-orbit-bot" aria-hidden="true"><Bot size={25}/></div>
            <div className="neo-mascot-caption"><span>{t("Ingeniería + inteligencia artificial", "Engineering + artificial intelligence")}</span><strong>{t("Tecnología a tu medida", "Technology built for you")}</strong></div>
            <button className="neo-motion" type="button" onClick={()=>setPaused(value=>!value)} aria-label={paused?t("Reanudar animaciones","Resume animations"):t("Pausar animaciones","Pause animations")} aria-pressed={paused}>{paused ? <Play size={17}/> : <Pause size={17}/>}</button>
          </Card>
        </div>
      </section>
      <section id="servicios" className="neo-section" aria-labelledby="neo-services-title">
        <div className="neo-section-heading"><h2 id="neo-services-title">{t("Soluciones para crecer.", "Solutions for growth.")}</h2><p>{t("Elige un punto de partida. Definimos contigo el alcance antes de comenzar.", "Choose a starting point. We'll define the scope together before work begins.")}</p></div>
        <div className="neo-service-grid">
          {services.map((item, index) => {
            const Icon = serviceIcons[index], Visual = visuals[index];
            return <Card key={item.path} className={`neo-service neo-service-${index}`}>
              <Visual/>
              <div className="neo-service-copy">
                <span className="neo-icon"><Icon size={20}/></span>
                <h3>{en?item.en:item.es}</h3>
                <p>{en?item.descriptionEn:item.description}</p>
                <div className="neo-service-bottom"><strong>{en?item.priceEn:item.price}</strong><Link className="neo-link" to={item.path}>{t("Conocer servicio", "Explore service")}<ArrowUpRight size={18}/></Link></div>
              </div>
            </Card>;
          })}
        </div>
      </section>
      <section id="products" className="neo-section neo-products" aria-labelledby="neo-products-title">
        <div className="neo-section-heading"><h2 id="neo-products-title">{t("Un ecosistema que trabaja contigo.", "An ecosystem that works with you.")}</h2><p>{t("Conoce nuestras soluciones de gestión, presencia digital y atención inteligente.", "Explore our sales management, digital presence and intelligent support solutions.")}</p></div>
        <div className="neo-product-grid">
          {products.map((product,index) => {
            const visual=PRODUCTS.find(item=>item.key===product.key);
            return <Card key={product.key} className={`neo-product neo-product-${index}`}>
              <div className="neo-product-media"><img src={visual.image} alt="" width={visual.width} height={visual.height} loading="lazy" decoding="async"/></div>
              <div className="neo-product-copy"><h3>{en?product.en:product.es}</h3><p>{en?product.descriptionEn:product.description}</p><div className="neo-product-actions"><Link className="neo-link" to={product.path}>{t("Descubrir producto","Discover product")}<ArrowUpRight size={18}/></Link><Link className="neo-product-quote" to={quoteHref(product.service)}>{t("Cotizar","Request a quote")}</Link></div></div>
            </Card>;
          })}
        </div>
      </section>
    </div>
  </div>;
}
