/* SCREEN 4: CHECKOUT */
const valid=()=>{const m=co.m;
if(m=='upi')return !!co.app||UPI.test(co.id);
if(m=='card')return co.n.replace(/\D/g,'').length==16&&expOk(co.e)&&/^\d{3}$/.test(co.cv)&&co.nm.trim().length>1;
if(m=='nb')return !!co.bk;return co.amt<5000};
function checkout(){const t=T();if(!t.L.length){location.hash='#/bag';return}
Object.assign(co,{app:'',id:'',n:'',e:'',cv:'',nm:'',bk:'',busy:false,ch:0,amt:t.pay});if(co.m=='cod'&&t.pay>=5000)co.m='upi';
const M=[['upi','UPI'],['card','Card'],['nb','Net banking'],['cod','Cash on delivery']];
A().innerHTML=`<div class="wrap"><a href="#/bag">← Back to bag</a><h1>Checkout</h1><div class="two"><div>
<section class="box"><h2>Deliver to</h2><div id="ad"></div></section>
<section class="box" style="margin-top:22px"><h2>Pay with</h2><div class="row" role="radiogroup" aria-label="Payment method">${M.map(([k,l])=>`<label class="chip opt" style="margin:0"><input type="radio" name="m" value="${k}" ${co.m==k?'checked':''} ${k=='cod'&&t.pay>=5000?'disabled':''}>${l}</label>`).join('')}</div>${t.pay>=5000?'<p class="br">Cash on delivery is available on orders under ₹5,000.</p>':''}
<div class="pm" id="pm-upi"><div class="row">${['Google Pay','PhonePe','Paytm'].map(a=>`<button class="chip" data-a="app" data-v="${a}" aria-pressed="false">${a}</button>`).join('')}</div><label>Or enter your UPI ID<input id="id" autocomplete="off" placeholder="name@bank"></label><p class="err" id="e-id"></p><p class="br">Demo tip: the ID fail@upi shows a failed payment.</p></div>
<div class="pm" id="pm-card"><label>Card number<input id="n" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456"></label><p class="br" id="bd"></p><p class="err" id="e-n"></p><div class="row"><label>Expiry (MM/YY)<input id="e" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" maxlength="5" style="width:130px"></label><label>CVV<input id="cv" type="password" inputmode="numeric" autocomplete="off" maxlength="3" style="width:100px"></label></div><p class="err" id="e-e"></p><p class="err" id="e-cv"></p><label>Name on card<input id="nm" autocomplete="cc-name"></label><p class="br">Demo only. Card details are never stored or sent anywhere.</p></div>
<div class="pm" id="pm-nb"><div class="row">${['HDFC Bank','ICICI Bank','SBI','Axis Bank','Kotak'].map(b=>`<button class="chip" data-a="bank" data-v="${b}" aria-pressed="false">${b}</button>`).join('')}</div><label>More banks<select id="bk"><option value="">Choose a bank</option>${['Bank of Baroda','Canara Bank','Union Bank','IDFC First Bank','Yes Bank','IndusInd Bank','Punjab National Bank'].map(b=>`<option>${b}</option>`).join('')}</select></label></div>
<div class="pm" id="pm-cod"><p>Pay ${R(t.pay)} in cash when your order arrives.</p></div></section></div>
<aside class="sum" aria-label="Order summary"><div class="box"><h2 class="sm">Order summary</h2>${brk(t)}<div class="row sp tot"><span>Amount payable</span><span>${R(t.pay)}</span></div><p class="err" id="err" role="alert" hidden></p><button class="btn" id="pay" data-a="pay" style="width:100%;margin-top:10px">Pay ${R(t.pay)}</button></div></aside></div></div>`;addr();sync()}
function addr(){const D=$('#ad');
if(!co.ch){const a=AD[co.ai];D.innerHTML=`<p><b>${a.n}</b><br>${a.l}, ${a.p}</p><button class="lk" data-a="chg">Change</button>`;return}
D.innerHTML=AD.map((a,i)=>`<label class="opt"><input type="radio" name="ad" value="${i}" ${i==co.ai?'checked':''}><span>${a.n}, ${a.l}, ${a.p}</span></label>`).join('')+`<details><summary>Add a new address</summary><label>Full name<input id="an"></label><label>Address<input id="al"></label><label>PIN code<input id="ap" inputmode="numeric" maxlength="6"></label><p class="err" id="ae" role="alert"></p><button class="btn ghost" data-a="addad">Save address</button></details><button class="btn" data-a="done" style="margin-top:10px">Use this address</button>`}
function sync(){if(!$('#pay'))return;const dg=co.n.replace(/\D/g,''),set=(k,v)=>{$('#e-'+k).textContent=v};
$$('.pm').forEach(e=>e.hidden=e.id!='pm-'+co.m);
set('id',co.id&&!UPI.test(co.id)?'Enter a valid UPI ID, like name@bank.':'');set('n',dg&&dg.length<16?'Card number must be 16 digits.':'');
set('e',co.e&&!expOk(co.e)?'Enter a valid expiry that has not passed, as MM/YY.':'');set('cv',co.cv&&co.cv.length!=3?'CVV must be 3 digits.':'');
$('#bd').textContent=brand(dg)?'Card type: '+brand(dg):'';
$$('[data-a=app]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==co.app));$$('[data-a=bank]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==co.bk));
$('#pay').disabled=!valid()||co.busy;$('#pay').textContent=co.busy?'Processing…':'Pay '+R(co.amt)}
const lbl=()=>({upi:co.app?`UPI (${co.app})`:`UPI (${co.id})`,card:`${brand(co.n.replace(/\D/g,''))||'Card'} ending ${co.n.slice(-4)}`,nb:`Net banking (${co.bk})`,cod:'Cash on delivery'})[co.m];
async function payNow(){if(co.busy||!valid())return;co.busy=true;$('#err').hidden=true;sync();
await new Promise(r=>setTimeout(r,1800));co.busy=false;
if(co.m=='upi'&&co.id.toLowerCase()=='fail@upi'){const e=$('#err');e.hidden=false;e.innerHTML='Payment failed. Your bank did not approve this UPI request and nothing was charged. <button class="lk" data-a="pay">Retry</button>';sync();return}
const t=T(),o={id:'KO'+Date.now().toString(36).toUpperCase().slice(-7),amt:t.pay,m:lbl(),at:Date.now(),eta:Date.now()+4*864e5,it:t.L.map(i=>({n:i.p.n,v:i.p.v[i.v],q:i.q,p:i.p.p}))};
sv('order',o);sv('lm',co.m);location.hash='#/success'}
