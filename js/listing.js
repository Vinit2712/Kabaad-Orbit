/* SCREEN 1: LISTING */
const card=p=>`<article class="tag"><div class="art">${art(p)}<span class="off">${Math.round(100*(p.m-p.p)/p.m)}% off</span></div><div class="ti"><p class="br">${p.b}</p><h3>${p.n}</h3><p class="pr"><b>${R(p.p)}</b><s>${R(p.m)}</s></p><button class="btn" data-a="add" data-id="${p.id}" aria-label="Add ${p.n} to bag">Add to bag</button></div></article>`;
function list(){
if(loading){A().innerHTML=`<div class="wrap"><h1>Salvage yard</h1><div class="grid" aria-busy="true">${'<div class="sk"></div>'.repeat(8)}</div></div>`;setTimeout(()=>{loading=false;if(!location.hash.slice(2))list()},700);return}
A().innerHTML=`<div class="wrap"><h1>Salvage yard</h1><p>Real space junk, cleaned up, tagged and priced.</p><div class="bar"><label>Sort by<select id="so"><option value="">Featured</option><option value="pa">Price: low to high</option><option value="pd">Price: high to low</option><option value="d">Biggest discount</option></select></label><label>Price<select id="pf"><option value="">Any price</option><option value="a">Under ₹1,000</option><option value="b">₹1,000 to ₹2,500</option><option value="c">Above ₹2,500</option></select></label><div class="row" id="ch" role="group" aria-label="Category"></div></div><div class="grid" id="g"></div></div>`;
$('#so').value=F.sort;$('#pf').value=F.price;grid()}
function grid(){const ds=p=>(p.m-p.p)/p.m;
const L=P.filter(p=>(F.cat=='All'||p.c==F.cat)&&(!F.price||(F.price=='a'?p.p<1000:F.price=='b'?p.p>=1000&&p.p<=2500:p.p>2500)));
if(F.sort=='pa')L.sort((a,b)=>a.p-b.p);if(F.sort=='pd')L.sort((a,b)=>b.p-a.p);if(F.sort=='d')L.sort((a,b)=>ds(b)-ds(a));
$('#ch').innerHTML=['All','Decor','Wear','Gear'].map(c=>`<button class="chip" data-a="cat" data-v="${c}" aria-pressed="${F.cat==c}">${c}</button>`).join('');
$('#g').innerHTML=L.length?L.map(card).join(''):`<div class="empty" style="grid-column:1/-1"><h2>No junk matches that</h2><p>Try a different category or price range.</p><button class="btn" data-a="clear">Clear filters</button></div>`}
function pick(id){const p=P.find(x=>x.id==id),D=$('#dlg');
D.innerHTML=`<form method="dialog"><h2 id="dt">${p.n}</h2><fieldset><legend>Choose a variant</legend>${p.v.map((v,i)=>`<label class="opt"><input type="radio" name="v" value="${i}" ${i?'':'checked'}>${v}</label>`).join('')}</fieldset><div class="row"><button class="btn" value="ok">Add to bag, ${R(p.p)}</button><button class="btn ghost" value="x">Cancel</button></div></form>`;
D.returnValue='';D.onclose=()=>{if(D.returnValue=='ok'){const v=+new FormData(D.querySelector('form')).get('v'),e=bag.find(i=>i.id==id&&i.v==v);e?e.q=Math.min(10,e.q+1):bag.push({id,v,q:1});save();hdr();toast(p.n+' added to bag')}};D.showModal()}
