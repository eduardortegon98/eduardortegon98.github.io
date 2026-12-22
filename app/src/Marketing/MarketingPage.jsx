import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Check, Globe, Bot, Code2 } from "lucide-react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { useLanguage } from "../i18n/Language";
import { services, marketingPages, normalizePath, quoteHref, WHATSAPP, EMAIL } from "./content.mjs";
import "../Home/Premium.css";
import "./marketing.css";

export function ServiceOffers() {
  const {language} = useLanguage();
  const en = language === "en";
  const icons = [Globe, Bot, Code2];
  return <section id="servicios" className="editorial-section sto-services">
    <div className="editorial-container">
      <div className="editorial-heading"><div><h2>{en ? "Technology that helps your business grow." : "Tecnología para hacer crecer tu negocio."}</h2></div><p>{en ? "Choose a starting point. We define the scope with you before work begins." : "Elige un punto de partida. Definimos contigo el alcance antes de comenzar."}</p></div>
      <div className="capability-grid">{services.map((item,index)=>{const Icon=icons[index];return <article className="capability-card" key={item.path}>
        <Icon size={28} className="sto-service-icon" aria-hidden="true"/>
        <h3>{en?item.en:item.es}</h3><p>{en?item.descriptionEn:item.description}</p>
        <strong className="sto-service-price">{en?item.priceEn:item.price}</strong>
        <Link className="editorial-link" to={item.path}>{en?"Explore service":"Conocer servicio"}<ArrowUpRight size={17}/></Link>
      </article>})}</div>
    </div>
  </section>
}
export function Founder() {
  const {language}=useLanguage();const en=language==="en";
  return <section className="editorial-section sto-founder" id="equipo"><div className="editorial-container sto-founder-grid">
    <div><h2>{en?"Who is behind Ortegón?":"¿Quién está detrás de Ortegón?"}</h2><p className="sto-founder-name">Eduard Felipe Ortegón Correa</p><p>{en?"Electronic engineer and software developer. I combine frontend engineering, artificial intelligence and technical documentation to build solutions aligned with business needs.":"Ingeniero electrónico y desarrollador de software. Combino ingeniería frontend, inteligencia artificial y documentación técnica para construir soluciones alineadas con las necesidades de cada negocio."}</p></div>
    <div><h3>{en?"Let's talk about your project":"Hablemos de tu proyecto"}</h3><a className="editorial-link" href="https://www.linkedin.com/in/eduardortegon/" target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight size={17}/></a><a className="editorial-link" href={"mailto:"+EMAIL}>{EMAIL}<ArrowUpRight size={17}/></a><a className="editorial-link" href={WHATSAPP}>{en?"Contact via WhatsApp":"Contactar por WhatsApp"}<ArrowUpRight size={17}/></a></div>
  </div></section>
}
export default function MarketingPage(){
  const {pathname}=useLocation();const {language}=useLanguage();const en=language==="en";
  const page=marketingPages.find(p=>p.path===normalizePath(pathname));
  if(!page) return <NotFound/>;
  return <div className="premium-site"><Header/><main className="editorial-section sto-marketing-page"><div className="editorial-container">
    <Link to="/" className="editorial-link">{en?"Home":"Inicio"}</Link>
    <div className="sto-detail-grid"><div><h1>{en?page.en:page.es}</h1><p>{en?page.descriptionEn:page.description}</p>{page.price&&<strong className="sto-service-price">{en?page.priceEn:page.price}</strong>}<div className="sto-detail-actions"><Link className="hero-primary" to={quoteHref(page.service)}>{en?"Request a quote":"Solicitar cotización"}<ArrowUpRight size={17}/></Link><a className="editorial-link" href={WHATSAPP}>{en?"Talk on WhatsApp":"Hablar por WhatsApp"}<ArrowUpRight size={17}/></a></div></div>
    <aside className="capability-card"><h2>{en?"What we can build":"Qué podemos construir"}</h2><ul>{(en?page.bulletsEn:page.bullets).map(b=><li key={b}><Check size={18} aria-hidden="true"/>{b}</li>)}</ul><p>{en?"Features and timing depend on the agreed project scope.":"Las funcionalidades y los tiempos dependen del alcance acordado."}</p></aside></div>
    <ServiceOffers/>
  </div></main><Footer/></div>
}
export function NotFound(){const {language}=useLanguage();const en=language==="en";return <div className="premium-site"><Header/><main className="editorial-section"><div className="editorial-container"><h1>{en?"Page not found":"Página no encontrada"}</h1><Link className="editorial-link" to="/">{en?"Back to home":"Volver al inicio"}</Link></div></main><Footer/></div>}
