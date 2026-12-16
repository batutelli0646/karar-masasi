/* ek34: diplomat kolordusu (aylık diplomasi hakkı), ayda tek polemik hakkı, huzur krizi zinciri, ordu bütçe talebi */
const dpE=()=>{S.dk=S.dk||{u:0,pl:0,msg:'',lh:0,lg:-99};return S.dk;};
const dpCap=()=>dpMax();
const DPO={h:1,d:1};/* uact: h ve d diplomat hakkı kullanır, s polemik hakkı kullanır */
function dpBlock(pol){const d=dpE();if(pol){if(d.pl>=1)return 'Bu ay polemik hakkın kullanıldı.';return '';}if(d.u>=dpCap())return 'Diplomat hakkı bitti ('+d.u+'/'+dpCap()+').';return '';}
{const _u=uact;uact=function(a,id,k){const pol=a==='s',w=dpBlock(pol);if(w){dpE().msg=w;return render();}
  const n=S.log.length;_u.apply(this,arguments);if(S.log.length>n){const d=dpE();if(pol)d.pl++;else d.u++;d.msg='';}};}
{const _a=act29;act29=function(k,id){const a=UVA29.find(x=>x[0]===id);if(!a||uvOk29(k,a))return;const pol=id==='sa'||id==='bc',w=dpBlock(pol);if(w){dpE().msg=w;return render();}
  _a.apply(this,arguments);if(S.uxc&&S.uxc[k+id]===S.month){const d=dpE();if(pol)d.pl++;else d.u++;d.msg='';}};}
{const _v=uvOk29;uvOk29=function(k,a){const w=_v.apply(this,arguments);if(w)return w;return dpBlock(a[0]==='sa'||a[0]==='bc');};}
{const _x=dxDip;dxDip=function(){const d=dpE();return _x().replace(/<\/div>$/,`<div class="dl" style="margin-top:6px">Bu ay diplomasi hakkı <b>${d.u}/${dpCap()}</b> · polemik <b>${d.pl}/1</b>${d.msg?' · <b>'+d.msg+'</b>':''}</div></div>`);};}
/* huzur krizi: huzur iki ay üst üste 2,2 altında kalırsa genel grev veya OHAL; ordunun yıllık bütçe talebi */
function ek34Up(){const h=[],d=dpE();d.u=0;d.pl=0;d.msg='';
  d.lh=S.huz<2.2?d.lh+1:0;
  if(d.lh>=2&&S.month-d.lg>=10){d.lg=S.month;d.lh=0;
    if(S.ord>=6){applyFx({des:-1.2,huz:1.4,bol:-.3,dog:-.3,buy:-.15});h.push('Sokaktaki gerilim OHAL ilanıyla bastırıldı: huzur geri geldi, ancak iç ve dış itibar zedelendi.');logA('Toplumsal huzur','OHAL','Huzur çöküşü üzerine olağanüstü hal ilan edildi.');}
    else{applyFx({des:-2.2,buy:-.35,ord:-.2,huz:.9});h.push('Genel grev ve kitlesel gösteriler ülkeyi felç etti; destek ve büyüme darbe aldı.');logA('Toplumsal huzur','Genel grev','Huzur çöküşü genel greve dönüştü.');}}
  if(S.ord>7)S.ord-=(S.ord-7)*.06;
  if(S.month>0&&S.month%12===0&&S.bud&&MB&&MB.sav){const r=S.bud.sav/MB.sav;
    if(r<.98){applyFx({ord:-.8,par:-.1});h.push('Genelkurmay savunma bütçesi talebinin karşılanmadığını kamuoyuna duyurdu; ordudaki memnuniyetsizlik arttı.');}
    else if(r>1.1){applyFx({ord:.3});h.push('Artan savunma bütçesi ordunun memnuniyetini yükseltti.');}}
  return h;}
/* aylık dünya güncellemesine eklenen kancalar: tüm ek dosyaları DUH.push(fn) ile kaydolur (fn başlık dizisi döndürür) */
const DUH=[];{const _d=dunyaUp;dunyaUp=function(){if(typeof calEnsure==='function')calEnsure();if(typeof ad41Clr==='function')ad41Clr();const h=_d.apply(this,arguments);DUH.forEach(f=>{try{h.push(...f());}catch(e){}});return h;};}
DUH.push(ek34Up);
