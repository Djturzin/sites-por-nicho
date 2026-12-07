const fs=require('fs'),path=require('path');
const sites=require('./data.js');
const out=path.join(__dirname,'sites');
fs.rmSync(out,{recursive:true,force:true});
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const wa='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.5c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.4-8.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 0 1-1.5-5.3C2.2 6.4 6.6 2 12 2c2.6 0 5.1 1 7 2.9a9.800 9.800 0 0 1 2.9 7c0 5.4-4.500 9.900-9.900 9.900zm5.400-7.400c-.3-.1-1.800-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.200-.2.200-.3.200-.6.100-1.700-.9-2.800-1.500-3.900-3.400-.3-.5.300-.5.900-1.600.1-.2 0-.4 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.2.200 2.100 3.200 5.100 4.500 1.900.8 2.600.9 3.500.7.600-.1 1.800-.7 2-1.500.3-.7.300-1.300.2-1.500-.1-.1-.3-.2-.6-.3z"/></svg>';
const waLink='https://wa.me/5500000000000?text=';
const esc=s=>s.replace(/&/g,'&amp;');

const GL=new Set(['fotografo','musico','imoveis','contador','ecommerce']);
function page(d){
 const gl=GL.has(d.slug);
 const css=`--bg:${d.bg};--bg2:${d.bg2};--fg:${d.fg};--mut:${d.mut};--card:${d.card};--ac:${d.ac};--ac2:${d.ac2};--onac:${d.onac};--r:${d.r};--rb:${d.rb};--fd:${d.fd};--fb:${d.fb};--dw:${d.dw};--tt:${d.tt};--ls:${d.ls};--line:color-mix(in srgb,${d.fg} 16%,transparent)`;
 const mq=[...d.marquee,...d.marquee,...d.marquee,...d.marquee].map(m=>`<span>${m}</span>`).join('');
 const chipPos=[['top:17vh;right:6vw'],['top:31vh;right:15vw'],['bottom:7vh;right:40vw']];
 return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${d.name} ${d.tag} — ${d.niche}</title>
<meta name="description" content="${esc(d.sub)}">
<meta name="theme-color" content="${d.bg}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${d.gf}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../shared/base.css">
<style>:root{${css}}</style>
</head><body>
<div class="intro"><span><b>${d.name}</b></span></div>
<div class="progress"></div><div class="cursor"></div>
${gl?`<canvas id="gl"></canvas>`:``}
<header class="nav"><a class="brand" href="#top"><i></i>${d.name}</a>
<nav class="links"><a href="#metodo">Método</a><a href="#etapas">Etapas</a><a href="#provas">Depoimentos</a><a href="#faq">Dúvidas</a></nav>
<a class="btn sm" href="#contato">${d.cta.split(' ').slice(0,2).join(' ')}</a></header>
<main id="top">
<section class="hero"><div class="wrap">
<span class="eyebrow">${d.eyebrow}</span>
<h1 data-split>${d.h1}</h1>
<p class="sub">${d.sub}</p>
<div class="ctas"><a class="btn" href="#contato">${d.cta}${arrow}</a><a class="btn ghost" href="#metodo">${d.cta2}</a></div>
</div>
${d.chips.map((c,i)=>`<span class="chip" style="${chipPos[i][0]}">${c}</span>`).join('')}
<div class="chat"><div class="top"><b></b>${d.name} · online agora</div>${d.chat.map(m=>`<div class="msg ${m[0]}">${m[1]}</div>`).join('')}</div>
<div class="scrollhint"><i></i>Role para explorar</div>
</section>
<div class="marq"><div class="track">${mq}</div></div>
<section class="story" id="metodo"><div class="wrap story-grid">
<div class="story-left"><span class="eyebrow">O jeito ${d.name}</span><h2 data-split>${d.storyTitle}</h2><p data-fade>${d.storyText}</p></div>
<div class="scards">${d.cards.map((c,i)=>`<article class="scard" style="--i:${i}"><span class="tag">${c[0]}</span><div><h3>${c[1]}</h3><p>${c[2]}</p></div></article>`).join('')}</div>
</div></section>
<section class="hsteps" id="etapas"><div class="hpin">
<div class="wrap hhead"><div><span class="eyebrow">Passo a passo</span><h2 data-split>${d.stepsTitle}</h2></div><div class="hprog"><i></i></div></div>
<div class="htrack">${d.steps.map((s,i)=>`<article class="step"><div class="n">0${i+1}</div><div><h3>${s[0]}</h3><p>${s[1]}</p></div></article>`).join('')}</div>
</div></section>
<div class="curtain"><section class="stats"><div class="wrap"><h2 data-split>${d.statsTitle}</h2>
<div class="grid">${d.stats.map(s=>`<div class="stat"><b data-count="${s[0]}" data-suffix="${s[1]}">0</b><span>${s[2]}</span></div>`).join('')}</div></div></section>
<section class="proof" id="provas"><div class="wrap"><span class="eyebrow">Depoimentos</span><h2 data-split>${d.quotesTitle}</h2>
<div class="qgrid">${d.quotes.map((q,i)=>`<figure class="q" data-speed="${[.15,.05,.1][i]}"><p>“${q[0]}”</p><figcaption class="who"><span class="av">${q[1][0]}</span><span><b>${q[1]}</b><small>${q[2]}</small></span></figcaption></figure>`).join('')}</div></div></section>
<section class="faq" id="faq"><div class="wrap faq-grid"><div><span class="eyebrow">Dúvidas</span><h2 data-split>O que costumam perguntar</h2></div>
<div>${d.faqs.map((f,i)=>`<div class="fi${i?'':' open'}"><button>${f[0]}<i></i></button><div class="a"><div><p>${f[1]}</p></div></div></div>`).join('')}</div></div></section>
</div>
<section class="cta" id="contato"><div class="wrap"><span class="eyebrow">Próximo passo</span><h2 data-split>${d.ctaTitle}</h2><p data-fade>${d.ctaText}</p>
<a class="btn xl" href="${waLink}${encodeURIComponent('Olá! Vim pelo site e quero saber mais.')}" target="_blank" rel="noopener">${d.ctaBtn}${arrow}</a></div></section>
</main>
<footer><div class="wrap"><span>© 2026 ${d.name} ${d.tag}. Todos os direitos reservados.</span><span>Site demonstrativo · textos, números e depoimentos ilustrativos</span></div></footer>
<a class="wa" href="${waLink}${encodeURIComponent('Olá!')}" target="_blank" rel="noopener" aria-label="WhatsApp">${wa}<span>Fale no WhatsApp</span></a>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
${gl?`<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>`:``}
<script>window.SITE=${JSON.stringify({shape:d.shape,ac:d.ac,ac2:d.ac2,fg:d.fg})}</script>
<script src="../../shared/engine.js"></script>
</body></html>`;
}
sites.forEach(d=>{fs.mkdirSync(path.join(out,d.slug),{recursive:true});fs.writeFileSync(path.join(out,d.slug,'index.html'),page(d))});
// hub
const hub=`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>12 sites por nicho</title>
<style>*{box-sizing:border-box;margin:0}body{background:#0a0a0c;color:#fff;font-family:Inter,system-ui,sans-serif;padding:60px clamp(20px,5vw,70px)}h1{font-size:clamp(2rem,5vw,4rem);letter-spacing:-.04em;margin-bottom:10px}p{color:#9a9aa5;margin-bottom:40px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}a{display:flex;flex-direction:column;justify-content:space-between;min-height:200px;padding:24px;border-radius:18px;text-decoration:none;transition:transform .4s cubic-bezier(.2,.8,.2,1)}a:hover{transform:translateY(-6px) rotate(-1deg)}a b{font-size:1.4rem;letter-spacing:-.03em}a small{opacity:.7}a i{width:34px;height:34px;border-radius:50%;display:block}</style></head><body>
<h1>12 sites, 12 identidades.</h1><p>Um por nicho — cada um com paleta, tipografia, motion e copy próprios (WebGL só onde faz sentido).</p><div class="g">
${sites.map(d=>`<a href="sites/${d.slug}/index.html" style="background:${d.bg};color:${d.fg};border:1px solid ${d.fg}22"><i style="background:${d.ac}"></i><span><b>${d.niche}</b><br><small>${d.name} · ${d.tag}</small></span></a>`).join('')}
</div></body></html>`;
fs.writeFileSync(path.join(__dirname,'index.html'),hub);
console.log('ok',sites.length);
