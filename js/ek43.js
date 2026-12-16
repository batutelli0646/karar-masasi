/* ek43: karşılaştırmalı gösterge grafiği (V.istat), otomatik kayıt yedeği, küçük parti başlangıç notu, kriz anında müzik tonu */
const CMC=['var(--accent)','var(--good)','var(--bad)'];
const cmE=()=>{S.cmp43=S.cmp43||['des','enf','buy'];return S.cmp43;};
function cmpP(){const c=cmE(),h=S.hist||{},n=Math.max(2,...c.map(k=>(h[k]||[]).length));if(n<3)return '';
  const W=300,H=130,x=i=>5+i/(n-1)*(W-10);let L='',lg='';
  c.forEach((k,j)=>{const a=h[k]||[];if(a.length<2)return;const mn=Math.min(...a),mx=Math.max(...a),r=(mx-mn)||1,off=n-a.length,s=STATS.find(z=>z.k===k);
    L+=`<polyline fill="none" stroke="${CMC[j]}" stroke-width="1.6" points="${a.map((v,i)=>x(i+off).toFixed(1)+','+(H-14-(v-mn)/r*(H-30)).toFixed(1)).join(' ')}"/>`;
    lg+=`<div class="dl" style="display:flex;justify-content:space-between"><span><b style="color:${CMC[j]}">━</b> ${s.l}</span><span>${nf(a[a.length-1],s.d)} ${s.u} · aralık ${nf(mn,s.d)}–${nf(mx,s.d)}</span></div>`;});
  let mk='';for(let m=EO;m<n;m+=TERM)mk+=`<line x1="${x(m).toFixed(1)}" x2="${x(m).toFixed(1)}" y1="6" y2="${H-12}" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="${(x(m)+2).toFixed(1)}" y="12" font-size="8" fill="var(--muted)">genel seçim</text>`;
  return `<div class="panel"><b>Karşılaştırmalı grafik</b> <span class="muted dl">· ilk aydan bugüne, her çizgi kendi aralığında</span><svg class="ch" viewBox="0 0 ${W} ${H}" style="width:100%;height:150px">${mk}${L}</svg>${lg}
  <div class="chips" style="margin-top:6px">${STATS.filter(s=>(h[s.k]||[]).length>2).map(s=>`<button class="btn sm ${c.includes(s.k)?'':'sec'}" data-cmp="${s.k}">${s.l}</button>`).join('')}</div><div class="note">En çok üç gösterge seçilir; kesikli çizgi genel seçim ayını gösterir.</div></div>`;}
{const _i=V.istat;V.istat=()=>_i()+cmpP();}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-cmp]');if(!t)return;ev.stopImmediatePropagation();ev.preventDefault();const c=cmE(),k=t.dataset.cmp,i=c.indexOf(k);if(i>=0){if(c.length>1)c.splice(i,1);}else{c.push(k);if(c.length>3)c.shift();}render();},true);
/* otomatik yedek: her 6 ayda bir kayıt listesindeki "Otomatik yedek" satırına yazılır */
DUH.push(()=>{if(S.month>0&&S.month%6===0){try{ls('km-sa',makeCode());ls('km-sma',dateLabel(S.month)+' · '+PART[S.me].n);}catch(e){}}return [];});
/* küçük parti ile başlangıç: Meclis'te zayıf, Cumhurbaşkanlığı sisteminde yasalar için ortaklara bağımlı */
{const _g=startGame;startGame=function(k){const r=_g.apply(this,arguments);try{if(S.seats&&S.seats[S.me]<150){logA('Meclis','Zayıf Meclis başlangıcı','Partinin '+S.seats[S.me]+' sandalyesi var. Cumhurbaşkanlığı sisteminde yürütme sende ama yasalar için ortaklarının oyuna muhtaçsın; ortak talepleri sık gelir, Meclis yenilgileri destek kaybettirir.');S.kol=clamp(S.kol-1,0,10);}}catch(e){}return r;};}
