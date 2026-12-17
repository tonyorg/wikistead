#!/usr/bin/env node
// Wikistead 1.1.0. Copyright 2026 The Wikistead Authors. See LICENSE.
import{execFileSync as l}from"node:child_process";import e from"node:fs";import u from"node:os";import r from"node:path";import{fileURLToPath as p}from"node:url";var s=process.env.DRAWIO_REF||"v32.6.10",w=r.dirname(p(import.meta.url)),o=r.resolve(w,"../vendor/drawio"),n=e.mkdtempSync(r.join(u.tmpdir(),"drawio-")),a=(...i)=>l("git",i,{cwd:n,stdio:["ignore","inherit","inherit"]});console.log(`[diagrams] fetching draw.io ${s} \u2026`);a("init","-q");a("remote","add","origin","https://github.com/jgraph/drawio.git");a("config","core.sparseCheckout","true");e.writeFileSync(r.join(n,".git/info/sparse-checkout"),`src/main/webapp/
LICENSE
VERSION
`);a("fetch","-q","--depth","1","--filter=blob:none","origin",s.startsWith("v")?`refs/tags/${s}`:s);a("checkout","-q","FETCH_HEAD");var c=r.join(n,"src/main/webapp"),f=["WEB-INF","META-INF","connect","onedrive3.html","teams.html","monday-app-association.json","js/diagramly","js/grapheditor","js/integrate.min.js","js/onedrive","js/simplepeer","js/embed.dev.js","service-worker.js","workbox-05b6c01b.js"];for(let i of f)e.rmSync(r.join(c,i),{recursive:!0,force:!0});for(let i of m(c))i.endsWith(".map")&&e.rmSync(i);e.rmSync(o,{recursive:!0,force:!0});e.mkdirSync(r.dirname(o),{recursive:!0});e.cpSync(c,o,{recursive:!0});e.copyFileSync(r.join(n,"LICENSE"),r.join(o,"LICENSE-drawio.txt"));var d=e.existsSync(r.join(n,"VERSION"))?e.readFileSync(r.join(n,"VERSION"),"utf8").trim():s;e.writeFileSync(r.join(o,"WIKISTEAD_VERSION"),`${d}
`);e.writeFileSync(r.join(o,"js/PreConfig.js"),`// Wikistead: self-hosted draw.io, embedded mode only
window.DRAWIO_PUBLIC_BUILD = true;
window.EXPORT_URL = null;
window.DRAWIO_BASE_URL = null;
window.DRAWIO_VIEWER_URL = null;
window.DRAWIO_LIGHTBOX_URL = null;
window.DRAW_MATH_URL = 'math4/es5';
window.DRAWIO_CONFIG = null;
urlParams['sync'] = 'manual';
urlParams['stealth'] = '1';
urlParams['pwa'] = '0';
urlParams['gapi'] = '0';
urlParams['db'] = '0';
urlParams['od'] = '0';
urlParams['gh'] = '0';
urlParams['gl'] = '0';
urlParams['tr'] = '0';
urlParams['mode'] = 'device';
`);e.rmSync(n,{recursive:!0,force:!0});var j=m(o).reduce((i,t)=>i+e.statSync(t).size,0);console.log(`[diagrams] draw.io ${d} \u2192 ${r.relative(process.cwd(),o)} (${(j/1048576).toFixed(0)} MB)`);function m(i){return e.readdirSync(i,{withFileTypes:!0}).flatMap(t=>t.isDirectory()?m(r.join(i,t.name)):[r.join(i,t.name)])}
