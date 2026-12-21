{
const ukFlag='<svg class="flag" viewBox="0 0 60 30" aria-hidden="true"><use href="#uj"/></svg>';
const ieFlag='<svg class="flag" viewBox="0 0 60 30" aria-hidden="true"><rect width="20" height="30" fill="#169B62"/><rect x="20" width="20" height="30" fill="#fff"/><rect x="40" width="20" height="30" fill="#FF883E"/></svg>';
const star=(cx,cy,r,n)=>{let p=[];for(let i=0;i<n*2;i++){const a=Math.PI*i/n-Math.PI/2,q=i%2?r*.45:r;p.push((cx+q*Math.cos(a)).toFixed(2)+","+(cy+q*Math.sin(a)).toFixed(2))}return `<polygon points="${p.join(" ")}" fill="#fff"/>`};
const auFlag=`<svg class="flag" viewBox="0 0 60 30" aria-hidden="true"><rect width="60" height="30" fill="#012169"/><svg width="30" height="15" viewBox="0 0 60 30"><use href="#uj"/></svg>${star(15,22.5,4.2,7)}${star(45,25.5,2.6,7)}${star(37.5,14,2.6,7)}${star(45,4.5,2.6,7)}${star(51.5,11.5,2.6,7)}${star(48,17,1.4,5)}</svg>`;

// Products › For adults › Features. A country can override this with its own adultFeatures list (UK does).
const adultFeatures=["Scheduling & rostering","Digital care plans","Medication management","HR toolkit","Invoicing & payroll","Compliance & audits"];

const C={
  uk:{name:"United Kingdom",code:"UK",flag:ukFlag,
    adults:["Home care","Reablement","Complex care","Supported living & disability","Live-in care","Local authorities","Care homes"],
    kids:["Children’s homes","Supported accommodation (16+)","Fostering & adoption","Local authorities","Independent providers","Multi-home groups"],
    inspect:"Ofsted inspections",
    adultFeatures:["Care planning","Scheduling & rostering","Digital care plans","eMAR & medication","HR toolkit","Invoicing & payroll","Compliance & audits","Carer mobile app & family portal","CQC assessment module"]},
  ie:{name:"Ireland",code:"IE",flag:ieFlag,
    platformLabel:"Our care platform", // top-nav label for the single care dropdown (Ireland and Australia)
    adults:["Home care","Home support","Complex care","Disability services","Live-in care","HSE-funded services","Care homes"],
    kids:["Children’s residential centres","Foster care","Aftercare","Independent providers","Multi-home groups"],
    inspect:"HIQA inspection preparation",
    noKidsProducts:1, // no children's products sold in Ireland
    noKidsSolutions:1},
  au:{name:"Australia",code:"AU",flag:auFlag,
    platformLabel:"Our care platform",
    adults:["Aged care & disability","Home care & Support at Home","CHSP providers","Disability & NDIS","Complex care","Aged care","Community services","Care homes"],
    kids:["Residential out-of-home care","Foster & kinship care","Leaving care","Independent providers","Multi-home groups"],
    inspect:"Audit & accreditation preparation",
    noKidsProducts:1, // no children's products sold in Australia
    noKidsSolutions:1,
    adultFeatures:["Rostering","Digital care plans","Medication management","HR toolkit","Invoicing & payroll","Compliance & audits"]}
};

// Line icons (24×24, square caps) used in the Products menu
const I={
  cms:"M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z",
  essentials:"M3 7l9-4l9 4v10l-9 4l-9-4zM3 7l9 4l9-4M12 11v10",
  lief:"M5 2h10l4 4v16H5zM15 2v4h4M8 11h8M8 15h8M8 19h5",
  trix:"M3 6h2M8 6h13M3 12h2M8 12h13M3 18h2M8 18h13",
  recruit:"M9 11a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M19 8v6M16 11h6",
  learn:"M12 4L2 9l10 5l10-5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
  insights:"M5 20V11M11 20V5M17 20v-7M2 20h20"
};
// ROOT: the way back to the site root from this page ("" on the home page, "../" on a product page, "../../" on a product subpage), set by data-root on <html>
const ROOT=document.documentElement.dataset.root||"";
// Product pages: menu items with these names link to their folder (Tri.x appears under both Adult care and Children’s care; both go to trix/). Everything else stays "#".
const PAGES={"OneTouch CMS":"cms/","Tri.x":"trix/","Lief":"lief/"};
const pageFor=t=>PAGES[t]?ROOT+PAGES[t]:"#";
const ico=k=>`<svg class="icb" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const item=x=>{const sm=x.d?`<small>${x.d}</small>`:"";
  return x.i?`<span class="ib${x.mod?" ib-m":""}${x.i==="lief"?" ib-lief":""}">${ico(x.i)}</span><span class="tx">${x.t}${sm}</span>`:x.t+sm};
const L=a=>a.map(x=>typeof x==="string"?`<li><a href="${pageFor(x)}">${x}</a></li>`:x.h?`<li class="lh">${x.h}</li>`:`<li><a href="${pageFor(x.t)}" class="${[x.big?"big":"",x.i?"ia":""].join(" ").trim()}">${item(x)}</a></li>`).join("");
// Prototype notes: a "?" next to a dropdown column heading (or the top-nav Pricing link) explains the thinking behind that section (shown on hover, focus or click). Matched by heading text, in every dropdown and country. Desktop dropdowns only: hidden in the mobile menu (styles.css).
const TIPS={
  "Platform":"This is a breakdown and hierarchy of your products and modules. It should illustrate that modules sit within the OneTouch CMS, and Tri.x sits as a standalone product.",
  "Who we work with":"This is the industry vertical identification route. Here we list all of the different business types that you work with.",
  "How we help":"These are benefit-led needs or requirements.",
  "Products":"These are the products for children’s care. Lief and Tri.x each sit as standalone products, so neither is shown inside the other.",
  "Pricing":"We recommend one global pricing page in the top nav, which will route people to the right product-level pricing. We’ll reflect the different approaches for adult and children’s care in the content."};
let tipN=0;
const tip=h=>{if(!TIPS[h])return"";const id="tip-"+(++tipN);return `<span class="tip"><button type="button" class="tip-btn" aria-label="Why ${h} is structured this way" aria-describedby="${id}">?</button><span class="tip-tx" role="tooltip" id="${id}">${TIPS[h]}</span></span>`};
const head=h=>`<h3>${h}${tip(h)}</h3>`;
const col=(h,a,cls)=>`<div class="col${cls?" "+cls:""}">${h?head(h):""}<ul>${L(a)}</ul></div>`;
// Product list (Platform / Products): full-width rows with icons and lines between.
// x.main: main products (OneTouch CMS, Lief, Tri.x) get bigger text and icons; x.line: "faint" or "strong" line above the row (default faint)
const prow=x=>`<li class="pl${x.main?" pl-big":""}${x.line==="strong"?" pl-strong":""}"><a href="${pageFor(x.t)}"><span class="ib${x.mod?" ib-m":""}${x.i==="lief"?" ib-lief":""}">${ico(x.i)}</span><span class="tx"><b>${x.t}</b>${x.d?`<small>${x.d}</small>`:""}</span></a></li>`;
const plist=(h,items)=>`<div class="col plat">${head(h)}<ul class="plist">${items.map(prow).join("")}</ul></div>`;
const feat=(t,s)=>`<a class="feat" href="#"><i></i><div><b>${t}</b><span>${s}</span></div></a>`;
// Vertical audience tabs (For adults / For children) on the left of a dropdown; aud holds the chosen tab per dropdown
let aud={solutions:"adults"};
const chevR='<svg class="chev" aria-hidden="true"><use href="#chev"/></svg>';
const tabs=(mid,groups)=>{const on=groups.find(g=>g.id===aud[mid])||groups[0];
  return `<div class="trail" role="tablist" aria-orientation="vertical" aria-label="Audience">${groups.map(g=>`<button role="tab" data-tm="${mid}" data-tab="${g.id}" aria-selected="${g===on}" tabindex="${g===on?0:-1}"><span>${g.label}</span>${chevR}</button>`).join("")}</div><div class="tpane" role="tabpanel">${on.cols.join("")}</div>`};

const adultCore=[
  {t:"OneTouch CMS",d:"Care management platform",i:"cms",big:1},
  {t:"Tri.x",d:"Online procedures and guidance",i:"trix",big:1}];
const adultModules=[
  {t:"Recruit",d:"Find and onboard new staff with ease",i:"recruit",mod:1,big:1},
  {t:"Learn",d:"Help your team learn wherever they are",i:"learn",mod:1,big:1},
  {t:"Insights",d:"Turn your data into better care",i:"insights",mod:1,big:1}];
// Platform product list (UK Adult care; Ireland and Australia Our care platform): OneTouch CMS, the three modules, then Tri.x below a stronger line
const platform=[{...adultCore[0],main:1,d:"A single digital care ecosystem to manage every single operational need"},...adultModules,{...adultCore[1],main:1,line:"strong"}];
const companySize=["Start-ups","Small providers","Medium providers","Enterprise"]; // Solutions › By company size (all audiences, all countries)
const kidNeeds=c=>["Records & daily logs","Care & placement plans",c.inspect,"Policies & procedures","Legislation updates","Staff rotas"];
const adultNeeds=["Care planning","Rostering & scheduling","Recruitment","Training","Compliance & quality","Business insights"];

// Platform list, then Who we work with and How we help (UK Adult care; Ireland and Australia Our care platform)
const platformCols=c=>[
  plist("Platform",platform),
  col("Who we work with",c.adults,"hb"),
  col("How we help",adultNeeds,"hb")];

// A dropdown label can be text or a function of the country
const lbl=(m,c)=>typeof m.label==="function"?m.label(c):m.label;

const M=[
  // Who we help: no longer shown in any country (UK removed it; Ireland and Australia now use one care dropdown). Kept in case it comes back.
  {id:"solutions",label:"Who we help",show:()=>false,cls:c=>c.noKidsSolutions?"c4":"tb",cols:c=>c.noKidsSolutions?[
    col("By company size",companySize),
    col("By need",adultNeeds),
    col("By sector",c.adults)]:[
    tabs("solutions",[
      {id:"adults",label:"For adults",cols:[
        col("By company size",companySize),
        col("By need",adultNeeds),
        col("By sector",c.adults)]},
      {id:"children",label:"For children",cols:[
        col("By company size",companySize),
        col("By need",kidNeeds(c)),
        col("By sector",c.kids)]}])]},
  // Ireland and Australia: one care dropdown ("Home care" in Ireland, "Aged care & disability" in Australia) in place of Who we help and What we offer, laid out like UK Adult care
  {id:"platform",label:c=>c.platformLabel,show:c=>c.noKidsProducts,cls:"g10",cols:c=>platformCols(c)},
  // UK (trial, Dec 2026): "What we offer" split into two dropdowns, Adult care and Children’s care.
  // Both use "g10": all 12 grid columns; the product list takes 6, Who we work with and How we help 3 each
  // Platform: OneTouch CMS, the three modules (faint lines between), then a stronger line and Tri.x; then Who we work with and How we help
  {id:"adults",label:"Adult care",show:c=>!c.noKidsProducts,cls:"g10",cols:c=>platformCols(c)},
  {id:"children",label:"Children’s care",show:c=>!c.noKidsProducts,cls:"g10",cols:c=>[
    // Products: Lief, then a stronger line and Tri.x; then Who we work with and How we help, as in Adult care
    plist("Products",[{t:"Lief",d:"Children’s care records",i:"lief",main:1},{t:"Tri.x",d:"Online procedures and guidance",i:"trix",main:1,line:"strong"}]),
    col("Who we work with",c.kids,"hb"),
    col("How we help",kidNeeds(c),"hb")]},
  {id:"why",label:"Who we are",cls:"c4",cols:c=>[
    col("Our purpose",[
      {t:"Our mission",d:"Why we do what we do"},
      {t:"Meet our people",d:"The team of expert caregivers"}]),
    col("What we do",[
      {t:"Our connected platform",d:"Explore our care ecosystem"},
      {t:"AI in care",d:"Care expertise and advanced AI"},
      {t:"Security",d:"World-class trust and reliability"},
      {t:"Integrations hub",d:"Connect OneTouch with the tools you use"}]),
    col("Working with us",[
      {t:"Comparison & switching hub",d:"See how we compare, and how we handle your migration"},
      {t:"Customer stories",d:"See our successes with companies like yours"}]),
    feat("ROI calculator","See what OneTouch could save your organisation")]},
  {id:"resources",label:"Resources",cls:"c4",cols:c=>[
    col("Product resources",["Documentation","Product updates","Guides & toolkits"]),
    col("Industry resources",["Whitepapers","Events","Webinars","Blog"]),
    feat("Regulation & compliance hub","Regulatory updates for "+c.name)]}
];

let cc="uk",open=null,ccOpen=false,mobOpen=false,noAnim=false;
const $=id=>document.getElementById(id);
const chev='<svg class="chev" aria-hidden="true"><use href="#chev"/></svg>';

function render(){
  const c=C[cc];
  // Menus for this country: an entry with show(c) appears only where it returns true
  const MM=M.filter(m=>!m.show||m.show(c));
  if(open&&!MM.some(m=>m.id===open))open=null;
  $("menu").innerHTML=MM.map(m=>`<button id="mb-${m.id}" data-m="${m.id}" aria-expanded="${open===m.id}" aria-controls="p-${m.id}">${lbl(m,c)}${chev}</button>`).join("")+`<a href="#">Pricing</a>${tip("Pricing")}`; // the note sits just after the top-nav Pricing link (desktop only; the mobile menu has none)
  $("panels").innerHTML=MM.map(m=>`<div class="panel${open===m.id?" on":""}${noAnim?" na":""}" id="p-${m.id}"><div class="inner ${typeof m.cls==="function"?m.cls(c):m.cls}">${m.cols(c).join("")}</div></div>`).join("");
  $("ccbtn").innerHTML=`${c.flag}<span class="code">${c.code}</span>${chev}`;
  $("ccbtn").setAttribute("aria-expanded",ccOpen);
  $("cclist").className="cclist"+(ccOpen?" on":"");
  $("cclist").innerHTML=Object.entries(C).map(([k,v])=>`<button role="menuitem" data-c="${k}" aria-current="${k===cc}">${v.flag}<span>${v.name}</span><svg class="tick" viewBox="0 0 12 12"><path d="M1.5 6.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>`).join("");
  $("burger").setAttribute("aria-expanded",mobOpen);
  $("mob").className="mob"+(mobOpen?" on":"");
  $("mob").innerHTML=MM.map(m=>`<div><button data-m="${m.id}" aria-expanded="${open===m.id}">${lbl(m,c)}${chev}</button>${open===m.id?`<div class="inner">${m.cols(c).join("")}</div>`:""}</div>`).join("")+`<div><a href="#">Pricing</a></div>`;
  $("shade").className="shade"+(open&&!mobOpen?" on":"");
  // Footer: hide links not offered in the selected country (data-hide="ie au")
  document.querySelectorAll("[data-hide]").forEach(el=>{el.hidden=el.dataset.hide.split(" ").includes(cc)});
  // Footer: open the sitemap on the selected country
  const sm=$("sitemap-link");if(sm)sm.href=ROOT+"sitemap.html#"+cc;
}

const toggle=id=>{open=open===id?null:id;ccOpen=false;render()};
$("menu").addEventListener("click",e=>{const b=e.target.closest("button[data-m]");if(b){toggle(b.dataset.m);$("mb-"+b.dataset.m)?.focus()}});
$("mob").addEventListener("click",e=>{const b=e.target.closest("button[data-m]");if(b){toggle(b.dataset.m);$("mob").querySelector(`button[data-m="${b.dataset.m}"]`)?.focus()}
  const k=e.target.closest("button[data-c]");if(k){cc=k.dataset.c;render();$("mob").querySelector(`button[data-c="${cc}"]`)?.focus()}});
// Audience tabs (desktop panels and mobile menu): click to switch, Up/Down arrows to move between tabs
const pickTab=(root,mid,id)=>{aud[mid]=id;noAnim=true;render();noAnim=false;root.querySelector(`[data-tm="${mid}"][data-tab="${id}"]`)?.focus()};
["panels","mob"].forEach(r=>{
  $(r).addEventListener("click",e=>{const t=e.target.closest("button[data-tab]");if(t)pickTab($(r),t.dataset.tm,t.dataset.tab)});
  $(r).addEventListener("keydown",e=>{const t=e.target.closest("button[data-tab]");if(!t||!["ArrowUp","ArrowDown"].includes(e.key))return;
    e.preventDefault();const all=[...t.parentElement.querySelectorAll("button[data-tab]")],n=all[(all.indexOf(t)+(e.key==="ArrowDown"?1:all.length-1))%all.length];
    pickTab($(r),n.dataset.tm,n.dataset.tab)});
});
$("ccbtn").addEventListener("click",()=>{ccOpen=!ccOpen;open=null;render();if(ccOpen)$("cclist").querySelector('[aria-current="true"]')?.focus()});
$("cclist").addEventListener("click",e=>{const b=e.target.closest("button[data-c]");if(b){cc=b.dataset.c;ccOpen=false;render();$("ccbtn").focus()}});
$("burger").addEventListener("click",()=>{mobOpen=!mobOpen;ccOpen=false;if(!mobOpen)open=null;render()});
$("shade").addEventListener("click",()=>{open=null;render()});
document.addEventListener("click",e=>{if(!e.target.closest("header")&&(open||ccOpen)){open=null;ccOpen=false;render()}},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&(open||ccOpen)){const was=open;open=null;ccOpen=false;render();(was?$("mb-"+was):$("ccbtn"))?.focus()}});
document.addEventListener("click",e=>{if(e.target.closest('a[href="#"]'))e.preventDefault()});
render();
}

// Grid overlay: press G to show or hide the 12-column layout grid (ignored while typing in a field)
const gridov=document.createElement("div");gridov.className="gridov";gridov.setAttribute("aria-hidden","true");gridov.innerHTML="<i></i>".repeat(12);document.body.appendChild(gridov);
document.addEventListener("keydown",e=>{if(e.key.toLowerCase()!=="g"||e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.("input,textarea,select,[contenteditable]"))return;gridov.classList.toggle("on")});

// Opened from disk (file://), a link to a folder such as cms/ shows a file listing; go to the folder's index.html instead. Online the clean folder URL is kept.
if(location.protocol==="file:")document.addEventListener("click",e=>{const a=e.target.closest('a[href$="/"]');if(a&&!e.defaultPrevented){e.preventDefault();location.href=a.href+"index.html"}});

// Product pages: the sub-navigation (#features, #solutions, ...) swaps the section below the purple bar without leaving the page.
// The hash names the section; with no hash or an unknown one, the first section shows. Back and forward move between sections.
const ppanels=[...document.querySelectorAll("[data-panel]")];
if(ppanels.length){
  const showPanel=()=>{const h=location.hash.slice(1),id=ppanels.some(p=>p.dataset.panel===h)?h:ppanels[0].dataset.panel;
    ppanels.forEach(p=>p.hidden=p.dataset.panel!==id);
    document.querySelectorAll(".subnav a").forEach(a=>a.getAttribute("href")==="#"+id?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))};
  // Switching section while scrolled down the page: bring the new section's top up to just under the stuck bar
  const phero=document.querySelector(".phero");
  addEventListener("hashchange",()=>{showPanel();const heroEnd=phero?phero.getBoundingClientRect().bottom+scrollY:0;if(scrollY>heroEnd)scrollTo(0,heroEnd)});
  showPanel();
}
