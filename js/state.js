/* STATE + PRICING */
let bag=ld('bag',[]).filter(i=>P.some(p=>p.id==i.id)&&i.q>0),cp=ld('cp',null),F={sort:'',cat:'All',price:''},loading=true,last=0;
const co={m:ld('lm','upi'),ai:0,ch:0};
const save=()=>{sv('bag',bag);sv('cp',cp)};
const cDisc=(c,s)=>c.f?Math.min(c.f,s):Math.min(Math.round(s*c.pc/100),c.cap);
const cWhy=(c,s)=>new Date(c.x+'T23:59:59')<new Date()?'Expired on '+fd(c.x):s<c.min?`Add ${R(c.min-s)} more to unlock`:'';
function T(){const L=bag.map(i=>({...i,p:P.find(p=>p.id==i.id)})),sell=L.reduce((a,i)=>a+i.p.p*i.q,0),mrp=L.reduce((a,i)=>a+i.p.m*i.q,0);
let c=C.find(x=>x.code==cp)||null,cd=0;
if(c&&cWhy(c,sell)){cp=null;c=null;save();toast('Coupon removed: your bag no longer qualifies')}
if(c)cd=cDisc(c,sell);
const dl=L.length&&sell<=999?49:0;
return{L,n:L.reduce((a,i)=>a+i.q,0),mrp,sell,disc:mrp-sell,c,cd,dl,pay:sell-cd+dl}}
const hdr=()=>{const n=bag.reduce((a,i)=>a+i.q,0);$('#cnt').textContent=n;$('#bl').setAttribute('aria-label',`Bag, ${n} item${n==1?'':'s'}`)};
const upd=sel=>{save();hdr();render(1);if(sel)$(sel)?.focus()};
const brk=t=>`<dl class="sm"><div><dt>Total MRP</dt><dd>${R(t.mrp)}</dd></div><div><dt>Discount</dt><dd class="ok">−${R(t.disc)}</dd></div><div><dt>Coupon${t.c?' ('+t.c.code+')':''}</dt><dd class="ok">${t.cd?'−'+R(t.cd):'None'}</dd></div><div><dt>Delivery</dt><dd>${t.dl?R(t.dl):'Free'}</dd></div></dl>`;
