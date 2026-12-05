import * as cheerio from 'cheerio';
export const BASE = 'https://tv13.lk21official.cc/';
export function absolute(raw:string|undefined, base=BASE){ if(!raw) return ''; try{return new URL(raw,base).href}catch{return ''} }
export function parseCards(html:string, pageUrl=BASE){
 const $=cheerio.load(html); const out:any[]=[];
 const selectors=['.item','article.item','.poster','.ml-item','.movie-item','.film-item','article'];
 let nodes:any=$(); for(const s of selectors){nodes=$(s); if(nodes.length>2) break;}
 const collect=(collection:any)=>collection.each((_,el)=>{const n=$(el); const a=n.is('a[href]')?n:n.find('a[href]').first(); const img=n.find('img').first(); const title=(n.find('.title,.mli-info h2,h2,h3,.name').first().text()||img.attr('alt')||a.attr('title')||a.text()).trim().replace(/\s+/g,' '); const href=absolute(a.attr('href'),pageUrl); const poster=absolute(img.attr('data-src')||img.attr('data-lazy-src')||img.attr('data-original')||img.attr('src'),pageUrl); if(!title||!href||!poster||out.some(x=>x.url===href))return; const meta=n.text().replace(/\s+/g,' '); const year=(meta.match(/\b(19|20)\d{2}\b/)||[])[0]||''; const rating=(meta.match(/\b[0-9](?:\.[0-9])?\b/)||[])[0]||''; const known=['Action','Adventure','Animation','Biography','Comedy','Crime','Documentary','Drama','Family','Fantasy','History','Horror','Music','Musical','Mystery','Romance','Sci-Fi','Sport','Thriller','War','Western']; const genreText=n.find('.genre,.genres').text()||''; const genres=genreText?genreText.split(/[,|]/).map((x:string)=>x.trim()).filter(Boolean):known.filter(g=>new RegExp(g.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(meta)); const isSeries=/series|episode|season|eps/i.test(meta+' '+href); out.push({id:href,title,url:href,poster,year,rating,quality:(meta.match(/\b(HD|4K|CAM|WEB-DL|BLURAY)\b/i)||[])[0]||'',duration:'',genres,type:isSeries?'Series':'Movie',synopsis:''}); });
 collect(nodes);
 if(out.length<3){ const anchors=$('a[href]').has('img'); collect(anchors); }
 return out;
}
export async function fetchPage(url:string){const u=new URL(url); if(u.hostname!=='tv13.lk21official.cc') throw new Error('Host tidak diizinkan'); const r=await fetch(u,{headers:{'user-agent':'Mozilla/5.0 (compatible; NoirCatalog/1.0)','accept':'text/html,application/xhtml+xml'},signal:AbortSignal.timeout(12000)}); if(!r.ok)throw new Error(`Sumber merespons ${r.status}`); return await r.text();}
