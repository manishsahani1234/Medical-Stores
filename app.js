/* =====================================================
   PART 1: AAPKA DATA (yahan se items, rate, pata badlein)
   ===================================================== */
// DUKAAN KI DETAILS — yahan badlein
const STORE = {
  whatsapp: "917388197123",
  phone: "+917388197123",
  address: "",     // Dukaan ka poora pata likhein
  mapQuery: "",    // Google Maps mein jo likhne par aapki dukaan dikhe, ya "26.0000,80.0000" (latitude,longitude)
  image: "",       // Home page ki photo, jaise "dukaan.jpg"
  freeAbove: 499,
  delivery: 40,
  perPage: 8       // ek page par kitne product
};
const CATS = [], P = [];
function addCategory(cat, items){ CATS.push(cat); items.forEach(i => P.push({...i, cat: cat.key})); }

// Dawai ke items. Naya item: ek poori { ... }, line copy karke badlein.
// id har item ka alag hona chahiye. price = bechne ka rate, mrp = MRP. rx: true = parchi zaroori.
// image: khud ki photo repository mein upload karein aur likhein image:"naam.jpg"
// image khali ho to wiki wale Wikipedia page ki photo apne aap aati hai.
addCategory({key:"med", page:"dawai", name:"Dawai", icon:"medication", wiki:"Tablet (pharmacy)", image:""}, [
  {id:"paracetamol", name:"Paracetamol 500 mg", pack:"15 tablets", price:18, mrp:20, rx:false, image:"", wiki:"Tablet (pharmacy)"},
  {id:"cetirizine", name:"Cetirizine 10 mg", pack:"10 tablets", price:22, mrp:26, rx:false, image:"", wiki:"Tablet (pharmacy)"},
  {id:"ors", name:"ORS Powder", pack:"5 sachets", price:95, mrp:105, rx:false, image:"", wiki:"Oral rehydration therapy"},
  {id:"antacid", name:"Antacid Syrup", pack:"170 ml", price:110, mrp:125, rx:false, image:"", wiki:"Antacid"},
  {id:"amoxicillin", name:"Amoxicillin 500 mg", pack:"10 capsules", price:85, mrp:95, rx:true, image:"", wiki:"Capsule (pharmacy)"},
  {id:"metformin", name:"Metformin 500 mg", pack:"15 tablets", price:30, mrp:36, rx:true, image:"", wiki:"Tablet (pharmacy)"},
]);

// Vitamins ke items. Naya item: ek poori { ... }, line copy karke badlein.
// id har item ka alag hona chahiye. price = bechne ka rate, mrp = MRP. rx: true = parchi zaroori.
// image: khud ki photo repository mein upload karein aur likhein image:"naam.jpg"
// image khali ho to wiki wale Wikipedia page ki photo apne aap aati hai.
addCategory({key:"well", page:"vitamins", name:"Vitamins", icon:"nutrition", wiki:"Dietary supplement", image:""}, [
  {id:"vitc", name:"Vitamin C Chewable", pack:"30 tablets", price:140, mrp:175, rx:false, image:"", wiki:"Vitamin C"},
  {id:"multi", name:"Multivitamin", pack:"30 tablets", price:260, mrp:320, rx:false, image:"", wiki:"Multivitamin"},
  {id:"protein", name:"Protein Powder", pack:"500 g", price:749, mrp:899, rx:false, image:"", wiki:"Bodybuilding supplement"},
  {id:"aloe", name:"Aloe Vera Juice", pack:"1 L", price:210, mrp:250, rx:false, image:"", wiki:"Aloe vera"},
]);

// Personal Care ke items. Naya item: ek poori { ... }, line copy karke badlein.
// id har item ka alag hona chahiye. price = bechne ka rate, mrp = MRP. rx: true = parchi zaroori.
// image: khud ki photo repository mein upload karein aur likhein image:"naam.jpg"
// image khali ho to wiki wale Wikipedia page ki photo apne aap aati hai.
addCategory({key:"care", page:"personal-care", name:"Personal Care", icon:"soap", wiki:"Toiletry", image:""}, [
  {id:"sunscreen", name:"Sunscreen SPF 50", pack:"50 g", price:349, mrp:425, rx:false, image:"", wiki:"Sunscreen"},
  {id:"lotion", name:"Moisturising Lotion", pack:"200 ml", price:199, mrp:240, rx:false, image:"", wiki:"Lotion"},
  {id:"toothpaste", name:"Toothpaste", pack:"150 g", price:99, mrp:110, rx:false, image:"", wiki:"Toothpaste"},
  {id:"handwash", name:"Hand Wash", pack:"250 ml", price:85, mrp:99, rx:false, image:"", wiki:"Hand washing"},
]);

// Baby Care ke items. Naya item: ek poori { ... }, line copy karke badlein.
// id har item ka alag hona chahiye. price = bechne ka rate, mrp = MRP. rx: true = parchi zaroori.
// image: khud ki photo repository mein upload karein aur likhein image:"naam.jpg"
// image khali ho to wiki wale Wikipedia page ki photo apne aap aati hai.
addCategory({key:"baby", page:"baby-care", name:"Baby Care", icon:"child_care", wiki:"Infant", image:""}, [
  {id:"diaper", name:"Baby Diapers (M)", pack:"40 pcs", price:549, mrp:699, rx:false, image:"", wiki:"Diaper"},
  {id:"wipes", name:"Baby Wipes", pack:"72 pcs", price:129, mrp:160, rx:false, image:"", wiki:"Wet wipe"},
  {id:"bottle", name:"Feeding Bottle", pack:"250 ml", price:225, mrp:275, rx:false, image:"", wiki:"Baby bottle"},
]);

// Devices ke items. Naya item: ek poori { ... }, line copy karke badlein.
// id har item ka alag hona chahiye. price = bechne ka rate, mrp = MRP. rx: true = parchi zaroori.
// image: khud ki photo repository mein upload karein aur likhein image:"naam.jpg"
// image khali ho to wiki wale Wikipedia page ki photo apne aap aati hai.
addCategory({key:"dev", page:"devices", name:"Devices", icon:"monitor_heart", wiki:"Stethoscope", image:""}, [
  {id:"thermo", name:"Digital Thermometer", pack:"1 unit", price:199, mrp:275, rx:false, image:"https://commons.wikimedia.org/wiki/Special:FilePath/Fieberthermometer_BW_2.JPG?width=400", wiki:"Medical thermometer"},
  {id:"bp", name:"BP Monitor", pack:"1 unit", price:1299, mrp:1799, rx:false, image:"https://commons.wikimedia.org/wiki/Special:FilePath/2020_Sfigmomanometr_elektroniczny.jpg?width=400", wiki:"Sphygmomanometer"},
  {id:"strips", name:"Glucose Test Strips", pack:"50 strips", price:649, mrp:799, rx:false, image:"", wiki:"Blood glucose monitoring"},
]);

// First Aid ke items. Naya item: ek poori { ... }, line copy karke badlein.
// id har item ka alag hona chahiye. price = bechne ka rate, mrp = MRP. rx: true = parchi zaroori.
// image: khud ki photo repository mein upload karein aur likhein image:"naam.jpg"
// image khali ho to wiki wale Wikipedia page ki photo apne aap aati hai.
addCategory({key:"aid", page:"first-aid", name:"First Aid", icon:"healing", wiki:"First aid kit", image:""}, [
  {id:"bandage", name:"Bandage Pack", pack:"20 strips", price:45, mrp:55, rx:false, image:"", wiki:"Adhesive bandage"},
  {id:"mask", name:"Face Mask", pack:"50 pcs", price:149, mrp:250, rx:false, image:"", wiki:"Surgical mask"},
]);

// Lab tests ki list. price khali ("") rahe to rate nahi dikhega.
const LABS = [
  {name:"Complete Blood Count (CBC)", price:""},
  {name:"Blood Sugar (Fasting)", price:""},
  {name:"Thyroid Profile", price:""},
  {name:"Lipid Profile", price:""},
  {name:"Liver Function Test", price:""}
];

// Doctor categories. Asli doctor ka naam/photo unki ijazat se hi daalein.
const DOCS = [
  {name:"General Physician", about:"Bukhar, sardi, pet dard", image:"", wiki:"Stethoscope"},
  {name:"Child Specialist", about:"Bachchon ki sehat", image:"", wiki:"Pediatrics"},
  {name:"Skin Specialist", about:"Twacha aur baal", image:"", wiki:"Dermatology"},
  {name:"Diabetes Specialist", about:"Sugar ki dekhbhal", image:"", wiki:"Glucose meter"}
];

/* =====================================================
   PART 2: WEBSITE KA CODE (ise badalne ki zaroorat nahi)
   ===================================================== */
const $=id=>document.getElementById(id);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let cart=load("ms_cart",{}),fav=load("ms_fav",[]),pin=load("ms_pin",""),shots=load("ms_img",{});
let PAGE="index";
for(const id in cart) if(!P.some(p=>p.id===id)) delete cart[id];

/* ---------- common header / footer ---------- */
const links=l=>l.map(n=>`<a href="#${n[0]}" class="${n[0]===PAGE?"on":""}">${n[1]}</a>`).join("");
const NAV=[["index","Home"],["products","Sabhi Products"],...CATS.map(c=>[c.page,c.name]),["prescription","Prescription"],["lab-tests","Lab Tests"],["doctor","Doctor"],["help","Help"],["contact","Map"]];
document.body.insertAdjacentHTML("afterbegin",`<header><div class="wrap top">
<button class="hbtn" id="menuBtn" aria-label="Menu" aria-expanded="false"><span class="ms">menu</span></button>
<a href="#index" class="logo"><b><span class="ms">local_pharmacy</span></b>Medical Store</a>
<form class="search" id="searchForm"><span class="ms">search</span><input id="search" name="q" type="search" placeholder="Dawai ya product search karein..." aria-label="Search"></form>
<button class="hbtn" id="pinBtn"><span class="ms">location_on</span><span class="t" id="pinText">${/^\d{6}$/.test(pin)?pin:"Pincode dalein"}</span></button>
<button class="hbtn" id="themeBtn" aria-label="Dark mode"><span class="ms">dark_mode</span></button>
<a class="hbtn" href="#cart" aria-label="Cart"><span class="ms">shopping_cart</span><span class="t">Cart</span><span class="badge" id="count">0</span></a>
</div><nav><div class="wrap"><button id="megaBtn" aria-expanded="false">Shop by Category <span class="ms">expand_more</span></button>${links(NAV)}</div></nav>
<div class="mega" id="mega"><div class="wrap">${CATS.map(c=>`<div><a class="mh" href="#${c.page}"><span class="ms">${c.icon}</span>${c.name}</a>${P.filter(p=>p.cat===c.key).slice(0,6).map(p=>`<a href="#${c.page}">${p.name}</a>`).join("")}</div>`).join("")}</div></div></header>
<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer" aria-label="Menu"><div class="dh"><b>Medical Store Menu</b><button class="hbtn" id="closeBtn" aria-label="Band karein"><span class="ms">close</span></button></div><div class="side">${links(NAV)}<button id="pinBtn2"><span class="ms">location_on</span>Pincode badlein</button></div></aside>`);
$("page").insertAdjacentHTML("afterend",`<footer><div class="wrap">
<div><h4>Medical Store</h4><p>Yahan di gayi jaankari doctor ki salah ka vikalp nahi hai. Photos sirf samjhane ke liye hain.</p></div>
<div><h4>Links</h4><a href="#products">Products</a><a href="#prescription">Prescription</a><a href="#contact">Sampark aur Map</a><a href="#credits">Photo Credits</a></div>
<div><h4>Sampark</h4><a href="tel:${STORE.phone}">${STORE.phone}</a><a href="https://wa.me/${STORE.whatsapp}" target="_blank" rel="noopener">WhatsApp par baat karein</a><p>Emergency mein <a href="tel:112" style="display:inline;text-decoration:underline">112</a> par call karein.</p></div>
</div></footer>
<div class="bottom"><a href="#index"><span class="ms">home</span>Home</a><a href="#products"><span class="ms">grid_view</span>Products</a><a href="#prescription"><span class="ms">upload_file</span>Parchi</a><a href="#contact"><span class="ms">location_on</span>Map</a><a href="#cart"><span class="ms">shopping_cart</span>Cart</a></div>
<div class="fab" id="fab"><div class="fab-items">
<a href="https://wa.me/${STORE.whatsapp}" target="_blank" rel="noopener"><span class="ms">chat</span>WhatsApp</a>
<a href="tel:${STORE.phone}"><span class="ms">call</span>Call karein</a>
<button id="upBtn"><span class="ms">arrow_upward</span>Upar jaayein</button></div>
<button class="fab-main" id="fabBtn" aria-label="Quick menu" aria-expanded="false"><span class="ms">add</span></button></div>
<div class="toast" id="toast" role="status"></div>`);

/* ---------- photos ---------- */
const photo=(item,icon,alt)=>`<span class="ph"><span class="ms">${icon}</span><img ${item.image?`src="${item.image}"`:`data-wiki="${item.wiki||""}"`} alt="${alt}"></span>`;
document.addEventListener("load",e=>{if(e.target.tagName==="IMG")e.target.classList.add("ok")},true);
document.addEventListener("error",e=>{if(e.target.tagName==="IMG")e.target.remove()},true);
const asked={};
function wikiImage(title){
  if(shots[title])return Promise.resolve(shots[title]);
  return asked[title]??=fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(title.replace(/ /g,"_")))
    .then(r=>r.ok?r.json():null).then(j=>{
      const s=j?.thumbnail?.source;
      if(!s||/\.svg/i.test(s))return null;   // chemical diagram ko photo nahi maante
      shots[title]=s;save("ms_img",shots);return s;
    }).catch(()=>null);
}
function hydrate(){
  document.querySelectorAll("img[data-wiki]:not([src])").forEach(i=>{
    if(!i.dataset.wiki)return i.remove();
    wikiImage(i.dataset.wiki).then(s=>{if(s)i.src=s;else i.remove()});
  });
}

/* ---------- helpers ---------- */
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.x);toast.x=setTimeout(()=>t.classList.remove("show"),2500)}
const wa=msg=>window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
const off=p=>p.mrp>p.price?Math.round((1-p.price/p.mrp)*100):0;
const qtyHTML=id=>`<div class="qty"><button data-dec="${id}" aria-label="Kam karein">−</button><b>${cart[id]}</b><button data-add="${id}" aria-label="Badhayein">+</button></div>`;
const count=()=>$("count").textContent=Object.values(cart).reduce((a,b)=>a+b,0);
const head=t=>`<nav class="crumb" aria-label="Breadcrumb"><a href="#index">Home</a><span>›</span>${CATS.some(c=>c.name===t)?'<a href="#products">Products</a><span>›</span>':""}<span aria-current="page">${t}</span></nav><h2 style="margin-top:6px">${t}</h2>`;
const catCards=()=>`<div class="cats">${CATS.map(c=>`<a class="cat" href="#${c.page}">${photo(c,c.icon,c.name)}${c.name}</a>`).join("")}</div>`;
const card=p=>{const c=CATS.find(x=>x.key===p.cat);return `<article class="card">${photo(p,c.icon,p.name)}
<button class="heart ${fav.includes(p.id)?"on":""}" data-fav="${p.id}" aria-label="Pasand"><span class="ms">favorite</span></button>
<h3>${p.name}</h3><span class="muted">${p.pack}</span>${p.rx?'<span class="rx">Prescription zaroori</span>':""}
<div class="price">₹${p.price}${off(p)?`<s>₹${p.mrp}</s><em>${off(p)}% off</em>`:""}</div>
<div data-slot="${p.id}" style="margin-top:auto;display:grid">${buy(p.id)}</div></article>`};
const buy=id=>cart[id]?qtyHTML(id):`<button class="btn" data-add="${id}">Add to Cart</button>`;

/* ---------- pages ---------- */
function listPage(all,title,tabs){
  let tab="all",page=1;const PER=STORE.perPage||8;
  $("page").innerHTML=head(title)+(tabs?`<div class="tabs" role="tablist">${[{key:"all",name:"Sabhi"},...CATS].map(c=>`<button role="tab" data-tab="${c.key}">${c.name}</button>`).join("")}</div>`:"")+
  `<div class="bar"><span class="muted" id="found"></span><select id="sort" aria-label="Sort"><option value="">Sort: Default</option><option value="low">Price: kam se zyada</option><option value="high">Price: zyada se kam</option><option value="off">Zyada discount</option><option value="fav">Sirf pasandida</option></select></div><div class="grid" id="grid"></div><div class="pager" id="pager"></div>`;
  const draw=()=>{
    const s=$("sort").value;let l=all.filter(p=>(tab==="all"||p.cat===tab)&&(s!=="fav"||fav.includes(p.id)));
    if(s==="low")l.sort((a,b)=>a.price-b.price);
    if(s==="high")l.sort((a,b)=>b.price-a.price);
    if(s==="off")l.sort((a,b)=>off(b)-off(a));
    const pages=Math.max(1,Math.ceil(l.length/PER));page=Math.min(page,pages);
    $("found").textContent=`${l.length} items`;
    $("grid").innerHTML=l.slice((page-1)*PER,page*PER).map(card).join("")||'<p class="muted">Kuch nahi mila. <a href="#prescription">Parchi bhejein</a>.</p>';
    const btn=(n,t,dis,label)=>`<button data-pg="${n}" ${dis?"disabled":""} class="${t===page?"on":""}" aria-label="${label||"Page "+t}">${t}</button>`;
    $("pager").innerHTML=pages>1?btn(page-1,"‹",page===1,"Pichla page")+Array.from({length:pages},(_,i)=>btn(i+1,i+1)).join("")+btn(page+1,"›",page===pages,"Agla page"):"";
    document.querySelectorAll("[data-tab]").forEach(b=>{b.classList.toggle("on",b.dataset.tab===tab);b.setAttribute("aria-selected",b.dataset.tab===tab)});
    hydrate();
  };
  $("sort").onchange=()=>{page=1;draw()};
  $("page").onclick=e=>{const b=e.target.closest("[data-tab],[data-pg]");if(!b)return;
    if(b.dataset.tab){tab=b.dataset.tab;page=1;draw()}
    else{page=+b.dataset.pg;draw();if($("found").getBoundingClientRect().top<0)$("found").scrollIntoView()}};
  draw();
}
let step=1;const info={name:"",phone:"",addr:""};
const esc=s=>s.replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
function cartPage(){
  const items=P.filter(p=>cart[p.id]);
  if(!items.length){step=1;$("page").innerHTML=head("Aapka Cart")+'<p class="muted">Cart khali hai.</p><br><a class="btn" href="#products">Products dekhein</a>';return}
  const sub=items.reduce((s,p)=>s+p.price*cart[p.id],0),del=sub>=STORE.freeAbove?0:STORE.delivery;
  const bill=`<div class="row"><span>Saaman</span><span>₹${sub}</span></div><div class="row"><span>Delivery</span><span>${del?"₹"+del:"Free"}</span></div><div class="row"><b>Total</b><b>₹${sub+del}</b></div>${items.some(p=>p.rx)?'<p class="rx">Order ke saath parchi ki photo WhatsApp par bhejein.</p>':""}`;
  const body=[
   ()=>items.map(p=>`<div class="row"><div><b>${p.name}</b><div class="muted">₹${p.price} × ${cart[p.id]}</div></div>${qtyHTML(p.id)}</div>`).join("")+bill+'<button class="btn full" id="next" style="margin-top:14px">Aage: Pata bharein</button>',
   ()=>`<form id="details"><input class="field" id="cName" placeholder="Aapka naam" value="${esc(info.name)}" required>
    <input class="field" id="cPhone" placeholder="10 digit mobile number" inputmode="numeric" pattern="[6-9][0-9]{9}" maxlength="10" value="${esc(info.phone)}" required>
    <textarea class="field" id="cAddr" placeholder="Poora pata aur pincode" rows="3" required>${esc(info.addr)}</textarea>
    <button class="btn full">Aage: Order check karein</button></form><button class="btn line full" data-step="1" style="margin-top:10px">Peeche</button>`,
   ()=>items.map(p=>`<div class="row"><span>${p.name} × ${cart[p.id]}</span><span>₹${p.price*cart[p.id]}</span></div>`).join("")+bill+
    `<p style="margin:12px 0"><b>${esc(info.name)}</b><br>${esc(info.phone)}<br>${esc(info.addr)}</p><button class="btn o full" id="send">WhatsApp par order bhejein</button><button class="btn line full" data-step="2" style="margin-top:10px">Peeche</button>`
  ];
  $("page").innerHTML=head("Aapka Cart")+`<div class="cartwrap"><ol class="steps">${["Cart","Pata","Order bhejein"].map((t,i)=>`<li class="${i+1===step?"on":i+1<step?"done":""}"><b>${i+1}</b>${t}</li>`).join("")}</ol><div class="box">${body[step-1]()}</div></div>`;
  const go=n=>{step=n;cartPage();scrollTo(0,0)};
  document.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>go(+b.dataset.step));
  if(step===1)$("next").onclick=()=>go(2);
  if(step===2){
    const keep=()=>{info.name=$("cName").value;info.phone=$("cPhone").value;info.addr=$("cAddr").value};
    $("details").oninput=keep;$("details").onsubmit=e=>{e.preventDefault();keep();go(3)};
  }
  if(step===3)$("send").onclick=()=>{
    const lines=items.map(p=>`• ${p.name} (${p.pack}) x ${cart[p.id]} = ₹${p.price*cart[p.id]}`).join("\n");
    wa(`Naya Order\n${lines}\nDelivery: ₹${del}\nTotal: ₹${sub+del}\n\nNaam: ${info.name}\nMobile: ${info.phone}\nPata: ${info.addr}`);
    toast("WhatsApp mein Send dabakar order bhejein");
  };
}
const R={
  index(){$("page").innerHTML=`<div class="hero"><div><h1>Dawai aur health saaman,<br>ghar baithe order karein</h1><p>Product chunein aur WhatsApp par order bhej dein.</p><a class="btn o" href="#products">Shopping shuru karein <span class="ms">arrow_forward</span></a></div>${photo({image:STORE.image,wiki:"Pharmacy"},"storefront","Medical store")}</div>
    <div class="quick">${[["prescription","upload_file","Prescription","Parchi bhejein"],["lab-tests","science","Lab Test","Booking enquiry"],["doctor","stethoscope","Doctor","Appointment enquiry"],["contact","location_on","Map","Dukaan ka raasta"]].map(q=>`<a class="q" href="#${q[0]}"><span class="ms">${q[1]}</span><div>${q[2]}<small>${q[3]}</small></div></a>`).join("")}</div>
    <h2>Category se kharidein</h2>${catCards()}<h2>Kuch products</h2><div class="grid">${CATS.map(c=>P.find(p=>p.cat===c.key)).filter(Boolean).map(card).join("")}</div>`},
  products(){const q=query.trim();
    listPage(P.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())),q?"Search results":"Sabhi Products",true)},
  prescription(){$("page").innerHTML=head("Prescription se order")+`<div class="box cartwrap">${photo({wiki:"Medical prescription"},"prescriptions","Prescription")}<p class="muted">Parchi ki photo chunein, phir WhatsApp khulne par wahi photo chat mein attach karein.</p><input type="file" id="rxFile" accept="image/*,.pdf" class="field" style="margin-top:12px"><button class="btn" id="rxSend"><span class="ms">send</span>WhatsApp par bhejein</button></div>`;
    $("rxSend").onclick=()=>$("rxFile").files[0]?wa("Namaste, mujhe is prescription ki dawai chahiye. Photo attach kar raha/rahi hoon."):toast("Pehle parchi ki photo chunein")},
  "lab-tests"(){$("page").innerHTML=head("Lab Tests")+`<div class="box">${photo({wiki:"Medical laboratory"},"science","Lab")}${LABS.map(l=>`<div class="row"><span>${l.name}${l.price?" - ₹"+l.price:""}</span><button class="btn line" data-msg="Namaste, mujhe ${l.name} test book karna hai.">Book</button></div>`).join("")}</div>`},
  doctor(){$("page").innerHTML=head("Doctor Consult")+`<div class="two">${DOCS.map(d=>`<div class="box">${photo(d,"stethoscope",d.name)}<h3>${d.name}</h3><p class="muted">${d.about}</p><button class="btn line" data-msg="Namaste, mujhe ${d.name} se appointment chahiye.">Enquiry karein</button></div>`).join("")}</div>`},
  cart:cartPage,
  help(){$("page").innerHTML=head("Help")+[["Order kaise karein?","Product cart mein daalein, Cart page kholein, naam aur pata bharein, phir WhatsApp par order bhejein. Store ke confirm karne par order pakka hoga."],["Payment kaise hoga?","Website par koi payment nahi li jaati. Store se delivery par ya UPI se tay karein."],["Parchi wali dawai ka kya?","Jin par Prescription zaroori likha hai, unke liye doctor ki valid parchi dikhani hogi."]].map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")},
  contact(){const q=STORE.mapQuery||STORE.address,e=encodeURIComponent(q||"India");
    $("page").innerHTML=head("Sampark aur Map")+`<div class="box"><p>${STORE.address||"Dukaan ka pata jald joda jayega."}</p><p>Phone: <a href="tel:${STORE.phone}">${STORE.phone}</a></p>
    <a class="btn" href="https://wa.me/${STORE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a> ${q?`<a class="btn o" href="https://www.google.com/maps/dir/?api=1&destination=${e}" target="_blank" rel="noopener">Raasta dekhein</a>`:""}</div>
    <iframe class="map" title="Google Map" loading="lazy" src="https://maps.google.com/maps?q=${e}&z=${q?16:4}&output=embed"></iframe>`},
  credits(){$("page").innerHTML=head("Photo Credits")+'<p class="muted">Photos Wikipedia / Wikimedia Commons se hain. Lekhak aur license har photo ke link par diya hai.</p><div class="box" id="cr"></div>';
    const all=[...P,...CATS,...DOCS,...["Pharmacy","Medical prescription","Medical laboratory"].map(w=>({wiki:w,name:w}))],seen=new Set();
    all.forEach(async i=>{const s=i.image||(i.wiki&&await wikiImage(i.wiki));if(!$("cr")||!s||!/^https/.test(s)||seen.has(s))return;seen.add(s);
      const part=s.split("?")[0].split("/"),file=part[part.indexOf("thumb")>-1?part.length-2:part.length-1],host=s.includes("/wikipedia/en/")?"en.wikipedia.org":"commons.wikimedia.org";
      if(!/wiki[mp]edia\.org/.test(s))return;
      $("cr").insertAdjacentHTML("beforeend",`<div class="row"><span>${i.name}</span><a href="https://${host}/wiki/File:${file}" target="_blank" rel="noopener">Source aur license</a></div>`)})}
};
/* ---------- router: har page alag, sab ek hi file mein ---------- */
let query="";
function render(){
  const [name,q]=location.hash.slice(1).split("?q=");
  const cat=CATS.find(c=>c.page===name);
  PAGE=cat||R[name]?name:"index";
  try{query=decodeURIComponent(q||"")}catch(e){query=""}
  $("search").value=query;step=1;
  const m=$("page");m.onclick=null;m.className="wrap page";
  if(cat)listPage(P.filter(p=>p.cat===cat.key),cat.name);else R[PAGE]();
  if(PAGE!=="index"&&PAGE!=="cart"){
    m.classList.add("with-side");
    const body=document.createElement("div");body.id="content";body.append(...m.childNodes);
    m.innerHTML=`<aside class="sidebar" aria-label="Sidebar"><h4>Menu</h4>${links(NAV)}</aside>`;m.append(body);
  }
  document.querySelectorAll("nav .wrap a,.side a,.sidebar a").forEach(l=>l.classList.toggle("on",l.getAttribute("href")==="#"+PAGE));
  document.title=(NAV.find(n=>n[0]===PAGE)?.[1]||(PAGE==="cart"?"Cart":"Photo Credits"))+" - Medical Store";
  hydrate();count();
}

/* ---------- menus ---------- */
const menu=open=>{$("drawer").classList.toggle("show",open);$("overlay").classList.toggle("show",open);$("menuBtn").setAttribute("aria-expanded",open);document.body.style.overflow=open?"hidden":""};
const toggle=(box,btn,open)=>{$(box).classList.toggle("show",open);$(btn).setAttribute("aria-expanded",$(box).classList.contains("show"))};
$("menuBtn").onclick=()=>{toggle("mega","megaBtn",false);menu(true)};
$("closeBtn").onclick=$("overlay").onclick=()=>menu(false);
$("megaBtn").onclick=()=>toggle("mega","megaBtn");
$("fabBtn").onclick=()=>toggle("fab","fabBtn");
$("upBtn").onclick=()=>{toggle("fab","fabBtn",false);scrollTo({top:0,behavior:"smooth"})};
$("pinBtn2").onclick=()=>{menu(false);$("pinBtn").click()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){menu(false);toggle("mega","megaBtn",false);toggle("fab","fabBtn",false)}});
document.addEventListener("click",e=>{
  if(!e.target.closest("#mega,#megaBtn"))toggle("mega","megaBtn",false);
  if(!e.target.closest("#fab"))toggle("fab","fabBtn",false);
});

/* ---------- clicks: page scroll nahi hoti ---------- */
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  const id=d.add||d.dec;
  if(id){
    cart[id]=(cart[id]||0)+(d.add?1:-1);if(cart[id]<=0)delete cart[id];
    save("ms_cart",cart);count();
    if(PAGE==="cart")cartPage();else document.querySelectorAll(`[data-slot="${id}"]`).forEach(s=>s.innerHTML=buy(id));
    if(d.add&&cart[id]===1)toast("Cart mein add ho gaya");
  }else if(d.fav){
    fav=fav.includes(d.fav)?fav.filter(x=>x!==d.fav):[...fav,d.fav];save("ms_fav",fav);b.classList.toggle("on");
  }else if(d.msg)wa(d.msg);
});
$("pinBtn").onclick=()=>{const v=prompt("Apna 6 digit pincode likhein:",pin);if(v===null)return;if(/^[1-9]\d{5}$/.test(v)){pin=v;save("ms_pin",v);$("pinText").textContent=v;toast("Pincode save ho gaya")}else toast("Sahi 6 digit pincode likhein")};
$("themeBtn").onclick=()=>save("ms_dark",document.body.classList.toggle("dark"));
if(load("ms_dark",false))document.body.classList.add("dark");

/* ---------- page badalna ---------- */
$("searchForm").onsubmit=e=>{e.preventDefault();const h="#products?q="+encodeURIComponent($("search").value);location.hash===h?render():location.hash=h};
window.addEventListener("hashchange",()=>{menu(false);toggle("mega","megaBtn",false);toggle("fab","fabBtn",false);render();scrollTo({top:0,behavior:"instant"})});
render();
