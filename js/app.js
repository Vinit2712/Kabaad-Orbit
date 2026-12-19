/* EVENTS + ROUTER */
const X={
add:b=>pick(b.dataset.id),
cat:b=>{F.cat=b.dataset.v;grid();$('#ch [aria-pressed=true]').focus()},
clear:()=>{F={sort:'',cat:'All',price:''};list()},
inc:b=>{bag[b.dataset.i].q++;upd(`[data-a=inc][data-i="${b.dataset.i}"]`)},
dec:b=>{bag[b.dataset.i].q--;upd(`[data-a=dec][data-i="${b.dataset.i}"]`)},
rm:b=>{const i=+b.dataset.i;last={i,it:bag[i]};bag.splice(i,1);upd();toast('Removed from bag',1)},
undo:()=>{if(last){bag.splice(last.i,0,last.it);last=0;upd();$('#toast').classList.remove('on')}},
rmcp:()=>{cp=null;upd()},
apply:b=>{cp=b.dataset.v;save();toast(cp+' applied');location.hash='#/bag'},
copy:b=>{navigator.clipboard?.writeText(b.dataset.v).then(()=>toast('Copied '+b.dataset.v),()=>toast('Could not copy. Select the code instead.'))},
app:b=>{co.app=b.dataset.v;co.id='';$('#id').value='';sync()},
bank:b=>{co.bk=b.dataset.v;$('#bk').value='';sync()},
chg:()=>{co.ch=1;addr()},done:()=>{co.ch=0;addr()},
addad:()=>{const n=$('#an').value.trim(),l=$('#al').value.trim(),p=$('#ap').value.trim();
if(!n||!l||!/^\d{6}$/.test(p)){$('#ae').textContent='Fill in name and address, and a 6-digit PIN code.';return}
AD.push({n,l,p});co.ai=AD.length-1;co.ch=0;addr()},
pay:()=>payNow(),
fin:()=>{bag=[];cp=null;save();sv('order',null);hdr();location.hash='#/'}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&X[b.dataset.a])X[b.dataset.a](b)});
document.addEventListener('change',e=>{const t=e.target;
if(t.id=='so'){F.sort=t.value;grid()}else if(t.id=='pf'){F.price=t.value;grid()}
else if(t.name=='m'){co.m=t.value;sync()}else if(t.name=='ad')co.ai=+t.value;
else if(t.dataset.a=='var'){const i=+t.dataset.i,it=bag[i],v=+t.value,o=bag.findIndex((x,k)=>k!=i&&x.id==it.id&&x.v==v);
if(o>-1){bag[o].q=Math.min(10,bag[o].q+it.q);bag.splice(i,1)}else it.v=v;upd()}});
document.addEventListener('input',e=>{const t=e.target,k=t.id;if(!$('#pay'))return;
if(k=='n'){t.value=t.value.replace(/\D/g,'').slice(0,16).replace(/(.{4})(?=.)/g,'$1 ');co.n=t.value}
else if(k=='e'){const d=t.value.replace(/\D/g,'').slice(0,4);t.value=d.length>2?d.slice(0,2)+'/'+d.slice(2):d;co.e=t.value}
else if(k=='cv')co.cv=t.value=t.value.replace(/\D/g,'');
else if(k=='id'){co.id=t.value.trim();co.app=''}else if(k=='nm')co.nm=t.value;else if(k=='bk')co.bk=t.value;else return;sync()});
document.addEventListener('submit',e=>{if(e.target.id!='cf')return;e.preventDefault();
const code=$('#cc').value.trim().toUpperCase(),c=C.find(x=>x.code==code),s=T().sell,er=$('#ce');
if(!code)er.textContent='Enter a coupon code.';else if(!c)er.textContent=`"${code}" is not a valid code. Check the spelling and try again.`;
else if(cWhy(c,s))er.textContent=`${code} can't be used yet: ${cWhy(c,s)}.`;else X.apply({dataset:{v:code}})});
const V={'':list,bag:bagV,coupons:coup,checkout,success};
function render(keep){(V[location.hash.slice(2)]||list)();hdr();if(!keep){scrollTo(0,0);A().focus({preventScroll:true})}}
addEventListener('hashchange',()=>render());render();
