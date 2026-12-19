/* DATA */
const P=[
{id:1,n:'Rocket nozzle planter',b:'Kessler & Co',c:'Decor',p:1499,m:2499,v:['Matte black','Rust','Silver'],s:0,k:['#ff7a45','#101a3a']},
{id:2,n:'Heat-shield tile coasters',b:'Lunar Lota',c:'Decor',p:349,m:499,v:['Set of 4','Set of 6'],s:1,k:['#9ad1c4','#101a3a']},
{id:3,n:'Satellite dish wall clock',b:'Kessler & Co',c:'Decor',p:1899,m:2999,v:['30 cm','45 cm'],s:2,k:['#ffd23f','#101a3a']},
{id:4,n:'Booster bolt desk lamp',b:'Dhruv Salvage',c:'Decor',p:2799,m:3499,v:['Warm light','Cool light'],s:3,k:['#1d2f8f','#ffc800']},
{id:5,n:'Flight suit jacket',b:'Nebula Naka',c:'Wear',p:3499,m:5999,v:['S','M','L','XL'],s:4,k:['#ff7a45','#101a3a']},
{id:6,n:'Mission patch cap',b:'Nebula Naka',c:'Wear',p:599,m:899,v:['Orange','Navy'],s:5,k:['#101a3a','#ffc800']},
{id:7,n:'Tether strap belt',b:'Dhruv Salvage',c:'Wear',p:449,m:799,v:['M','L'],s:2,k:['#e83a0c','#f7f9fb']},
{id:8,n:'Zero-G socks, pack of 3',b:'Lunar Lota',c:'Wear',p:299,m:499,v:['Grey','Neon'],s:5,k:['#b7c4d6','#101a3a']},
{id:9,n:'Capsule porthole mirror',b:'Kessler & Co',c:'Decor',p:4999,m:7999,v:['Brass rim','Steel rim'],s:2,k:['#9ad1c4','#e83a0c']},
{id:10,n:'Oxygen tank flask',b:'Dhruv Salvage',c:'Gear',p:1199,m:1799,v:['500 ml','1 litre'],s:0,k:['#ffd23f','#1d2f8f']},
{id:11,n:'Star-tracker compass',b:'Lunar Lota',c:'Gear',p:799,m:1299,v:['Brass','Steel'],s:2,k:['#101a3a','#9ad1c4']},
{id:12,n:'Cockpit switch keyboard kit',b:'Dhruv Salvage',c:'Gear',p:2299,m:3299,v:['Red switches','Blue switches'],s:1,k:['#e83a0c','#ffc800']}];
const C=[
{code:'WELCOME200',t:'₹200 off your first order',d:'Flat ₹200 off on orders of ₹1,499 and above.',min:1499,f:200,x:'2027-03-31'},
{code:'SPACE15',t:'15% off, up to ₹300',d:'Get 15% off, capped at ₹300, on orders of ₹999 and above.',min:999,pc:15,cap:300,x:'2027-01-31'},
{code:'ORBIT10',t:'10% off, up to ₹150',d:'A small thank-you: 10% off on orders of ₹499 and above.',min:499,pc:10,cap:150,x:'2027-06-30'},
{code:'LAUNCH500',t:'₹500 off big hauls',d:'Flat ₹500 off on orders of ₹3,999 and above.',min:3999,f:500,x:'2027-02-28'},
{code:'MOON25',t:'25% off, up to ₹750',d:'25% off, capped at ₹750, on orders of ₹2,999 and above.',min:2999,pc:25,cap:750,x:'2027-04-30'},
{code:'DIWALI100',t:'₹100 festive off',d:'Flat ₹100 off on orders of ₹799 and above.',min:799,f:100,x:'2026-11-15'}];
const AD=[{n:'Asha Verma',l:'12 Harbour Lane, Bandra West, Mumbai',p:'400050'},{n:'Asha Verma',l:'7 Lake View Apartments, Powai, Mumbai',p:'400076'}];
const UPI=/^[\w.-]{2,}@[a-z]{2,}$/i;
