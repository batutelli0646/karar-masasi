/* ek40: hak ve özgürlükler ayarları */
/* hak ve özgürlükler: seviye [ad], varsayılan, aylık etki, grup tepkisi (varsayılan seviyeye göre) */
const HK=[['sen','Sendika özgürlüğü',['Yasak','Kısıtlı','Serbest','Güçlü'],1,[{huz:-.02,des:-.02,bat:-.025},{},{huz:.01,bat:.015,enf:.01},{huz:.02,bat:.02,enf:.03,buy:-.01}],[{ucret:-9,kamu:-7,sanayi:2},{},{ucret:5,kamu:4,sanayi:-2},{ucret:8,kamu:6,sanayi:-5}],1],
['grv','Grev hakkı',['Yasak','Kısıtlı (erteleme)','Serbest'],1,[{huz:-.015,bat:-.02},{},{huz:.01,enf:.01,buy:-.01}],[{ucret:-6,kamu:-5},{},{ucret:4,kamu:3,sanayi:-3}],1],
['gos','Gösteri ve toplanma',['Serbest','İzne bağlı','Askıya alındı (3 ay)'],1,[{huz:-.01,bat:.02,des:.01},{},{huz:.04,bat:-.05,des:-.05}],[{genc:4,kentli:4,milli:-1},{},{genc:-9,kentli:-8,milli:3,muhaf:2}],0],
['lai','Laiklik uygulaması',['Katı','Dengeli','Gevşek'],1,[{bat:.01,huz:-.005},{},{bat:-.01}],[{kentli:5,muhaf:-8,milli:1},{},{muhaf:7,kentli:-6}],1],
['ask','Askerlik sistemi',['12 ay zorunlu','6 ay zorunlu','Kısa dönem + bedelli'],1,[{ord:.01,buy:-.005},{},{ord:-.01,acik:.01}],[{genc:-5,ordu:3,milli:2},{},{genc:6,ordu:-4,milli:-2}],1]];
const hE=()=>{S.hk=S.hk||{};HK.forEach(h=>{if(S.hk[h[0]]===undefined)S.hk[h[0]]=h[3];});S.hkc=S.hkc||{};S.hkL=S.hkL||0;return S.hk;};
function hkSet(id,d){const k=hE(),h=HK.find(x=>x[0]===id);if(!h)return;const n=k[id]+d;if(n<0||n>=h[2].length)return;if(S.month-(S.hkc[id]??-99)<6)return;if(h[6]&&govSeats()<301)return;
  if(id==='gos'&&n===2){if(S.month-(S.hkc.gosB??-99)<12)return;S.hkL=3;S.hkc.gosB=S.month;applyFx({huz:.5,des:-.5});}
  k[id]=n;S.hkc[id]=S.month;const o=h[5][n];S.gb=S.gb||{};for(const g in o)S.gb[g]=(S.gb[g]||0)+o[g]*.5;logA('Hak ve özgürlükler',h[1],'Yeni düzen: '+h[2][n]+'.');hap(20,520);save();render();}
function hkP(){const k=hE(),sn=govSeats()>=301;return `<div class="panel"><b>Hak ve özgürlükler</b><div class="note" style="margin:4px 0">Her ayar seçmen gruplarını farklı etkiler. Yasa gerektiren değişiklikler için Meclis çoğunluğu gerekir (şu an ${sn?'var':'yok'}); her ayar 6 ayda bir değiştirilebilir. Gösteri hakkının askıya alınması 3 ay sürer ve 12 ay boyunca tekrarlanamaz.</div>${HK.map(h=>{const l=k[h[0]],w=S.month-(S.hkc[h[0]]??-99)<6,ln=h[6]&&!sn;return `<div class="lever"><span class="n">${h[1]} <span class="st">${h[2][l]}</span></span><div class="step fw"><button class="dxa" data-hk="${h[0]}:-1" ${l<=0||w||ln?'disabled':''}><span>${l>0?h[2][l-1]:'—'}</span><b>${w?'bekle':ln?'Meclis':''}</b><i>‹</i></button><button class="dxa" data-hk="${h[0]}:1" ${l>=h[2].length-1||w||ln?'disabled':''}><span>${l<h[2].length-1?h[2][l+1]:'—'}</span><b>${w?'bekle':ln?'Meclis':''}</b><i>›</i></button></div></div>`;}).join('')}</div>`;}
{const _s=sfx;sfx=function(){const F=_s.apply(this,arguments),k=hE(),add=o=>{for(const q in o)F[q]=(F[q]||0)+o[q];};
  HK.forEach(h=>add(h[4][k[h[0]]]));return F;};}
function ek40Up(){const h=[],k=hE();
  S.gb=S.gb||{};HK.forEach(x=>{const o=x[5][k[x[0]]];for(const g in o)S.gb[g]=(S.gb[g]||0)+o[g]*.15;});
  if(S.hkL>0){S.hkL--;if(S.hkL===0){k.gos=1;h.push('Gösteri ve toplanma kısıtlaması sona erdi: izne bağlı düzene dönüldü.');}}return h;}
DUH.push(ek40Up);
{const _h=V.hizmet;V.hizmet=()=>_h()+hkP();}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-hk]');if(!t||t.disabled)return;ev.stopImmediatePropagation();ev.preventDefault();const d=t.dataset;const p=d.hk.split(':');hkSet(p[0],+p[1]);},true);
