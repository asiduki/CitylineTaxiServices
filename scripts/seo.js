// Writes per-route HTML (title, description, canonical), JSON-LD, sitemap.xml and robots.txt
import fs from 'node:fs'
import {pages,B,SITE} from '../src/data.js'
const base=fs.readFileSync('dist/index.html','utf8')
const ld={'@context':'https://schema.org','@type':['LocalBusiness','TaxiService'],name:B.name,url:SITE,telephone:'+918368930727',email:B.email,openingHours:'Mo-Su 00:00-23:59',areaServed:['Greater Noida West','Ghaziabad','Delhi NCR'],address:{'@type':'PostalAddress',streetAddress:'VVIP Homes, C 501, Gaur City 2 Rd, Gaur City 2',addressLocality:'Greater Noida',addressRegion:'Uttar Pradesh',postalCode:'201009',addressCountry:'IN'}}
for(const p of pages){
let h=base.replace(/<title>.*?<\/title>/,`<title>${p.title.replaceAll('&','&amp;')}</title>`).replace(/(name="description" content=")[^"]*/,`$1${p.desc}`)
h=h.replace('</head>',`<link rel="canonical" href="${SITE}${p.path}">${p.path==='/'?`<script type="application/ld+json">${JSON.stringify(ld)}</script>`:''}</head>`)
fs.mkdirSync('dist'+p.path,{recursive:true});fs.writeFileSync(`dist${p.path==='/'?'':p.path}/index.html`,h)}
fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p=>`<url><loc>${SITE}${p.path}</loc></url>`).join('')}</urlset>`)
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
