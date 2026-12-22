import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getMetadata, normalizePath, canonicalUrl, SITE } from "./content.mjs";
export default function PageSeo(){
  const {pathname,hash}=useLocation();
  useEffect(()=>{if(!hash)return;const target=hash.slice(1);if(!target)return;const frame=requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView({block:"start"}));return()=>cancelAnimationFrame(frame)},[pathname,hash]);
  useEffect(()=>{
    const path=normalizePath(pathname), meta=getMetadata(path);
    document.title=meta.title;
    function setMeta(attribute,name,value){
      let node=document.head.querySelector(`meta[${attribute}="${name}"]`);
      if(!node){node=document.createElement("meta");node.setAttribute(attribute,name);document.head.append(node)}
      node.setAttribute("content",value);
    }
    setMeta("name","description",meta.description);
    setMeta("name","robots",meta.index?"index,follow":"noindex,follow");
    setMeta("property","og:title",meta.title);
    setMeta("property","og:description",meta.description);
    setMeta("property","og:url",canonicalUrl(path));
    setMeta("property","og:type","website");
    setMeta("property","og:image",SITE+"/sto-social.webp");
    let canonical=document.head.querySelector('link[rel="canonical"]');
    if(meta.index){
      if(!canonical){canonical=document.createElement("link");canonical.rel="canonical";document.head.append(canonical)}
      canonical.href=canonicalUrl(path);
    }else canonical?.remove();
  },[pathname]);
  return null;
}
