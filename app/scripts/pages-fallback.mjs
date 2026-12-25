import { readFile, writeFile, mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { render } from "../.prerender/entry-prerender.js";
import { SITE, BRAND, publicRoutes, getMetadata, canonicalUrl } from "../src/Marketing/content.mjs";

const dist = fileURLToPath(new URL("../dist/",import.meta.url));
const shell=await readFile(join(dist,"index.html"),"utf8");
const manifest=JSON.parse(await readFile(join(dist,".vite","manifest.json"),"utf8"));
const safe=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const privateRoutes=["/login","/panel","/panel/cuenta","/panel/analitica","/panel/finanzas","/panel/trabajo","/panel/comercial","/panel/prospeccion","/panel/asignaciones","/panel/mensajes","/panel/arturito","/panel/ortdesk-ai","/panel/websites"];
function routeCss(path){
  const key=path==="/contacto"?"src/Contacto/Contacto.jsx":path==="/cotizar"?"src/Cotizar/Cotizar.jsx":null;
  const seen=new Set(),styles=new Set();
  function visit(k){if(seen.has(k)||!manifest[k])return;seen.add(k);const chunk=manifest[k];for(const css of chunk.css||[])styles.add(css);for(const dep of chunk.imports||[])visit(dep)}
  if(key)visit(key);
  return [...styles].filter(css=>!shell.includes("/"+css)).map(css=>`<link rel="stylesheet" href="/${css}">`).join("\n");
}
const hero=(await readdir(join(dist,"assets"))).find(f=>f.startsWith("glass-hero-")&&f.endsWith(".webp"));
function page(path, markup=null){
  const meta=getMetadata(path);
  const extra=[
    `<meta name="robots" content="${meta.index?"index,follow":"noindex,follow"}">`,
    `<meta property="og:title" content="${safe(meta.title)}">`,
    `<meta property="og:description" content="${safe(meta.description)}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:url" content="${canonicalUrl(path)}">`,
    `<meta property="og:site_name" content="${BRAND}">`,
    `<meta property="og:image" content="${SITE}/sto-social.webp">`,
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    meta.index?`<link rel="canonical" href="${canonicalUrl(path)}">`:"",
    path==="/"&&hero?`<link rel="preload" as="image" href="/assets/${hero}" fetchpriority="high">`:"",
    routeCss(path)
  ].join("\n");
  const html=shell.replace(/<title>.*?<\/title>/s,`<title>${safe(meta.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${safe(meta.description)}">`)
    .replace(/<link rel="canonical"[^>]*>/,"")
    .replace("</head>",extra+"\n</head>");
  return markup===null?html:html.replace('<div id="root"></div>',()=>'<div id="root" data-prerendered="true">'+markup+'</div>');
}
for(const path of publicRoutes){
  const dir=join(dist,path);await mkdir(dir,{recursive:true});
  await writeFile(join(dir,"index.html"),page(path,await render(path)));
}
for(const path of privateRoutes){const dir=join(dist,path);await mkdir(dir,{recursive:true});await writeFile(join(dir,"index.html"),page(path));}
await writeFile(join(dist,"404.html"),page("/404"));
await writeFile(join(dist,"robots.txt"),"User-agent: *\nAllow: /\nSitemap: "+SITE+"/sitemap.xml\n");
await writeFile(join(dist,"sitemap.xml"),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+publicRoutes.map(p=>"<url><loc>"+canonicalUrl(p)+"</loc></url>").join("\n")+"\n</urlset>\n");
await rm(join(dist,".vite"),{recursive:true,force:true});
console.log("Prerendered",publicRoutes.length,"public pages and created",privateRoutes.length,"private route shells.");
