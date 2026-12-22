import { useEffect, useRef, useState } from "react";
import { Box, RotateCw } from "lucide-react";
import { useLanguage } from "../i18n/Language";
import aiArt from "../assets/glass-ai.webp";

export default function NeuralCore({ paused }) {
  const { language }=useLanguage();
  const en=language==="en";
  const t=(es,eng)=>en?eng:es;
  const host=useRef(null);
  const controller=useRef(null);
  const interacted=useRef(false);
  const [requested,setRequested]=useState(false);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  const pauseRef=useRef(paused);
  useEffect(()=>{
    pauseRef.current=paused;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>controller.current?.setPaused(paused || motion.matches);
    sync();
    motion.addEventListener?.("change",sync);
    return ()=>motion.removeEventListener?.("change",sync);
  },[paused]);
  useEffect(()=>{
    // Auto-init on an idle desktop only. Mobile, data-saving and reduced-motion
    // users retain the lightweight artwork until explicitly asking for 3D.
    const eligible=window.matchMedia("(min-width: 901px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if(!eligible || navigator.connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory<4))return;
    let idle;
    const start=()=>{
      const rect=host.current?.getBoundingClientRect();
      if(!interacted.current && rect && rect.bottom>0 && rect.top<window.innerHeight) setRequested(true);
    };
    const timer=window.setTimeout(()=>{
      if("requestIdleCallback" in window) idle=window.requestIdleCallback(start,{timeout:2500});
      else start();
    },3000);
    return ()=>{window.clearTimeout(timer);if(idle!==undefined)window.cancelIdleCallback(idle)};
  },[]);
  useEffect(()=>{
    if(!requested || !host.current || failed)return;
    let cancelled=false;
    const element=host.current;
    const fail=()=>{if(!cancelled){setReady(false);setFailed(true);controller.current?.dispose();controller.current=null}};
    import("./NeuralCore3D").then(({mountNeuralCore})=>{
      if(cancelled)return;
      const model=mountNeuralCore(element,{parent:element.closest(".glass-ai"),onLost:fail});
      if(cancelled){model.dispose();return}
      controller.current=model;
      model.setPaused(pauseRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      setReady(true);
    }).catch(fail);
    return ()=>{cancelled=true;controller.current?.dispose();controller.current=null;setReady(false)};
  },[requested,failed]);
  const toggle=()=>{
    interacted.current=true;
    if(failed){setFailed(false);setRequested(true);return}
    setRequested(v=>!v);
  };
  return <>
    <div className="glass-scene glass-ai-scene" aria-hidden="true">
      <img src={aiArt} alt="" width="768" height="512" loading="eager" decoding="async"/>
    </div>
    <div ref={host} className={`glass-core-stage ${ready?"glass-core-live":""}`} aria-hidden="true" data-core-mode={ready?"live":"static"}/>
    <button type="button" className="glass-core-toggle" onClick={toggle}
      aria-pressed={requested && !failed}
      aria-label={requested && !failed?t("Desactivar modelo 3D","Deactivate 3D model"):t("Activar modelo 3D","Activate 3D model")}
      title={failed?t("3D no disponible. Reintentar","3D unavailable. Retry"):requested&&!ready?t("Cargando 3D","Loading 3D"):ready?t("Modelo 3D interactivo","Interactive 3D model"):t("Ver modelo 3D","View 3D model")}>
      {ready?<RotateCw size={13}/>:<Box size={14}/>}<span>3D</span>
    </button>
  </>;
}
