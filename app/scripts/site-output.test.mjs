import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { publicRoutes, getMetadata, canonicalUrl, SITE } from "../src/Marketing/content.mjs";
const read=path=>readFile(new URL("../dist/"+path,import.meta.url),"utf8");
test("each public route has an indexable document, unique metadata and visible HTML",async()=>{
  for(const path of publicRoutes){
    const html=await read(path.slice(1)+(path==="/"?"":"/")+"index.html");
    assert.match(html,/<h1\b/i,path);
    assert.match(html,/<main\b/i,path);
    assert.ok(html.includes('data-prerendered="true"'),path);
    assert.ok(html.includes(getMetadata(path).title.replace(/&/g,"&amp;")),path);
    assert.ok(html.includes('href="'+canonicalUrl(path)+'"'),path);
    assert.match(html,/<meta name="robots" content="index,follow">/,path);
    assert.match(html,/og:image/);
  }
});
test("sitemap excludes private routes, 404 and portal shells are noindex",async()=>{
  const sitemap=await read("sitemap.xml"),robots=await read("robots.txt");
  assert.ok(robots.includes(SITE+"/sitemap.xml"));
  assert.ok(!sitemap.includes("/panel")&&!sitemap.includes("/login"));
  for(const path of publicRoutes)assert.ok(sitemap.includes("<loc>"+canonicalUrl(path)+"</loc>"));
  for(const path of ["404.html","login/index.html","panel/finanzas/index.html"]){const html=await read(path);assert.match(html,/noindex,follow/);assert.ok(!html.includes('data-prerendered="true"'));}
});
test("brand and catalog images are compact",async()=>{
  for(const path of ["public/sto-logo.webp","public/sto-social.webp","src/assets/crm_bot.webp","src/assets/web_bot.webp","src/assets/ortdesk-bot.webp","src/assets/glass-hero.webp","src/assets/glass-ai.webp","src/assets/glass-development.webp","src/assets/glass-crm.webp","src/assets/glass-automation.webp","src/assets/glass-ortweb.webp"]){
    const size=(await stat(new URL("../"+path,import.meta.url))).size;
    assert.ok(size<125000,path+" exceeds image budget");
  }
});

test("the glass homepage exposes its service and product routes in server HTML and preloads the hero scene",async()=>{
 const html=await read("index.html");
 assert.match(html,/class="glass-mosaic"/);
 for(const p of ["/servicios/desarrollo-web","/servicios/automatizacion-ia","/servicios/marca-blanca","/productos/ortcrm","/productos/ortweb","/productos/ortdesk","/cotizar"])assert.ok(html.includes('href="'+p+'"'),p);
 assert.match(html,/<link rel="preload" as="image" href="\/assets\/glass-hero-[^"]+\.webp" fetchpriority="high">/);
});

test("the homepage keeps its main mosaic and avoids duplicated editorial sections",async()=>{
 const html=await read("index.html");
 assert.doesNotMatch(html,/id="(?:stack|projects)"/);
 assert.match(html,/id="equipo"/);
 assert.match(html,/<footer\b/);
 assert.match(html,/data-core-mode="static"/);
 assert.doesNotMatch(html,/<canvas\b/);
});
