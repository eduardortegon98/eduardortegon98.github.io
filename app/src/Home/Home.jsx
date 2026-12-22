import { Localized } from "../i18n/Language";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/Language";
import { products } from "../Marketing/content.mjs";
import { Suspense, lazy, useEffect, useState } from "react";
import Header from "../Header/Header";
import Hero from "../Hero/Hero";
import Products from "../Products/Products";
import Stack from "../Stack/Stack";
import Projects from "../Projects/Projects";
import Footer from "../Footer/Footer";
import { ServiceOffers, Founder } from "../Marketing/MarketingPage";
import useInViewOnce from "../hooks/useInViewOnce";
import "./Premium.css";
const Walkie=lazy(()=>import("../Walkie/Walkie.jsx"));
const Feedback=lazy(()=>import("../FeedBack/FeedBack.jsx"));

function DeferredFeedback(){
  const {ref,inView}=useInViewOnce({rootMargin:"250px 0px"});
  return <div ref={ref} className="feedback-slot" aria-live="polite">
    {inView&&<Suspense fallback={null}><Feedback/></Suspense>}
  </div>;
}
function DeferredChat(){
  const [ready,setReady]=useState(false);
  useEffect(()=>{const id=setTimeout(()=>setReady(true),1800);return()=>clearTimeout(id)},[]);
  return ready?<Suspense fallback={null}><Walkie/></Suspense>:null;
}
export default function Home(){
  const {language}=useLanguage();
  return <Localized as="div" className="premium-site">
    <Header/>
    <main>
      <Hero/>
      <ServiceOffers/>
      <section id="products"><Products/><nav aria-label={language==="en"?"Product information":"Información de productos"} className="sto-product-links">{products.map(p=><Link className="editorial-link" to={p.path} key={p.key}>{language==="en"?p.en:p.es}</Link>)}</nav></section>
      <Stack/>
      <Projects/>
      <Founder/>
      <DeferredFeedback/>
    </main>
    <Footer/>
    <DeferredChat/>
  </Localized>;
}
