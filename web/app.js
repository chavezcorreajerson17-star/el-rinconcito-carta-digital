"use strict";
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
let active="carta", activeGroup="Criollos";
const search=$("#search"), groups=$("#groups"), list=$("#menu-list"), heading=$("#menu-heading"), count=$("#count"), source=$("#source-link");
const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const format=p=>"S/ "+Number(p).toLocaleString("es-PE",{minimumFractionDigits:Number.isInteger(p)?0:2,maximumFractionDigits:2});
function el(tag,text,cl){const n=document.createElement(tag);if(text)n.textContent=text;if(cl)n.className=cl;return n}
function renderGroup(label,items){
 const section=el("section","","menu-group"); section.append(el("h4",label));const grid=el("div","","dish-grid");
 items.forEach(([name,price,desc])=>{const item=el("article","","dish"), info=el("div");info.append(el("h5",name));if(desc) info.append(el("p",desc));item.append(info,el("span",format(price),"price"));grid.append(item)});section.append(grid);list.append(section)
}
function render(){
 const query=normalize(search.value);list.replaceChildren();groups.replaceChildren();
 const cat=menu[active];$("#menu-panel").setAttribute("aria-labelledby","tab-"+active);
 $$(".category-tab").forEach(b=>{b.setAttribute("aria-selected",String(b.dataset.category===active)); b.tabIndex=b.dataset.category===active?0:-1});
 if(query){
  heading.textContent="Resultados de búsqueda";source.href="https://el-rinconcito-carta.onrender.com/";source.textContent="Ver carta original";
  let n=0;Object.values(menu).forEach(c=>Object.entries(c.groups).forEach(([group,items])=>{const matches=items.filter(([name,p,desc])=>normalize([name,desc,group,c.name].filter(Boolean).join(" ")).includes(query));if(matches.length){n+=matches.length;renderGroup(c.name+" · "+group,matches)}}));
  count.textContent=n+" "+(n===1?"plato encontrado":"platos encontrados");
  if(!n){const empty=el("div","","empty-state");empty.append(el("p","No encontramos platos con esa búsqueda."));const clear=el("button","Ver todas las opciones");clear.onclick=()=>{search.value="";render();search.focus()};empty.append(clear);list.append(empty)}return
 }
 heading.textContent=cat.name;source.href="https://el-rinconcito-carta.onrender.com/"+cat.link;source.textContent="Ver carta original";
 const choices=["Todas",...Object.keys(cat.groups)];choices.forEach(g=>{const b=el("button",g,"group-btn");b.type="button";b.setAttribute("aria-pressed",String(activeGroup===g));b.onclick=()=>{activeGroup=g;render()};groups.append(b)});
 const selected=Object.entries(cat.groups).filter(([g])=>activeGroup==="Todas"||g===activeGroup);let n=0;selected.forEach(([g,items])=>{n+=items.length;renderGroup(g,items)});count.textContent=n+" "+(n===1?"opción":"opciones")
}
$$(".category-tab").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.category;activeGroup=Object.keys(menu[active].groups)[0];search.value="";render()}));
$("#category-tabs").addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const buttons=$$(".category-tab");let i=buttons.indexOf(document.activeElement);i=e.key==="Home"?0:e.key==="End"?buttons.length-1:(i+(e.key==="ArrowRight"?1:-1)+buttons.length)%buttons.length;buttons[i].click();buttons[i].focus()});
search.addEventListener("input",render);render();
const toggle=$(".nav-toggle"),nav=$("#mobile-nav");
toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!open));toggle.setAttribute("aria-label",open?"Abrir navegación":"Cerrar navegación");nav.hidden=open});
$$(".mobile-nav a").forEach(a=>a.addEventListener("click",()=>{toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Abrir navegación");nav.hidden=true}));
const lightbox=$("#lightbox"), lightImg=$("#lightbox-image"),lightCaption=$("#lightbox-caption");
$$(".gallery-photo").forEach(b=>b.addEventListener("click",()=>{lightImg.src=b.dataset.image;lightImg.alt=b.dataset.caption;lightCaption.textContent=b.dataset.caption;lightbox.showModal()}));
$(".close-lightbox").addEventListener("click",()=>lightbox.close());
lightbox.addEventListener("click",e=>{if(e.target===lightbox) lightbox.close()});
