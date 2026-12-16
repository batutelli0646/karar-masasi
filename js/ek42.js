/* ek42: Boğazlar ve Montrö Sözleşmesi (1936): rejim uygulaması, trafik güvenliği, savaş gemisi geçiş talepleri */
const BGR=[['Tarafsız ve kurala bağlı','Montrö hükümleri olduğu gibi uygulanır: ticari gemiler serbest, savaş gemileri sözleşmenin tonaj ve süre sınırlarına tabi.',{},{}],
['Savaş gemisi yasağını katı uygula','Savaşan devletlerin gemileri (üslerine dönüş hariç) geçirilmez (Mad. 19, Şubat 2022 uygulaması); gemi trafiği denetimi sıklaşır.',{bat:.012,dog:-.006,ord:.004},{rus:-1.2,ukr:.6,usa:.4}],
['Esnek yorum: geçişlerde müsamaha','Savaş gemisi geçişlerinde sözleşmeye uygun ama geniş yorum yapılır; Batı rahatsız olur, Doğu ve Rusya ile ilişki ısınır.',{dog:.012,bat:-.012,huz:-.004},{rus:.9,usa:-.8,ukr:-.6}]];
const bgE=()=>{S.bg=S.bg||{r:0,lc:-99,vts:0,inc:0,msg:''};return S.bg;};
const bgTr=()=>clamp(48+(wdE().ukr===0?14:wdE().ukr===1?5:0)+(S.month>24?4:0)-(bgE().vts?18:0),10,100);
function bgSet(i){const b=bgE();if(i===b.r||S.month-b.lc<6)return;b.r=i;b.lc=S.month;b.msg='';const rr=BGR[i][3];for(const c in rr)rel(c,rr[c]*4);
  logA('Dışişleri','Boğazlar rejimi',BGR[i][0]+' uygulamasına geçildi.');hap(20,520);save();render();}
function bgVts(){const b=bgE();if(b.vts||S.rez<8)return;b.vts=1;S.rez-=3;S.acikP=(S.acikP||0)+.05;logA('Ulaştırma','Boğaz trafik izleme','VTS ve pilotaj altyapısı yenilendi.');hap(20,520);save();render();}
function bgP(){const b=bgE(),w=S.month-b.lc<6;return `<div class="panel"><b>Boğazlar ve Montrö</b> <span class="muted dl">trafik yoğunluğu ${nf(bgTr(),0)}/100${b.vts?' · izleme yenilendi':''}</span>
<div class="note" style="margin:4px 0">1936 Montrö Sözleşmesi'ni değiştiremezsin; yalnızca uygulama tarzını belirlersin. Gemi geçiş ücreti alınamaz. Rejim 6 ayda bir değiştirilebilir.${b.msg?' <b>'+b.msg+'</b>':''}</div>
${BGR.map((r,i)=>`<div class="lever"><span class="n">${r[0]} ${b.r===i?'<span class="st good">uygulanıyor</span>':''}</span><span class="h">${r[1]}</span><div class="step fw"><button class="dxa" data-bgr="${i}" ${b.r===i||w?'disabled':''}><span>${b.r===i?'Mevcut rejim':'Bu uygulamaya geç'}</span><b>${w&&b.r!==i?'bekleme süresi':''}</b><i>›</i></button></div></div>`).join('')}
<div class="step fw"><button class="dxa" data-bgv="1" ${b.vts||S.rez<8?'disabled':''}><span>Boğaz trafik izleme ve pilotaj yenile</span><b>${b.vts?'yapıldı':'3 mlr $ · kaza riski −%40'}</b><i>›</i></button></div></div>`;}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-bgr],[data-bgv]');if(!t||t.disabled)return;ev.stopImmediatePropagation();ev.preventDefault();if(t.dataset.bgv)bgVts();else bgSet(+t.dataset.bgr);},true);
{const _s=sfx;sfx=function(){const F=_s.apply(this,arguments),o=BGR[bgE().r][2];for(const k in o)F[k]=(F[k]||0)+o[k];F.cari=(F.cari||0)-bgTr()*.00004;return F;};}
EV.push({id:'bg_gecis',g:'dis',tag:'Dış · Boğazlar',t:'Savaş Gemisi Geçiş Talebi',cond:()=>false,x:()=>`Karadeniz'e kıyıdaş olmayan bir NATO ülkesi, Montrö'nün tonaj ve süre sınırları içinde kalan savaş gemilerini Karadeniz'e sokmak için diplomatik nota verdi. Rusya ise "gerilimi tırmandırır" diyerek geçişin engellenmesini istiyor. ${M.dis.name}: "Sözleşme açık; ama zamanlaması hassas."`,c:[
 ch('Sözleşmeye uygun geçişe izin ver',1,'Hukuki doğru, Rusya ile ilişki bozulur.',{bat:.4,dog:-.2,des:.1},'Geçiş sözleşme kurallarına uygun yapıldı; Moskova nota verdi.'),
 ch('Süre ve tonaj denetimini sıkı uygula, geçişi geciktir',0,'Teknik gerekçelerle zaman kazan.',{bat:-.1,dog:.1,huz:.02},'Geçiş süresi uzatıldı; iki taraf da tam memnun olmadı.'),
 ch('Geçişi reddet, Montrö\'nün savaş hükmünü hatırlat',1,'Savaş sürerken Mad. 19 gerekçesi.',{dog:.3,bat:-.4,ord:.05,des:.2},'Ret kararı iç kamuoyunda destek gördü; Batı başkentleri mesafeli kaldı.')]});
EVB.bg_gecis=EV.find(e=>e.id==='bg_gecis');
function bgUp(){const h=[],b=bgE(),w=wdE();b.msg='';
  if(Math.random()<bgTr()/100*.012*(b.vts?.6:1)){S.acikP=(S.acikP||0)+.08;applyFx({huz:-.05,des:-.15});h.push('Boğazda büyük bir yük gemisi kazası yaşandı; trafik saatlerce durdu, çevresel temizlik maliyeti çıktı.');logA('Ulaştırma','Boğaz kazası','Gemi kazası nedeniyle seyrüsefer durdu.');}
  if(b.r===2&&w.ukr===0&&Math.random()<.03){applyFx({bat:-.4,des:-.2});h.push('Esnek geçiş uygulaması Batı basınında "Montrö delinmesi" eleştirisine yol açtı.');}
  if(w.ukr===0&&S.month-(b.lg||-99)>=12&&S.month>=6&&Math.random()<.08&&!S.sched.some(x=>x.id==='bg_gecis')){b.lg=S.month;S.sched.push({due:S.month+1,id:'bg_gecis'});h.push('Karadeniz dışından bir ittifak ülkesi Boğazlardan savaş gemisi geçişi için başvurdu.');}
  return h;}
DUH.push(bgUp);
/* dış ilişkiler sekmesinin "Harita" alt sekmesine: dış ilişkiler özeti, Boğazlar kartı, dünya haberleri */
{const _d=V.dis;V.dis=function(){const h=_d.apply(this,arguments);if((S.dxt||'ozet')!=='ozet')return h;const add=[ozet41,bgP,worldP].map(f=>{try{return f();}catch(e){return '';}}).join(''),i=h.indexOf('</div>',h.indexOf('class="subtabs"'));return i<0?h+add:h.slice(0,i+6)+add+h.slice(i+6);};}
