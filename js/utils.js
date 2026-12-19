/* UTILS */
const $=(s,r=document)=>r.querySelector(s),$$=s=>document.querySelectorAll(s),A=()=>$('#app');
const R=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const fd=x=>new Date(x+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const brand=n=>/^4/.test(n)?'Visa':/^(5[1-5]|222|22[3-9]|2[3-6]|27[01])/.test(n)?'Mastercard':/^(60|65|81|82|508)/.test(n)?'RuPay':'';
const expOk=e=>{const m=/^(\d\d)\/(\d\d)$/.exec(e);if(!m||m[1]<1||m[1]>12)return false;const d=new Date();return +m[2]*100+ +m[1]>=(d.getFullYear()%100)*100+d.getMonth()+1};
const toast=(m,u)=>{const t=$('#toast');t.innerHTML='';const s=document.createElement('span');s.textContent=m;t.append(s);if(u){const b=document.createElement('button');b.className='lk';b.dataset.a='undo';b.textContent='Undo';t.append(b)}t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),u?5000:2400)};
const art=p=>{const[a,b]=p.k,S=[`<path d="M30 20h40l12 60H18z" fill="${b}"/><ellipse cx="50" cy="20" rx="20" ry="7" fill="${a}" stroke="${b}" stroke-width="4"/>`,
`<g fill="${b}"><rect x="20" y="20" width="26" height="26"/><rect x="54" y="20" width="26" height="26"/><rect x="20" y="54" width="26" height="26"/><rect x="54" y="54" width="26" height="26"/></g>`,
`<circle cx="50" cy="50" r="32" fill="none" stroke="${b}" stroke-width="8"/><path d="M50 50L76 28" stroke="${b}" stroke-width="6"/><circle cx="50" cy="50" r="5" fill="${b}"/>`,
`<path d="M58 12L32 56h18l-8 32 28-46H52z" fill="${b}"/>`,
`<path d="M34 18l16 8 16-8 18 12-10 14-8-4v44H34V40l-8 4L16 30z" fill="${b}"/>`,
`<path d="M50 14l9 24 25 1-20 16 7 25-21-14-21 14 7-25-20-16 25-1z" fill="${b}"/>`];
return `<svg viewBox="0 0 100 100" role="img" aria-label="${p.n}"><rect width="100" height="100" fill="${a}"/>${S[p.s]}</svg>`};
