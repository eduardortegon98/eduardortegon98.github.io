import { Localized } from "../i18n/Language";
import { Suspense, lazy, useEffect, useState } from "react";
import Header from "../Header/Header";
import BentoShowcase from "./BentoShowcase";
import Stack from "../Stack/Stack";
import Projects from "../Projects/Projects";
import Footer from "../Footer/Footer";
import { Founder } from "../Marketing/MarketingPage";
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
  return <Localized as="div" className="premium-site bento-home">
    <Header/>
    <main>
      <BentoShowcase/>
      <Stack/>
      <Projects/>
      <Founder/>
      <DeferredFeedback/>
    </main>
    <Footer/>
    <DeferredChat/>
  </Localized>;
}
