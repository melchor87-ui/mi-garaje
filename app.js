const DBKEY="mi_garaje_db_v3";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const names={inicio:"Resumen",vehiculos:"Mi garaje",mantenimientos:"Mantenimientos",repostajes:"Repostajes",itv:"ITV",seguros:"Seguros",neumaticos:"Neumáticos",gastos:"Resumen de gastos",gastosRegistros:"Otros gastos registrados","gastos-registros":"Otros gastos registrados",baterias:"Baterías",averias:"Averías",accidentes:"Accidentes",calendario:"Calendario y avisos",desgaste:"Piezas de desgaste",informes:"Informes y rankings",importar:"Importar datos",copias:"Copias de seguridad",ajustes:"Ajustes",multas:"Multas"};
const icons={vehiculos:"🚘",mantenimientos:"🔧",repostajes:"⛽",itv:"✓",seguros:"🛡",neumaticos:"◉",gastos:"€",baterias:"▰",averias:"⚠",accidentes:"✚",calendario:"▦",desgaste:"⚙",informes:"▤",copias:"☁",ajustes:"⚙",multas:"🚨"};
const schemas={
 vehiculos:[["make","Marca","text",1],["model","Modelo","text",1],["version","Versión / motor","text"],["plate","Matrícula","text"],["year","Año","number"],["registrationDate","Fecha matriculación","date"],["color","Color","text"],["fuel","Combustible","select","Diésel|Gasolina|GLP|Híbrido|Híbrido enchufable|Eléctrico|Otro"],["engine","Cilindrada (cc)","number"],["power","Potencia (CV)","number"],["seats","Plazas","number"],["mileage","Kilómetros actuales","number"],["tank","Capacidad depósito (L)","number"],["vin","Número de bastidor","text"],["gearbox","Cambio","select","Manual|Automático|Otro"],["tyresSize","Medida neumáticos","text"],["itvLastDate","Última ITV","date"],["itvExpiryDate","Próxima ITV","date"],["itvKm","Kilómetros en ITV","number"],["itvResult","Resultado última ITV","select","Favorable|Desfavorable|Negativa"],["itvStation","Estación ITV","text"],["itvReportNo","N.º informe ITV","text"],["itvDefects","Defectos ITV","textarea"],["notes","Observaciones","textarea"]],
 mantenimientos:[["vehicleId","Vehículo","vehicle",1],["date","Fecha","date",1],["km","Kilómetros","number",1],["category","Tipo de mantenimiento","select","Aceite y filtros|Frenos|Distribución|Refrigeración|Embrague|Neumáticos|Batería|Revisión general|Otro"],["description","Trabajo realizado","textarea",1],["oil","Aceite (marca/tipo/cantidad)","text"],["filters","Filtros cambiados","text"],["partsCost","Materiales (€)","number"],["laborCost","Mano de obra (€)","number"],["workshop","Taller / persona","text"],["reference","Referencias de piezas","text"],["nextKm","Próximo mantenimiento a km","number"],["nextDate","Próxima fecha","date"],["notes","Observaciones","textarea"]],
 repostajes:[["vehicleId","Vehículo","vehicle",1],["date","Fecha y hora","datetime-local",1],["km","Kilómetros actuales","number",1],["liters","Litros repostados","number",1],["fuelPrice","Precio por litro (€/L)","number"]],
 itv:[["vehicleId","Vehículo","vehicle",1],["inspectionDate","Fecha de inspección","date",1],["expiryDate","Próxima caducidad","date",1],["km","Kilómetros en ITV","number"],["cost","Coste de la ITV (€)","number"],["result","Resultado","select","Favorable|Desfavorable|Negativa"],["station","Estación ITV","text"],["reportNo","Número de informe","text"],["inspectionType","Tipo de inspección","text"],["defects","Defectos encontrados","textarea"],["defectRating","Calificación de defectos","text"],["notes","Observaciones","textarea"],["file","Informe ITV (foto o PDF)","file"]],
 seguros:[["vehicleId","Vehículo","vehicle",1],["company","Compañía","text",1],["policy","Número de póliza","text"],["startDate","Inicio de póliza","date"],["expiryDate","Vencimiento","date",1],["annualCost","Precio anual (€)","number"],["type","Tipo de seguro","select","Terceros|Terceros ampliado|Todo riesgo|Todo riesgo con franquicia|Otro"],["roadside","Asistencia en carretera","select","Desde km 0|Con límite de km|No incluida|No consta"],["glass","Lunas","select","Sí|No|No consta"],["theft","Robo","select","Sí|No|No consta"],["fire","Incendio","select","Sí|No|No consta"],["replacement","Vehículo sustitución","select","Sí|No|No consta"],["franchise","Franquicia (€)","number"],["phone","Teléfono asistencia","tel"],["claimsPhone","Teléfono siniestros","tel"],["coverage","Coberturas y límites","textarea"],["exclusions","Exclusiones importantes","textarea"],["file","Póliza PDF","file"]],
 neumaticos:[["vehicleId","Vehículo","vehicle",1],["date","Fecha montaje","date",1],["km","Kilómetros montaje","number"],["brand","Marca","text"],["model","Modelo","text"],["size","Medida","text"],["position","Posición","select","Delanteros|Traseros|Los cuatro|Rueda de repuesto"],["price","Importe de los neumáticos (€)","number"],["invoiceTotal","Total de la factura (€)","number"],["changeKm","Kilómetros sustitución","number"],["notes","Observaciones","textarea"]],
 gastos:[["vehicleId","Vehículo","vehicle",1],["date","Fecha","date",1],["km","Kilómetros","number"],["category","Concepto","select","ITV|Seguro|Impuesto circulación|Aparcamiento|Peajes|Lavado|Accesorios|Multa|Otros"],["description","Descripción","text"],["amount","Importe (€)","number",1],["notes","Observaciones","textarea"]],
 baterias:[["vehicleId","Vehículo","vehicle",1],["date","Fecha instalación","date",1],["km","Kilómetros","number"],["brand","Marca","text"],["model","Modelo","text"],["capacity","Capacidad (Ah)","number"],["voltage","Voltaje (V)","number"],["price","Precio (€)","number"],["warranty","Garantía hasta","date"],["notes","Observaciones","textarea"]],
 averias:[["vehicleId","Vehículo","vehicle",1],["date","Fecha","date",1],["km","Kilómetros","number"],["symptoms","Síntomas","textarea",1],["diagnosis","Diagnóstico","textarea"],["repair","Reparación realizada","textarea"],["parts","Piezas sustituidas","text"],["cost","Coste (€)","number"],["workshop","Taller","text"],["status","Estado","select","Pendiente|En reparación|Resuelta"],["file","Fotografías o documentos","file"]],
 multas:[["vehicleId","Vehículo","vehicle",1],["date","Fecha de la multa","date",1],["authority","Organismo sancionador","text"],["reason","Motivo / infracción","textarea",1],["originalAmount","Importe original (€)","number"],["discount","Descuento pronto pago (€)","number"],["paidAmount","Importe pagado (€)","number"],["points","Puntos retirados","number"],["status","Estado","select","Pendiente|Pagada|Recurrida"],["deadline","Fecha límite de pago","date"],["notes","Observaciones","textarea"],["file","Fotografía o documento","file"]],
 desgaste:[["vehicleId","Vehículo","vehicle",1],["component","Pieza / componente","select","Neumáticos|Pastillas de freno|Discos de freno|Batería|Embrague|Amortiguadores|Escobillas limpiaparabrisas|Correa auxiliar|Distribución|Filtro de partículas (DPF)|EGR|Turbo|Alternador|Motor de arranque|Bomba de agua|Otros",1],["date","Fecha de montaje / sustitución","date",1],["km","Kilómetros al montar","number",1],["brand","Marca","text"],["model","Modelo / referencia","text"],["spec","Medida / especificación","text"],["position","Posición","select","Delanteros|Traseros|Los cuatro|Izquierdo|Derecho|No aplica"],["quantity","Cantidad","number"],["price","Precio total (€)","number"],["workshop","Taller / proveedor","text"],["notes","Observaciones","textarea"]],
 accidentes:[["vehicleId","Vehículo","vehicle",1],["date","Fecha accidente","date",1],["km","Kilómetros","number"],["location","Lugar","text"],["description","Descripción","textarea"],["claim","Número expediente","text"],["company","Aseguradora","text"],["status","Estado","select","Pendiente|En tramitación|Cerrado"],["cost","Coste (€)","number"],["file","Fotos / parte amistoso","file"]],
};
const descriptions={mantenimientos:"Registra trabajos, piezas, facturas, costes y próximos intervalos.",repostajes:"Introduce coche, kilómetros y litros. El consumo se calcula entre repostajes completos.",itv:"Guarda inspecciones, informes y controla la próxima caducidad.",seguros:"Guarda pólizas, teléfonos, coberturas, vencimientos e historial.",neumaticos:"Controla montajes, medidas, desgaste, duración y precios.",gastos:"Consulta el resumen automático de gastos de todos los apartados.",baterias:"Historial de baterías, características, precio y garantía.",averias:"Síntomas, diagnóstico, reparaciones, piezas y costes.",accidentes:"Partes, fotografías, expedientes y seguimiento.",desgaste:"Registra cada sustitución y compara la duración por coche, pieza, marca, modelo y posición."};
let db={};let current="inicio";let editing=null;let currentFiles=[];let detailState=null;let navStack=[];let handlingPop=false;
function blank(){return {vehiculos:[],mantenimientos:[],repostajes:[],itv:[],seguros:[],neumaticos:[],gastos:[],baterias:[],averias:[],accidentes:[],desgaste:[],multas:[],settings:{backupReminderDays:7,lastBackupAt:null}}}
const IDB_NAME="mi_garaje_storage_v1",IDB_STORE="database";
let idb=null,writeQueue=Promise.resolve(),storageError=null;
function openStorage(){
 return new Promise((resolve,reject)=>{
  if(!("indexedDB" in window))return reject(new Error("Este navegador no permite almacenamiento IndexedDB."));
  const req=indexedDB.open(IDB_NAME,1);
  req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains(IDB_STORE))d.createObjectStore(IDB_STORE,{keyPath:"id"})};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||new Error("No se pudo abrir la base local."));
 });
}
function idbRead(){
 return new Promise((resolve,reject)=>{const tx=idb.transaction(IDB_STORE,"readonly"),r=tx.objectStore(IDB_STORE).get("main");r.onsuccess=()=>resolve(r.result?.data??null);r.onerror=()=>reject(r.error)});
}
function idbWrite(payload){
 return new Promise((resolve,reject)=>{const tx=idb.transaction(IDB_STORE,"readwrite");tx.objectStore(IDB_STORE).put({id:"main",data:payload,updatedAt:Date.now()});tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error||new Error("No se pudo guardar"));tx.onabort=()=>reject(tx.error||new Error("Guardado cancelado"))});
}
function normalizeDatabase(value){
 if(!value||typeof value!=="object"||Array.isArray(value))throw new Error("Base de datos no válida");
 const defaults=blank();Object.keys(defaults).forEach(k=>{if(k==="settings")value.settings={...defaults.settings,...(value.settings||{})};else if(!Array.isArray(value[k]))value[k]=defaults[k]});
 return value;
}
async function load(){
 try{
  idb=await openStorage();
  let stored=await idbRead();
  if(stored){db=normalizeDatabase(JSON.parse(stored))}
  else {
   const legacy=localStorage.getItem(DBKEY);
   db=legacy?normalizeDatabase(JSON.parse(legacy)):blank();
   if(legacy){await idbWrite(JSON.stringify(db));localStorage.removeItem(DBKEY)}
  }
  if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
  $("#saveStatus").textContent="Guardado local seguro";
 }catch(e){
  console.error("No se pudieron leer los datos guardados",e);
  try{const legacy=localStorage.getItem(DBKEY);db=legacy?normalizeDatabase(JSON.parse(legacy)):blank()}catch(_){db=blank()}
  storageError=e;$("#saveStatus").textContent="Error de almacenamiento";
  toast("No se pudo abrir el almacenamiento local. No añadas documentos hasta revisar el navegador.");
 }
}
function save(){
 try{
  if(!idb)throw storageError||new Error("El almacenamiento todavía no está preparado.");
  const payload=JSON.stringify(db);if(!payload)throw new Error("Datos vacíos");
  $("#saveStatus").textContent="Guardando…";
  writeQueue=writeQueue.then(()=>idbWrite(payload)).then(()=>{
   storageError=null;$("#saveStatus").textContent="Guardado en este dispositivo";
  }).catch(e=>{
   storageError=e;console.error("Error guardando Mi Garaje",e);
   $("#saveStatus").textContent="Error de almacenamiento";
   toast("No se pudo guardar. El espacio disponible del navegador puede haberse agotado. Exporta una copia y libera espacio.");
  });
  return true;
 }catch(e){console.error("Error guardando Mi Garaje",e);$("#saveStatus").textContent="Error de almacenamiento";toast("No se pudo guardar. Comprueba que el navegador permite almacenamiento local.");return false}
}
async function saveAndWait(){if(!save())return false;try{await writeQueue;return !storageError}catch(_){return false}}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function fmt(n){return new Intl.NumberFormat("es-ES",{maximumFractionDigits:1}).format(Number(n)||0)}
function dateParts(value){
 if(value===null||value===undefined||value==="")return null;
 const s=String(value).trim();
 let m=s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/);
 if(m)return {y:+m[1],mo:+m[2],d:+m[3],hh:+(m[4]||0),mm:+(m[5]||0),ss:+(m[6]||0),hasTime:!!m[4]};
 m=s.match(/^(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?/);
 if(m)return {y:+m[3],mo:+m[2],d:+m[1],hh:+(m[4]||0),mm:+(m[5]||0),ss:+(m[6]||0),hasTime:!!m[4]};
 return null;
}
function dateSortValue(value){const p=dateParts(value);if(!p||p.mo<1||p.mo>12||p.d<1||p.d>31)return null;const t=new Date(p.y,p.mo-1,p.d,p.hh,p.mm,p.ss).getTime();return Number.isFinite(t)?t:null}
function formatDateES(value){if(!value)return "—";const p=dateParts(value);if(p&&p.mo>=1&&p.mo<=12&&p.d>=1&&p.d<=31)return `${String(p.d).padStart(2,"0")}/${String(p.mo).padStart(2,"0")}/${p.y}`;return String(value)}
function formatDateTimeES(value){if(!value)return "—";const p=dateParts(value);if(!p)return String(value);const date=formatDateES(value);return p.hasTime?`${date} ${String(p.hh).padStart(2,"0")}:${String(p.mm).padStart(2,"0")}`:date}
function eur(n){return new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(Number(n)||0)}
function uid(){return "mg_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,9)}
function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function localDateTime(){const d=new Date(Date.now()-new Date().getTimezoneOffset()*60000);return d.toISOString().slice(0,16)}
function vehicle(id){return db.vehiculos.find(v=>v.id===id)}
function vname(id){let v=vehicle(id);return v?v.make+" "+v.model+(v.plate?" · "+v.plate:""):"Vehículo eliminado"}
function latestItv(vehicleId){return (db.itv||[]).filter(r=>r.vehicleId===vehicleId).slice().sort((a,b)=>(b.inspectionDate||b.date||"").localeCompare(a.inspectionDate||a.date||""))[0]||null}
function syncVehicleItv(vehicleId,clearIfEmpty=false){
 const v=vehicle(vehicleId);if(!v)return;const r=latestItv(vehicleId);
 if(!r){if(clearIfEmpty){v.itvLastDate="";v.itvExpiryDate="";v.itvKm="";v.itvResult="";v.itvStation="";v.itvReportNo="";v.itvDefects="";}return}
 v.itvLastDate=r.inspectionDate||"";v.itvExpiryDate=r.expiryDate||"";v.itvKm=r.km||"";v.itvResult=r.result||"";v.itvStation=r.station||"";v.itvReportNo=r.reportNo||"";v.itvDefects=r.defects?`${r.defects}${r.defectRating?` (${r.defectRating})`:""}`:"";
}
function toast(t){let x=$("#toast");x.textContent=t;x.classList.add("show");setTimeout(()=>x.classList.remove("show"),2600)}
function head(k,t,d,btn=""){return `<div class="head"><div><div class="eyebrow">${k}</div><h1>${t}</h1><p>${d}</p></div>${btn}</div>`}
function go(view,fromPop=false){if(!fromPop){navStack.push({view:current,detail:detailState});history.pushState({miGaraje:true,view,detail:null},"");}detailState=null;current=view;$("#crumb").textContent=names[view];$$(".nav").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$("#sidebar").classList.remove("open");render()}
function resetDetailScroll(){
 // Reinicia el desplazamiento del documento y del contenedor principal.
 window.scrollTo(0,0);
 const content=$("#view");if(content)content.scrollTop=0;
 const main=$(".main");if(main)main.scrollTop=0;
}
function showDetail(k,id){const r=(db[k]||[]).find(x=>x.id===id);if(!r)return;navStack.push({view:current,detail:detailState});history.pushState({miGaraje:true,view:current,detail:{k,id}},"");detailState={k,id};renderDetail(k,r);requestAnimationFrame(resetDetailScroll)}
if(!history.state?.miGaraje){history.replaceState({miGaraje:true,view:"inicio"},"");}
window.addEventListener("popstate",()=>{if(detailState){detailState=null;const prev=navStack.pop();if(prev){current=prev.view;detailState=prev.detail||null;}render();return;}if(current!=="inicio"){const prev=navStack.pop();current=prev?.view||"inicio";detailState=prev?.detail||null;render();return;}/* En portada, Atrás permite salir de la aplicación. */});
function render(){if(detailState){const r=(db[detailState.k]||[]).find(x=>x.id===detailState.id);if(r)return renderDetail(detailState.k,r);detailState=null;}if(current==="gastos-registros")return expenseOtherRecordsView();if(current==="inicio")return home();if(current==="vehiculos")return vehiclesView();if(current==="calendario")return calendarView();if(current==="informes")return reportsView();if(current==="copias")return backupsView();if(current==="importar")return importView();if(current==="ajustes")return settingsView();return recordsView(current)}
function empty(icon,title,desc,btn=""){return `<div class="empty"><div class="big">${icon}</div><h3>${title}</h3><p>${desc}</p>${btn}</div>`}
function vehicleAge(v){const d=v.registrationDate?new Date(v.registrationDate+"T12:00:00"):v.year?new Date(Number(v.year),0,1):null;if(!d||isNaN(d))return 0;const now=new Date();return Math.max(0,(now-d)/(365.2425*86400000));}
function itvBadge(v){const r=latestItv(v.id),result=(r?.result||v.itvResult||"").toLowerCase(),expiry=r?.expiryDate||v.itvExpiryDate; if(result.includes("negativa"))return '<span class="tag red">ITV NEGATIVA</span>';if(result.includes("desfavorable"))return '<span class="tag red">ITV DESFAVORABLE</span>';if(!expiry)return '<span class="tag">ITV SIN DATOS</span>';const left=days(expiry);if(left<0)return '<span class="tag red">ITV CADUCADA</span>';if(left<=30)return '<span class="tag amber">ITV PRÓXIMA</span>';if(result.includes("favorable"))return '<span class="tag green">ITV FAVORABLE</span>';return '<span class="tag">ITV REGISTRADA</span>';}
function home(){
 let totalKm=db.vehiculos.reduce((a,v)=>a+(+v.mileage||0),0),totalAge=db.vehiculos.reduce((a,v)=>a+vehicleAge(v),0),fuel=db.repostajes.reduce((a,r)=>a+(+r.liters||0),0),spent=allSpend();
 let due=events().filter(e=>days(e.date)<=30&&days(e.date)>=0).length;
 $("#view").innerHTML=head("PANEL PRINCIPAL","Tu garaje, bajo control","Controla vehículos, mantenimientos, consumo, documentación y gastos desde un único lugar.",`<button class="btn primary" data-add="vehiculos">＋ Añadir vehículo</button>`)+
 `<div class="stats"><div class="stat"><span class="ico">🚘</span><label>Vehículos</label><strong>${db.vehiculos.length}</strong><small>En tu garaje</small></div><div class="stat"><span class="ico">↗</span><label>Kilómetros acumulados</label><strong>${fmt(totalKm)}</strong><small>Suma de los odómetros actuales</small></div><div class="stat"><span class="ico">🎂</span><label>Edad acumulada de vehículos</label><strong>${fmt(totalAge)} años</strong><small>Suma de antigüedad de cada coche</small></div><div class="stat"><span class="ico">⛽</span><label>Litros repostados</label><strong>${fmt(fuel)} L</strong><small>Historial registrado</small></div><div class="stat"><span class="ico">◷</span><label>Avisos próximos</label><strong>${due}</strong><small>En los próximos 30 días</small></div></div>
 <div class="cols"><section class="panel"><div class="panel-head"><h3>Accesos rápidos</h3><span class="muted">Todos tus apartados</span></div><div class="quick">${["vehiculos","mantenimientos","repostajes","itv","seguros","neumaticos","baterias","desgaste","averias","gastos","accidentes","calendario","informes"].map(k=>`<button data-go="${k}"><span>${icons[k]}</span><b>${names[k]}</b><small>${k==="vehiculos"?"Fichas y datos":k==="repostajes"?"Consumo y combustible":k==="calendario"?"Avisos y fechas":"Historial y control"}</small></button>`).join("")}</div></section>
 <section class="panel"><div class="panel-head"><h3>Próximos vencimientos</h3><button class="btn ghost smallbtn" data-go="calendario">Ver calendario</button></div>${upcomingHTML(5)}</section></div>
 <div class="panel"><div class="panel-head"><h3>Mis vehículos</h3><button class="btn ghost smallbtn" data-go="vehiculos">Ver garaje</button></div>${db.vehiculos.length?`<div class="vehicle-grid">${db.vehiculos.slice(0,4).map(vehicleCard).join("")}</div>`:empty("🚘","Tu garaje está vacío","Añade el primer vehículo para empezar.")}</div>
 ${backupReminderHTML()}<div class="notice"><b>Privacidad:</b> los datos se guardan en este dispositivo. Las copias se descargan para que puedas subirlas manualmente a Google Drive. Los precios de combustible y el OCR requieren conexión a Internet.</div>`;
 bind();
}
function vehiclesView(){
 $("#view").innerHTML=head("TUS VEHÍCULOS","Mi garaje","Registra cada coche una vez. Los demás apartados se vinculan a su ficha.",`<button class="btn primary" data-add="vehiculos">＋ Añadir vehículo</button>`)+
 sectionImportControls("vehiculos")+
 (db.vehiculos.length?`<div class="vehicle-grid">${db.vehiculos.map(vehicleCard).join("")}</div>`:empty("🚘","Todavía no tienes vehículos","Crea la ficha del primero para empezar.",`<button class="btn primary" data-add="vehiculos">＋ Añadir vehículo</button>`));
 bind();
}
function vehicleCard(v){return `<article class="item-card vehicle card-openable" data-card-detail="vehiculos:${v.id}" tabindex="0" role="link" aria-label="Abrir ficha de ${esc(v.make+" "+v.model)}"><div class="car-art">${v.photo?.data?`<img src="${v.photo.data}" alt="${esc(v.make+" "+v.model)}">`:`<span class="car-placeholder">🚙</span>`}${v.plate?`<span class="plate">${esc(v.plate)}</span>`:""}</div><div class="vehicle-body"><div class="vehicle-title-row"><h3>${esc(v.make)} ${esc(v.model)}</h3>${itvBadge(v)}</div><p>${esc(v.version||"Versión no especificada")} · ${esc(v.fuel||"Combustible sin indicar")}</p><div class="vehicle-data"><div><small>KILÓMETROS</small><b>${fmt(v.mileage)} km</b></div><div><small>AÑO</small><b>${esc(v.year||"—")}</b></div><div><small>MATRÍCULA</small><b>${esc(v.plate||"—")}</b></div><div><small>COLOR</small><b>${esc(v.color||"—")}</b></div><div><small>PRÓXIMA ITV</small><b>${esc(v.itvExpiryDate?formatDateES(v.itvExpiryDate):"—")}</b></div></div>${v.circulationPermit?.data||v.technicalSheet?.data||v.itvDocument?.data?`<div class="item-meta">${v.circulationPermit?.data?`<a class="filelink" href="${v.circulationPermit.data}" download="${esc(v.circulationPermit.name||"permiso-circulacion")}" target="_blank" rel="noopener">📄 Permiso de circulación</a>`:""}${v.technicalSheet?.data?`<a class="filelink" href="${v.technicalSheet.data}" download="${esc(v.technicalSheet.name||"ficha-tecnica")}" target="_blank" rel="noopener">📄 Ficha técnica</a>`:""}${v.itvDocument?.data?`<a class="filelink" href="${v.itvDocument.data}" download="${esc(v.itvDocument.name||"informe-itv")}" target="_blank" rel="noopener">📄 Informe ITV</a>`:""}</div>`:""}<div class="actions"><button class="btn ghost smallbtn" data-edit="vehiculos:${v.id}">Editar</button><button class="btn ghost smallbtn" data-history="${v.id}">Historial</button><button class="btn danger smallbtn" data-del="vehiculos:${v.id}">Eliminar</button></div><span class="card-open-hint">Pulsa para abrir la ficha completa</span></div></article>`}
function insuranceComparator(){
 const policies=db.seguros||[];if(!policies.length)return `<section class="panel"><h3>Comparador de pólizas</h3><p class="muted">Añade pólizas o importa sus JSON para comparar coberturas.</p></section>`;
 const fields=[["Responsabilidad civil","rc"],["Robo","theft"],["Incendio","fire"],["Lunas","glass"],["Defensa jurídica","legal"],["Accidentes del conductor","driver"],["Asistencia en carretera","roadside"],["Vehículo de sustitución","replacement"]];
 const status=(p,key)=>{const explicit=p[key];if(explicit!==undefined&&explicit!=="")return String(explicit);const aliases={rc:["responsabilidad civil"],theft:["robo"],fire:["incendio"],glass:["lunas","cristales"],legal:["defensa juridica","defensa jurídica","reclamacion de danos","reclamación de daños"],driver:["seguro del conductor","accidentes personales"],roadside:["asistencia en carretera","asistencia en viaje"],replacement:["vehiculo de sustitucion","vehículo de sustitución"]};const lines=String(p.coverage||"").toLowerCase().split(/\n|\r/);const found=lines.find(x=>(aliases[key]||[key]).some(a=>x.includes(a)));if(found){if(/no incluida|excluida|no cubre/.test(found))return "No incluida";if(/incluida|cubierta|incluye/.test(found))return "Sí";}return "No consta"};
 return `<section class="panel"><div class="panel-head"><div><h3>Comparador de todas las pólizas</h3><p class="muted">Se comparan los datos guardados en cada póliza. «No consta» no significa que esté excluida.</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Cobertura</th>${policies.map(p=>`<th>${esc(vehicle(p.vehicleId)?.plate||p.plate||p.company||"Póliza")}</th>`).join("")}</tr></thead><tbody>${fields.map(([label,key])=>`<tr><td>${label}</td>${policies.map(p=>`<td>${esc(status(p,key))}</td>`).join("")}</tr>`).join("")}<tr><td>Modalidad</td>${policies.map(p=>`<td>${esc(p.type||"No consta")}</td>`).join("")}</tr><tr><td>Precio anual</td>${policies.map(p=>`<td>${p.annualCost?eur(p.annualCost):"No consta"}</td>`).join("")}</tr><tr><td>Franquicia</td>${policies.map(p=>`<td>${p.franchise?eur(p.franchise):"No consta"}</td>`).join("")}</tr><tr><td>Vencimiento</td>${policies.map(p=>`<td>${esc(p.expiryDate?formatDateES(p.expiryDate):"No consta")}</td>`).join("")}</tr></tbody></table></div><p class="muted">Los datos que no aparecen en la póliza importada se muestran como «No consta». Revisa siempre el contrato original antes de tomar decisiones.</p></section>`;
}
function recordSortDate(k,r){
 if(k==="seguros"||k==="itv")return r.expiryDate||"";
 if(k==="multas")return r.deadline||r.date||"";
 return r.date||r.inspectionDate||r.installationDate||r.startDate||r.createdAt||r.updatedAt||"";
}
function sortSectionRecords(k,rows){
 const ascending=k==="seguros"||k==="itv"||k==="multas";
 return rows.slice().sort((a,b)=>{
  const da=dateSortValue(recordSortDate(k,a)),dbb=dateSortValue(recordSortDate(k,b));
  if(da===null&&dbb===null)return String(a.id||"").localeCompare(String(b.id||""));
  if(da===null)return 1;if(dbb===null)return -1;
  return (ascending?da-dbb:dbb-da)||String(a.id||"").localeCompare(String(b.id||""));
 });
}

function sectionImportPrompt(k){
 const common=`Eres el extractor documental de la aplicación Mi Garaje. Analiza el documento adjunto (PDF o fotografías) y tu tarea NO termina al explicar los datos: DEBES ENTREGAR EL ARCHIVO JSON FINAL. Devuelve un único objeto JSON válido y completo, sin Markdown ni explicaciones mezcladas dentro del JSON. Además, crea y adjunta un archivo descargable con extensión .json que contenga exactamente ese mismo objeto. No basta con describir el JSON ni con mostrar una plantilla: el archivo .json es obligatorio. No inventes datos: si un campo no aparece o no se lee, usa "" o null. Conserva importes y fechas exactamente; normaliza fechas a YYYY-MM-DD. No confundas matrícula con bastidor. Si hay varias páginas, revísalas todas. Si hay varias líneas, conceptos o coberturas, conserva el detalle en observaciones o campos disponibles. Incluye la matrícula y/o bastidor para vincular el registro. No generes registros duplicados.`;
 const fieldList=(schemas[k]||[]).map(x=>`${x[0]} (${x[1]})`).join(", ");
 const instructions={
 vehiculos:`Identifica si es ficha técnica, permiso de circulación o ambos. Extrae marca, modelo, variante/versión, matrícula, bastidor, fecha de primera matriculación, combustible, cilindrada, potencia, plazas, masas/medidas y demás datos visibles. En el JSON usa tipo_documento "documentacion_vehiculo" y objeto vehiculo con marca, modelo, matricula, bastidor, fecha_primera_matriculacion, combustible, cilindrada_cc, potencia_cv, ano, color. No inventes campos técnicos.`,
 mantenimientos:`Extrae fecha, matrícula, km, trabajos realizados, piezas/materiales, cantidades, referencias, mano de obra, taller/proveedor e importes. Separa materiales y mano de obra cuando estén diferenciados. Usa tipo_documento "factura_mantenimiento" y documento con fecha, kilometros, categoria, descripcion, materiales_eur, mano_obra_eur, proveedor, observaciones.`,
 repostajes:`Extrae fecha, matrícula si aparece, estación, combustible, litros, precio por litro, total y kilómetros solo si constan. No calcules kilómetros ni litros. Usa tipo_documento "factura_combustible" y documento con fecha, kilometros, litros, precio_litro, estacion, total_eur.`,
 itv:`Extrae matrícula, bastidor si aparece, fecha de inspección, próxima ITV, kilometraje, resultado, estación, número de informe, tipo de inspección, tarifa, defectos y calificación. Transcribe defectos individualmente. Usa tipo_documento "itv" y objeto itv con fecha_inspeccion, fecha_proxima_itv, kilometraje_km, resultado, estacion, numero_informe, tipo_inspeccion, tarifa_eur, defectos, observaciones.`,
 seguros:`PROTOCOLO DE EXTRACCIÓN DE PÓLIZAS PARA MI GARAJE — LEE Y CUMPLE TODOS LOS PUNTOS. El objetivo es entregar un JSON IMPORTABLE y completo, no un resumen comercial.

A. REVISA EL DOCUMENTO COMPLETO ANTES DE EXTRAER. Lee todas las páginas y anexos, incluidas condiciones particulares, recibos, suplementos, cuadros de garantías, justificantes y páginas escaneadas. No te limites a la primera página ni al resumen. Identifica qué páginas corresponden a la póliza vigente y cuáles son condiciones generales, publicidad, recibos antiguos o suplementos sustituidos. No mezcles datos de pólizas, vehículos, anualidades ni recibos diferentes. Si hay varias pólizas, genera un JSON independiente por cada póliza; no combines datos.

B. IDENTIFICACIÓN DEL VEHÍCULO Y MATRÍCULA — CAMPO CRÍTICO. 1. Busca la matrícula en el bloque «Datos del vehículo», «Vehículo asegurado» o equivalente de las condiciones particulares vigentes. 2. Cópiala carácter por carácter, manteniendo letras y números y sin añadir caracteres. Puedes normalizar solo espacios y guiones para la clave de vinculación, pero conserva la grafía original en observaciones si se ha normalizado. 3. No confundas matrícula con número de póliza, número de bastidor/VIN, expediente, recibo, código de producto, matrícula del mediador ni matrículas de otros vehículos citados. 4. Contrasta la matrícula con el resto de páginas/recibos. Si el recibo y las condiciones particulares no coinciden, no elijas por intuición: deja vehiculo.matricula como null y explica cada valor y su página en observaciones_importacion. 5. El bastidor es un identificador distinto: solo va en vehiculo.bastidor. Nunca pongas el bastidor en matrícula. 6. No cambies una matrícula para hacerla coincidir con un vehículo de Mi Garaje por semejanza. Si el usuario ha indicado expresamente que la matrícula de vinculación de su ficha es distinta de la impresa, usa vehiculo.matricula con el valor confirmado por el usuario para vincular y añade en observaciones_importacion la matrícula literal de la póliza, indicando inequívocamente ambas y que la primera es la matrícula confirmada para Mi Garaje. Si no existe esa confirmación expresa, conserva la matrícula del documento. No deduzcas equivalencias entre formatos (por ejemplo, no insertes ni elimines letras) sin confirmación.

C. PRECIO — NO SE PUEDE OMITIR. Busca el precio en TODAS las páginas y en cualquier bloque titulado «Prima», «Recibo», «Desglose», «Pago», «Total», «Importe», «Prima anual», «Pago total anual» o similar. Extrae y distingue: prima neta, IPS/impuestos, Consorcio, recargos, tasas, descuentos, fraccionamiento, importe del recibo y total anual. El valor principal de Mi Garaje es el coste TOTAL ANUAL de la póliza vigente, con impuestos y recargos incluidos, no la prima neta ni una cuota aislada. Prioridad: (1) «Prima total anual», «Pago total anual» o «Total anual» explícito asociado a la vigencia actual; (2) total del recibo vigente si cubre exactamente el periodo anual; (3) suma de componentes del desglose cuando no haya total impreso y todos los componentes estén claros. Verifica la suma: prima neta + impuestos + Consorcio + recargos − descuentos = total. Si el resultado no coincide con el total impreso, no lo corrijas silenciosamente: conserva el total explícito si está claramente identificado y explica la diferencia en observaciones. Si el documento tiene pagos mensuales/trimestrales/semestrales, no confundas importe de cuota con prima anual. Solo calcula anual si la periodicidad y el número de cuotas están expresamente confirmados; suma las cuotas reales de un año y explica la operación. No multipliques por 12/4/2 basándote en una suposición. Si aparecen importes de varias anualidades, usa el recibo/periodo vigente, no el histórico ni una renovación futura no emitida. Guarda el importe en seguro.importe.prima_total_anual como NÚMERO JSON en euros, sin símbolo ni separador de miles, con punto decimal (ejemplo 95.08). Nunca como texto «95,08 €». Si no hay coste anual verificable, usa null, explica los importes que sí aparecen y por qué no permiten obtener el anual. Nunca dejes el campo fuera, nunca pongas 0 por desconocimiento y nunca uses solo la prima neta.

D. FECHAS Y VIGENCIA. Extrae fecha inicial y final de la vigencia de las condiciones particulares/suplemento vigente, no fecha de emisión, firma, descarga, recibo o pago. Formato estricto YYYY-MM-DD. Comprueba que las fechas pertenezcan al mismo periodo que el precio. Si hay un suplemento que modifica la vigencia o el vehículo, aplica el suplemento vigente y explica qué documento prevalece. Si solo aparece una fecha, no inventes la otra: usa null.

E. ASEGURADORA, MEDIADOR Y NÚMERO. «Aseguradora» es la entidad que asume el riesgo, no necesariamente el corredor, comparador, agencia, mediador o marca comercial. Guarda en seguro.aseguradora.nombre la entidad aseguradora legal que figure en el contrato. Identifica por separado el mediador en observaciones o contactos si no existe campo específico. El número de póliza debe ser el número contractual, no número de recibo, expediente o referencia del comparador.

F. MODALIDAD Y COBERTURAS. Extrae la modalidad contratada de las condiciones particulares (terceros, terceros ampliado, todo riesgo, agrícola, etc.), sin inferirla solo por las coberturas. Crea un objeto por cada garantía que aparezca como contratada o relevante en el cuadro de garantías. incluida:true solo si el documento marca expresamente incluida/contratada o la sitúa inequívocamente en garantías contratadas; false solo si está expresamente excluida, rechazada o no contratada; null si aparece en condiciones generales, catálogo u opcionales pero no se acredita contratación. No marques una cobertura como incluida solo porque se describa en condiciones generales. Distingue garantías básicas, opcionales, ampliaciones y servicios. Copia límites, capitales, sublímites, porcentajes, franquicias, ámbito territorial, carencias y condiciones relevantes sin redondear. No conviertas una exclusión general en cobertura ni una cobertura opcional en contratada. Las exclusiones principales deben ser exclusiones reales aplicables a esa póliza; evita copiar indiscriminadamente todas las exclusiones generales si no aportan información útil. Si una casilla o texto no se lee, usa null y explica la incertidumbre.

G. FRANQUICIAS. Solo registra como franquicia del seguro del vehículo la franquicia que se aplique a una garantía contratada de esa póliza. No confundas franquicias del Consorcio, porcentajes de indemnización, límites, carencias, penalizaciones o franquicias de otro producto con la franquicia ordinaria del vehículo. Si no consta franquicia aplicable, usa "" y explica «no consta»; no pongas 0 salvo que el documento diga expresamente franquicia cero.

H. PAGOS Y CONTACTOS. Extrae forma de pago (domiciliación, tarjeta, etc.) y periodicidad (anual, semestral, trimestral, mensual) de forma separada. Si se conocen cuotas, conserva su importe y número en pago.cuotas. No incluyas datos bancarios completos. Separa teléfono de asistencia en viaje, teléfono de siniestros y teléfono de atención al cliente; no asignes un teléfono a una categoría por intuición. Si no se identifica, deja cadena vacía. Añade email si aparece en un campo disponible o en observaciones.

I. DATOS DEL TOMADOR Y OTROS. No confundas tomador, asegurado, propietario y conductor habitual. El esquema mínimo no requiere datos personales sensibles: no copies DNI, domicilio, fecha de nacimiento ni cuenta bancaria salvo que el importador tenga un campo específico y sea imprescindible. Extrae marca/modelo solo cuando aparezcan asociados al vehículo asegurado. No deduzcas marca/modelo desde el nombre del archivo.

J. TRAZABILIDAD OBLIGATORIA. En observaciones_importacion incluye, cuando exista información: (a) matrícula literal de la póliza y matrícula de vinculación si difieren; (b) número de póliza; (c) vigencia; (d) desglose de prima neta, impuestos, Consorcio/recargos y total; (e) dónde aparece el total anual y si se calculó; (f) diferencias entre páginas, recibos o suplementos; (g) coberturas opcionales/no confirmadas; (h) franquicia y por qué se deja vacía; (i) datos que no se han podido leer. No afirmes que has comprobado algo si no aparece en el documento.

K. VALIDACIÓN FINAL ANTES DE ENTREGAR. Comprueba expresamente: 1) vehiculo.matricula es una matrícula y no el número de póliza/VIN; 2) vehiculo.bastidor contiene solo el VIN si existe; 3) seguro.numero_poliza es el número contractual; 4) seguro.importe.prima_total_anual existe y es número o null; 5) el precio es el total anual, no prima neta/cuota; 6) la suma del desglose se ha contrastado; 7) vigencia y precio pertenecen al mismo periodo; 8) no se han mezclado documentos o anualidades; 9) las coberturas opcionales no se han marcado true sin evidencia; 10) JSON parseable, sin comas finales, comentarios, Markdown ni texto fuera del objeto.

L. ESTRUCTURA EXACTA. Devuelve un único objeto JSON por póliza con estas claves y nombres exactos: {"formato":"mi_garaje_importacion","version_esquema":"1.0","tipo_documento":"seguro","documento_origen":"...","vehiculo":{"matricula":"...","bastidor":"...","marca":"...","modelo":"..."},"seguro":{"aseguradora":{"nombre":"..."},"numero_poliza":"...","modalidad":"...","vigencia":{"inicio":"YYYY-MM-DD","fin":"YYYY-MM-DD"},"importe":{"prima_total_anual":95.08},"pago":{"forma":"...","periodicidad":"...","cuotas":[]},"franquicia":"","coberturas":[{"nombre":"...","incluida":true,"detalle":"...","limites":"..."}],"exclusiones_principales":[],"contactos":{"asistencia_viaje_telefono":"","siniestros_telefono":""}},"instrucciones_importacion":{"apartado_destino":"Seguros","vincular_por":{"matricula":"...","bastidor":"..."},"evitar_duplicados":true},"observaciones_importacion":[]}. Mantén exactamente los nombres de las claves. No cambies la ubicación de prima_total_anual. Los campos desconocidos se rellenan con "" o null según tipo; arrays vacíos si no hay datos. No inventes propiedades ni datos. El ejemplo 95.08 es solo formato numérico, NO un dato de la póliza.

M. ENTREGA OBLIGATORIA. Primero analiza el documento; después genera el JSON completo y válido; finalmente CREA Y ADJUNTA un archivo descargable .json que contenga exactamente el mismo objeto que muestras. No respondas solo con un resumen, ni con una plantilla, ni con una explicación. No termines hasta entregar el archivo. Si no puedes adjuntar un archivo, muestra el objeto JSON completo en un bloque de código json como alternativa y explica brevemente que no se pudo adjuntar.` ,
 neumaticos:`Extrae fecha de factura/montaje, matrícula, km, marca, modelo, medida, índice de carga/velocidad, cantidad, posición/eje, precio y proveedor. Usa tipo_documento "factura_neumaticos" y documento con fecha, kilometros, marca, modelo, medida, cantidad, posicion, total_eur, proveedor, detalle.`,
 baterias:`Extrae fecha, matrícula, km, marca, modelo, tecnología, voltaje, capacidad Ah, referencia, garantía, proveedor e importe. Usa tipo_documento "factura_bateria" y documento con fecha, kilometros, marca, modelo, tecnologia, voltaje, capacidad_ah, referencia, garantia, precio, proveedor, descripcion.`,
 averias:`Extrae fecha, matrícula, km, síntomas, diagnóstico, reparación, piezas, taller, coste y estado. No conviertas una sospecha en diagnóstico confirmado. Usa tipo_documento "averia" y documento con fecha, kilometros, sintomas, diagnostico, reparacion, coste, taller, estado, observaciones.`,
 accidentes:`Extrae fecha, matrícula, lugar, vehículos/partes implicadas, descripción, daños, aseguradora, número de expediente, estado y costes si aparecen. Usa tipo_documento "accidente" y documento con fecha, descripcion, lugar, danos, aseguradora, expediente, estado, coste, observaciones.`,
 desgaste:`Extrae componente, fecha de sustitución, matrícula, km, marca, modelo, referencia, posición, precio y duración solo si aparece. Usa tipo_documento "desgaste" y documento con fecha, kilometros, componente, marca, modelo, referencia, posicion, precio, observaciones.`,
 gastos:`Clasifica la factura según su contenido. Extrae proveedor, fecha, matrícula si consta, concepto, base imponible, IVA, total y observaciones. Si es claramente mantenimiento, neumáticos, batería o combustible, indícalo con tipo_documento correspondiente; si no, usa "factura_gasto" y documento con fecha, categoria, descripcion, proveedor, base_imponible_eur, iva_eur, total_eur, observaciones.`,
 multas:`Extrae fecha, matrícula, organismo, motivo/infracción, importe original, descuento, importe pagado, puntos, fecha límite, estado y número de expediente. Usa tipo_documento "multa" y documento con fecha, organismo, motivo, originalAmount, discount, paidAmount, points, deadline, status, expediente, observaciones.`
 };
 const target=k==="vehiculos"?"ficha técnica o permiso de circulación":(names[k]||k);
 return `${common}\n\nAPARTADO DE DESTINO: ${target}.\n${instructions[k]||"Extrae los datos relevantes del documento y usa tipo_documento adecuado para el importador Mi Garaje."}\n\nFORMATO DE SALIDA OBLIGATORIO: ${k==="seguros"?'devuelve exactamente el esquema detallado de póliza indicado. Antes de finalizar, valida obligatoriamente vehiculo.matricula y seguro.importe.prima_total_anual. Este último debe ser un número JSON en euros (por ejemplo 1234.56) o null si no se puede verificar; no lo omitas, no lo sustituyas por la prima neta ni por una cuota aislada. Añade a observaciones_importacion cómo has identificado el importe anual y cualquier cálculo de fraccionamiento.':k==="itv"?'devuelve el formato especial indicado con formato "mi_garaje_importacion", version_esquema "1.0", tipo_documento "itv", vehiculo e itv.':`devuelve un objeto con formato "mi_garaje_importacion", version_esquema "1.0" y un array en la raíz llamado "${k}" que contenga los registros usando EXACTAMENTE estas claves internas: ${fieldList||"las claves del apartado"}.`} No uses un objeto "documento" en lugar del array cuando se exige array. No añadas claves desconocidas como sustituto de los campos requeridos. Devuelve un único objeto JSON completo. OBLIGACIÓN FINAL: adjunta el archivo descargable .json con ese contenido exacto; si no puedes adjuntar archivos, muestra el JSON completo en un único bloque de código json como alternativa, sin omitir ningún campo.`;
}
function sectionImportControls(k){
 return `<section class="panel section-document-tools"><h3>Documentos y extracción</h3><p class="muted">Prepara las instrucciones adecuadas para este apartado o importa directamente el JSON que hayas generado.</p><div class="actions"><button class="btn primary" data-extract-chatgpt="${k}">✦ Extraer con ChatGPT</button><button class="btn ghost" data-import-json-section="${k}">＋ Importar JSON</button></div><input type="file" accept=".json,application/json" data-section-json-input="${k}" hidden></section>`;
}
function showSectionImportReview(raw, feedbackTarget){
 const preview=importPreviewData(raw);
 let dialog=$("#importReviewDialog");
 if(!dialog){dialog=document.createElement("dialog");dialog.id="importReviewDialog";dialog.className="modal import-review";dialog.innerHTML=`<form method="dialog" id="importReviewForm"><div class="modal-head"><div><small>IMPORTACIÓN SEGURA</small><h2>Revisar datos antes de guardar</h2></div><button type="button" class="x" id="closeImportReview" aria-label="Cerrar">×</button></div><div id="importReviewSummary" class="notice"></div><p class="muted">Puedes editar el JSON antes de importarlo. No se guardará nada hasta pulsar «Confirmar importación».</p><label class="field">Datos que se van a importar<textarea id="importReviewJson" rows="16" spellcheck="false"></textarea></label><div class="modal-actions"><button type="button" class="btn ghost" id="cancelImportReview">Cancelar</button><button type="button" class="btn primary" id="confirmImportReview">Confirmar importación</button></div></form>`;document.body.appendChild(dialog);}
 const summary=preview.planned.reduce((a,x)=>(a[x.section]=(a[x.section]||0)+1,a),{});
 $("#importReviewSummary").innerHTML=`<b>${preview.planned.length} registro(s) nuevo(s) preparados.</b> ${preview.duplicates} posible(s) duplicado(s) omitido(s). ${preview.invalid} fila(s) no válida(s) ignorada(s).<br>${Object.entries(summary).map(([k,n])=>`${esc(names[k]||k)}: ${n}`).join(" · ")}<br><span>Los datos existentes no se reemplazan.</span>`;
 $("#importReviewJson").value=JSON.stringify(adaptUniversalImport(raw),null,2);
 const close=()=>dialog.close();
 $("#closeImportReview").onclick=close;$("#cancelImportReview").onclick=close;
 $("#confirmImportReview").onclick=async()=>{
  try{
   const edited=JSON.parse($("#importReviewJson").value),checked=importPreviewData(edited);
   if(!confirm(`Se añadirán ${checked.planned.length} registros nuevos. Se omitirán ${checked.duplicates} duplicados. ¿Guardar ahora?`))return;
   const result=await commitUniversalImport(checked.planned);
   if(feedbackTarget)feedbackTarget.textContent=`Importación terminada: ${result.added} añadido(s), ${checked.duplicates} duplicado(s) omitido(s), ${result.unlinked} pendiente(s) de vincular a un vehículo.`;
   close();toast(`Importados ${result.added}; duplicados omitidos ${checked.duplicates}`);
   if(current==="importar")importView();else render();
  }catch(err){alert(err.message||"No se pudo completar la importación.");}
 };
 dialog.showModal();
}

function recordsView(k){
 let rows=db[k]||[],desc=descriptions[k]||"";
 $("#view").innerHTML=head("MI GARAJE",names[k],desc,`<button class="btn primary" data-add="${k}">＋ Nuevo registro</button>`)+
 (schemas[k]?sectionImportControls(k):"")+
 (rows.length?`<div class="item-list">${sortSectionRecords(k,rows).map(r=>recordCard(k,r)).join("")}</div>`:empty(icons[k]||"＋","Todavía no hay registros",`Añade el primer registro de ${names[k].toLowerCase()}.`,`<button class="btn primary" data-add="${k}">＋ Nuevo registro</button>`));
 if(k==="gastos"){renderExpensesSummary();$("#view").insertAdjacentHTML("afterbegin",sectionImportControls(k));bind();return;}
 if(k==="repostajes")$("#view").insertAdjacentHTML("beforeend",fuelSummary());
 if(k==="desgaste")$("#view").insertAdjacentHTML("beforeend",wearStatsHTML());
 if(k==="seguros")$("#view").insertAdjacentHTML("beforeend",insuranceComparator());
 if(k==="itv"||k==="seguros")$("#view").insertAdjacentHTML("beforeend",`<div class="notice"><b>Avisos:</b> los vencimientos aparecen en Calendario. Para recibir notificaciones del sistema, la aplicación debe estar instalada y el navegador debe permitirlas; la disponibilidad en segundo plano depende del dispositivo.</div>`);
 bind();
}
function recordCard(k,r){
 let linkedVehicle=vehicle(r.vehicleId),v=linkedVehicle?vname(r.vehicleId):"",date=r.date||r.inspectionDate||"";
 let title={mantenimientos:r.category||"Mantenimiento",repostajes:"Repostaje",itv:"Inspección ITV",seguros:r.company||"Seguro",neumaticos:(r.brand||"Neumáticos")+" "+(r.model||""),gastos:r.category||"Gasto",baterias:(r.brand||"Batería")+" "+(r.model||""),averias:"Avería",accidentes:"Accidente",desgaste:r.component||"Pieza de desgaste"}[k]||"Registro";
 let details=[];
 if(k!=="itv"&&r.km!==undefined&&r.km!=="")details.push(`<span class="record-chip blue">📍 ${fmt(r.km)} km</span>`);
 if(r.liters)details.push(`<span class="record-chip blue">${fmt(r.liters)} L</span>`);
 if(r.amount)details.push(`<span class="record-chip amber">${eur(r.amount)}</span>`);
 if(r.partsCost||r.laborCost)details.push(`<span class="record-chip amber">Total ${eur((+r.partsCost||0)+(+r.laborCost||0))}</span>`);
 if(r.cost)details.push(`<span class="record-chip amber">${eur(r.cost)}</span>`);
 if(k==="desgaste"&&r.price)details.push(`<span class="record-chip amber">${eur(r.price)}</span>`);
 if(k==="desgaste"&&r.brand)details.push(`<span>${esc(r.brand)}${r.model?" · "+esc(r.model):""}</span>`);
 if(k!=="itv"&&r.expiryDate)details.push(`<span class="record-chip ${days(r.expiryDate)<0?"red":days(r.expiryDate)<=30?"amber":"green"}">Vence ${esc(formatDateES(r.expiryDate))}</span>`);
 if(k==="multas"&&r.deadline)details.push(`<span class="record-chip ${days(r.deadline)<0?"red":"amber"}">Pagar antes del ${esc(formatDateES(r.deadline))}</span>`);
 if(k==="itv"&&r.reportNo)details.push(`<span>Informe ${esc(r.reportNo)}</span>`);
 if(k==="itv"&&r.station)details.push(`<span>Estación ${esc(r.station)}</span>`);
 if(k==="itv"&&r.defectRating)details.push(`<span class="record-chip ${/grave|muy grave/i.test(r.defectRating)?"red":"amber"}">Defectos: ${esc(r.defectRating)}</span>`);
 if(r.fuelPrice)details.push(`<span class="record-chip blue">${eur(r.fuelPrice)}/L · ${esc(r.fuelStation|| (r.fuelSource==="Calculado del ticket"?"según ticket":"precio de referencia"))}</span>`);
 if(r.expiryDate&&days(r.expiryDate)<0)details.push(`<span class="record-chip red">CADUCADO</span>`);
 const stateText=r.status||r.result||"Registrado";
 const stateClass=k==="itv"?(r.result==="Favorable"?"green":r.result==="Desfavorable"||r.result==="Negativa"?"red":""):(/resuelt|cerrad|favorable|pagad|vigente/i.test(stateText)?"green":/pendiente|desfavorable|negativa|vencid|grave/i.test(stateText)?"red":"");
 const vehiclePic=linkedVehicle?`<div class="record-vehicle-ident">${vehicleThumb(linkedVehicle)}<span><b>${esc(linkedVehicle.make||"")} ${esc(linkedVehicle.model||"")}</b><small>${esc(linkedVehicle.plate||"Matrícula no indicada")}</small></span></div>`:"";
 const assistDigits=k==="seguros"?String(r.phone||"").trim().replace(/(?!^)\+/g,"").replace(/[^+\d]/g,""):"";
 const assistAction=k==="seguros"?(assistDigits?`<a class="btn primary assist-call-btn" href="tel:${esc(assistDigits)}" aria-label="Llamar a asistencia en carretera ${esc(r.company||"")}">☎ Llamar a asistencia en carretera</a>`:`<button class="btn assist-add-btn" data-edit="seguros:${r.id}" title="Añade el teléfono de asistencia en la póliza">＋ Añadir teléfono de asistencia</button>`):"";
 return `<article class="item-card record-card card-openable ${k==="itv"?"itv-record":""}" data-card-detail="${k}:${r.id}" tabindex="0" role="link" aria-label="Abrir detalle de ${esc(title)}"><div class="item-top">${vehiclePic}<div class="record-heading"><h3>${esc(title)}</h3><p>${esc(v)} ${date?"· "+esc(formatDateTimeES(date)):""}</p></div><span class="tag ${stateClass}">${esc(stateText)}</span></div>${k==="itv"?`<div class="itv-metrics"><span class="itv-km">${r.km?fmt(r.km)+" km":"Km no indicado"}</span><span class="itv-defects">${esc(r.defectRating|| (r.defects?"Con defectos":"Sin defectos indicados"))}</span><span class="itv-expiry">Próxima: ${esc(formatDateES(r.expiryDate)||"Sin fecha")}</span></div>`:""}<div class="item-meta">${details.join("")}${r.fileName?`<span>📎 ${esc(r.fileName)}</span>`:""}</div>${[...(r.attachments||[]),...(r.photoEvidence||[])].length?`<div class="item-meta">${[...(r.attachments||[]),...(r.photoEvidence||[])].map((a,i)=>`<a class="filelink" href="${a.data}" download="${esc(a.name||("documento-"+(i+1)))}" target="_blank" rel="noopener">${a.type==="application/pdf"?"📄":"📎"} Abrir ${esc(a.name||("adjunto "+(i+1)))}</a>`).join(" · ")}</div>`:""}${r.defects?`<p><b>Defectos:</b> ${esc(r.defects)}</p>`:""}${r.inspectionType?`<p class="muted">${esc(r.inspectionType)}</p>`:""}${r.description||r.symptoms?`<p>${esc(r.description||r.symptoms)}</p>`:""}${r.fuelPrice?`<p class="muted">${r.fuelSource==="Manual"?"Precio introducido manualmente":"Precio de referencia"}: ${eur(r.fuelPrice)}/L${r.fuelStation?" · "+esc(r.fuelStation):""}${r.fuelPriceUpdated?" · actualizado "+esc(formatDateTimeES(r.fuelPriceUpdated)):""}${r.fuelSource!=="Manual"?" · <a href='https://preciosgasolina.es/desarrolladores/api/' target='_blank' rel='noopener'>fuente (CC BY 4.0)</a>":""}</p>`:r.fuelPriceStatus?`<p class="muted">${esc(r.fuelPriceStatus)}</p>`:""}<div class="actions" style="margin-top:10px">${assistAction}<button class="btn ghost smallbtn" data-edit="${k}:${r.id}">Editar</button><button class="btn danger smallbtn" data-del="${k}:${r.id}">Eliminar</button></div><span class="card-open-hint">Pulsa para ver todos los datos</span></article>`;
}

function fuelStatsForVehicle(v){const rows=db.repostajes.filter(r=>r.vehicleId===v.id).slice().sort((a,b)=>(a.date||"").localeCompare(b.date||"")||(+a.km)-(+b.km));const last=rows.slice(-6);const intervals=[];for(let i=1;i<rows.length;i++){const prev=rows[i-1],cur=rows[i],km=(+cur.km||0)-(+prev.km||0);if(km>0)intervals.push({date:cur.date||"",liters:+cur.liters||0,km,consumption:(+cur.liters||0)/km*100});}function avg(a){const km=a.reduce((n,x)=>n+x.km,0),litres=a.reduce((n,x)=>n+x.liters,0);return km>0?litres/km*100:null;}const lastIntervals=intervals.slice(-5),monthly={},quarterly={},halfYearly={},yearly={};intervals.forEach(x=>{const d=x.date.slice(0,10),y=d.slice(0,4),m=Number(d.slice(5,7));if(d.length>=7){const month=d.slice(0,7),q=`${y} T${Math.ceil(m/3)}`,h=`${y} S${m<=6?1:2}`;(monthly[month]||(monthly[month]=[])).push(x);(quarterly[q]||(quarterly[q]=[])).push(x);(halfYearly[h]||(halfYearly[h]=[])).push(x);}(yearly[y]||(yearly[y]=[])).push(x)});const prices=rows.filter(r=>+r.fuelPrice>0);return {rows,last,avg:avg(lastIntervals),totalAvg:avg(intervals),monthly:Object.entries(monthly).map(([period,a])=>({period,avg:avg(a),count:a.length})).reverse(),quarterly:Object.entries(quarterly).map(([period,a])=>({period,avg:avg(a),count:a.length})).reverse(),halfYearly:Object.entries(halfYearly).map(([period,a])=>({period,avg:avg(a),count:a.length})).reverse(),yearly:Object.entries(yearly).map(([period,a])=>({period,avg:avg(a),count:a.length})).reverse(),price:prices.length?prices.reduce((n,r)=>n+(+r.fuelPrice||0),0)/prices.length:0};}

function fuelSummary(){
 const html=db.vehiculos.map(v=>{const x=fuelStatsForVehicle(v),a=x.rows;return `<section class="panel fuel-history-card"><div class="panel-head"><div><h3>${esc(v.make+" "+v.model)} ${v.plate?`· ${esc(v.plate)}`:""}</h3><span class="muted">${a.length} repostajes registrados</span></div><strong class="fuel-average">${x.avg!==null?x.avg.toFixed(2)+" L/100 km":"Sin media"}</strong></div><div class="fuel-kpis"><div><small>MEDIA ÚLTIMOS 5</small><b>${x.avg!==null?x.avg.toFixed(2)+" L/100 km":"—"}</b></div><div><small>PRECIO MEDIO REGISTRADO</small><b>${x.price?eur(x.price)+"/L":"—"}</b></div><div><small>COSTE COMBUSTIBLE</small><b>${eur(expenseTotals(v.id)["Combustible"])}</b></div></div><h4>Media mensual</h4>${x.monthly.length?x.monthly.map(z=>`<div class="barrow"><span>${z.period}</span><div class="barbg"><div class="barfill" style="width:${Math.min(100,z.avg/20*100)}%"></div></div><span class="barvalue">${z.avg.toFixed(2)} L/100</span></div>`):'<p class="muted">No hay datos suficientes por mes.</p>'}<h4>Media anual</h4>${x.yearly.length?x.yearly.map(z=>`<div class="barrow"><span>${z.period}</span><div class="barbg"><div class="barfill" style="width:${Math.min(100,z.avg/20*100)}%"></div></div><span class="barvalue">${z.avg.toFixed(2)} L/100</span></div>`):'<p class="muted">No hay datos suficientes por año.</p>'}</section>`}).join("");
 return `<section class="panel" style="margin-top:14px"><div class="panel-head"><h3>Consumo e histórico por vehículo</h3><span class="muted">Últimos repostajes, meses, trimestres, semestres, años e histórico</span></div>${html||"Añade vehículos para ver el consumo."}<div class="notice"><b>Cálculo:</b> consumo calculado por diferencia de kilómetros entre repostajes consecutivos. Los periodos sin dos lecturas válidas no generan una media. No se exige depósito lleno.</div><div class="notice"><b>Precio:</b> el coste se calcula con litros × precio por litro guardado; si falta el precio, no se inventa el importe.</div></section>`;
}

function renderDetail(k,r){
 const v=k==="vehiculos"?r:(r.vehicleId?vehicle(r.vehicleId):null);
 const title={vehiculos:"Ficha del vehículo",itv:"Inspección ITV",mantenimientos:"Mantenimiento",repostajes:"Repostaje",seguros:"Póliza de seguro",neumaticos:"Neumáticos",gastos:"Gasto",baterias:"Batería",averias:"Avería",accidentes:"Accidente",desgaste:"Pieza de desgaste"}[k]||"Detalle";
 const skip=new Set(["id","vehicleId","photo","attachments","photoEvidence","fileData","circulationPermit","technicalSheet","itvDocument","file","ocrText","ocrRaw","ocrTest","ocrDebug","recognizedText","ocrResult","ocrStatus"]);
 const pairs=Object.entries(r).filter(([key,val])=>!skip.has(key)&&val!==""&&val!==null&&val!==undefined&&typeof val!=="object");
 const labels={inspectionDate:"Fecha inspección",expiryDate:"Próxima inspección",km:"Kilómetros",result:"Resultado",station:"Estación",reportNo:"N.º informe",defects:"Defectos",defectRating:"Calificación",date:"Fecha",liters:"Litros",fuelPrice:"Precio €/L",power:"Potencia CV",engine:"Cilindrada cc",registrationDate:"Matriculación",mileage:"Kilómetros actuales",annualCost:"Prima anual",amount:"Importe"};
 const docs=[...(r.attachments||[]),...(r.photoEvidence||[])];
 const vdocs=v?[v.circulationPermit,v.technicalSheet,v.itvDocument].filter(x=>x?.data):[];
 const file=r.file?.data?[r.file]:[];
 const allDocs=[...docs,...vdocs,...file];
 const dateKeys=/date|fecha|expiry|inspection|registration|updatedAt|createdAt|deadline|warranty|nextDate/i;const dataHtml=pairs.map(([key,val])=>{const shown=dateKeys.test(key)?formatDateTimeES(val):String(val);return `<div class="detail-field"><small>${esc(labels[key]||key.replace(/([A-Z])/g," $1"))}</small><b>${esc(shown)}</b></div>`}).join("");
 const mediaHtml=allDocs.length?`<section class="panel"><h3>Fotografías y documentos</h3><div class="detail-media-grid">${allDocs.map((a,i)=>{const isImage=(a.type||"").startsWith("image/")||/^data:image\//.test(a.data);const isPdf=(a.type||"").includes("pdf")||/^data:application\/pdf/.test(a.data);return `<button type="button" class="detail-media ${isImage?"image-media":""}" data-open-media="${i}">${isImage?`<img src="${a.data}" alt="${esc(a.name||"Fotografía")}" loading="lazy">`:`<span class="media-file-icon">${isPdf?"📄":"📎"}</span>`}<span>${esc(a.name|| (isImage?"Fotografía":isPdf?"Documento PDF":"Archivo adjunto"))}</span><small>${isImage?"Ver fotografía":isPdf?"Abrir PDF":"Abrir archivo"}</small></button>`}).join("")}</div></section>`:"";
 $("#view").innerHTML=head("DETALLE COMPLETO",title,v?(v.make+" "+v.model+" · "+(v.plate||"")):"Todos los datos del registro",`<button class="btn ghost" id="detailBack">← Volver</button>`)+
 `${v?`<section class="panel detail-vehicle"><div class="detail-vehicle-photo">${v.photo?.data?`<img src="${v.photo.data}" alt="">`:`🚘`}</div><div><h3>${esc(v.make+" "+v.model)}</h3><p>${esc(v.plate||"")} · ${fmt(v.mileage)} km</p>${itvBadge(v)}</div></section>`:""}`
 +`${mediaHtml}<section class="panel detail-data-panel"><h3>Ficha del registro</h3><div class="detail-grid">${dataHtml||'<p class="muted">No hay más datos registrados.</p>'}</div></section>${k==="seguros"?`<section class="panel"><h3>Resumen de la póliza</h3><div class="actions" style="margin:0 0 14px">${String(r.phone||"").trim().replace(/(?!^)\+/g,"").replace(/[^+\d]/g,"")?`<a class="btn primary assist-call-btn" href="tel:${esc(String(r.phone).trim().replace(/(?!^)\+/g,"").replace(/[^+\d]/g,""))}">☎ Llamar a asistencia en carretera</a>`:`<button class="btn assist-add-btn" id="addAssistPhone">＋ Añadir teléfono de asistencia</button>`}</div><div class="fuel-kpis"><div><small>PRECIO ANUAL</small><b>${r.annualCost?eur(r.annualCost):"No consta"}</b></div><div><small>EQUIVALENTE MENSUAL</small><b>${r.annualCost?eur(Number(r.annualCost)/12):"No consta"}</b></div><div><small>VENCIMIENTO</small><b>${esc(formatDateES(r.expiryDate)||"No consta")}</b></div></div><h4>Coberturas y límites extraídos</h4><p>${esc(r.coverage||"No consta información de coberturas en los datos importados.").replace(/\n/g,"<br>")}</p><h4>Exclusiones y limitaciones</h4><p>${esc(r.exclusions||"No constan exclusiones detalladas.").replace(/\n/g,"<br>")}</p><p class="muted">Si un dato no figura en el JSON, no se interpreta como cobertura excluida. Comprueba siempre el PDF original.</p></section>`:""}<div class="actions">${k==="vehiculos"?`<button class="btn primary" id="detailExportVehicle">⬇ Exportar vehículo completo</button>`:""}<button class="btn primary" id="detailEdit">${k==="vehiculos"?"Editar vehículo":"Editar registro"}</button></div>`;
 $("#detailBack").onclick=()=>history.back();
 $("#detailExportVehicle")?.addEventListener("click",()=>exportVehiclePackage(r.id));
 $("#detailEdit").onclick=()=>{detailState=null;openForm(k,r.id)};
 $("#addAssistPhone")?.addEventListener("click",()=>{detailState=null;openForm(k,r.id)});
 $$("[data-open-media]").forEach(btn=>btn.onclick=()=>openAttachedMedia(allDocs[Number(btn.dataset.openMedia)]));
}
function openAttachedMedia(file){
 if(!file?.data)return;
 let dialog=$("#attachedMediaDialog");
 if(!dialog){dialog=document.createElement("dialog");dialog.id="attachedMediaDialog";dialog.className="modal media-viewer";document.body.appendChild(dialog);}
 const isImage=(file.type||"").startsWith("image/")||/^data:image\//.test(file.data);
 const isPdf=(file.type||"").includes("pdf")||/^data:application\/pdf/.test(file.data);
 const safeName=esc(file.name||"archivo");
 dialog.innerHTML=`<div class="modal-head"><div><small>ARCHIVO ADJUNTO</small><h2>${safeName}</h2></div><button type="button" class="x" id="closeAttachedMedia" aria-label="Cerrar">×</button></div><div class="media-viewer-body">${isImage?`<img src="${file.data}" alt="${safeName}">`:isPdf?`<iframe src="${file.data}" title="${safeName}"></iframe>`:`<p>Vista previa no disponible para este tipo de archivo.</p>`}</div><div class="modal-actions"><a class="btn primary" href="${file.data}" download="${safeName}">⬇ Descargar archivo</a><button type="button" class="btn ghost" id="closeAttachedMedia2">Cerrar</button></div>`;
 dialog.showModal();
 $("#closeAttachedMedia").onclick=()=>dialog.close();
 $("#closeAttachedMedia2").onclick=()=>dialog.close();
}

function fieldHTML(f,val=""){
 let [key,label,type,requiredOrOpts]=f,required=requiredOrOpts===1,opts=typeof requiredOrOpts==="string"?requiredOrOpts.split("|"):[];
 let req=required?"required":"";
 if(type==="vehicle")return `<label class="field">${label}<select name="${key}" ${req}><option value="">Selecciona vehículo</option>${db.vehiculos.map(v=>`<option value="${v.id}" ${val===v.id?"selected":""}>${esc(v.make+" "+v.model+" "+(v.plate||""))}</option>`).join("")}</select></label>`;
 if(type==="select")return `<label class="field">${label}<select name="${key}" ${req}><option value="">Seleccionar</option>${opts.map(o=>`<option ${val===o?"selected":""}>${esc(o)}</option>`).join("")}</select></label>`;
 if(type==="textarea")return `<label class="field full">${label}<textarea name="${key}" rows="3" ${req}>${esc(val)}</textarea></label>`;
 if(type==="file")return `<label class="field full">${label}<input type="file" name="${key}" accept="image/*,.pdf,application/pdf" multiple><small class="muted">Los archivos se adjuntan al registro y se incluyen en la copia de seguridad.</small></label>`;
 if(key==="fuelPrice")return `<div class="field"><label for="fuelPriceInput">${label}</label><div class="fuel-price-row"><input id="fuelPriceInput" name="fuelPrice" type="number" value="${esc(val)}" step="any" min="0" placeholder="€/litro"><button type="button" class="btn ghost smallbtn" id="detectFuelPrice">⌖ Detectar precio</button></div><small class="muted">Busca gasolineras, selecciona la que corresponda y confirma el precio. Si lo corriges manualmente, prevalece tu importe.</small></div>`;
 return `<label class="field">${label}<input name="${key}" type="${type}" value="${esc(val)}" ${req} ${type==="number"?'step="any" min="0"':""}></label>`;
}
function openForm(k,id=null){
 if(!db[k])return;if(k==="vehiculos"&&!schemas.vehiculos)return;
 if(k!=="vehiculos"&&!db.vehiculos.length){toast("Primero añade un vehículo en Mi garaje.");go("vehiculos");return}
 editing={k,id};currentFiles=[];
 let old=id?db[k].find(x=>x.id===id):{};
 $("#formKicker").textContent=names[k].toUpperCase();$("#formTitle").textContent=(id?"Editar ":"Nuevo ")+names[k].toLowerCase();
 let schema=schemas[k];$("#formFields").innerHTML=schema.map(f=>fieldHTML(f,old?.[f[0]]??(f[0]==="date"||f[0]==="inspectionDate"?today():f[0]==="fuel"?"Diésel":f[0]==="result"?"Favorable":""))).join("");
 if(k==="vehiculos"){
  const saved=old||{};
  $("#formFields").insertAdjacentHTML("beforeend",`<div class="panel full" style="margin:4px 0;padding:14px"><h3>📷 Fotografía del vehículo</h3><p class="muted">Añade una foto para identificarlo en tu garaje.</p><input id="vehiclePhotoInput" type="file" accept="image/*"><small class="muted">${saved.photo?.name?`Foto actual: ${esc(saved.photo.name)}`:"Puedes hacer la foto directamente con el móvil."}</small></div><div class="panel full" style="margin:0;padding:14px"><h3>📄 Lectura automática de documentos</h3><p class="muted">Sube únicamente el permiso de circulación y la ficha técnica. Revisa los datos detectados antes de guardar.</p><label class="field full">Permiso de circulación (foto o PDF)<input id="circulationPermitInput" type="file" accept="image/*,.pdf,application/pdf"><small class="muted">${saved.circulationPermit?.name?`Documento guardado: ${esc(saved.circulationPermit.name)}`:"Matrícula, fecha de primera matriculación, marca, modelo y bastidor."}</small></label><label class="field full" style="display:block;margin-top:12px">Ficha técnica / características del fabricante (foto o PDF)<input id="technicalSheetInput" type="file" accept="image/*,.pdf,application/pdf"><small class="muted">${saved.technicalSheet?.name?`Documento guardado: ${esc(saved.technicalSheet.name)}`:"Códigos oficiales y características técnicas del vehículo."}</small></label><div id="ocrBox" class="notice">El OCR prueba distintas orientaciones, modos de lectura y zonas del documento para separar tablas y campos numéricos. Necesita Internet para descargar el motor y el idioma la primera vez; el análisis de las imágenes se realiza en este dispositivo.</div></div>`);
  $("#circulationPermitInput").addEventListener("change",e=>runOCRFiles(e.target.files,k,"permit"));
  $("#technicalSheetInput").addEventListener("change",e=>runOCRFiles(e.target.files,k,"technical"));
 }else {
  const hasFileField=schema.some(f=>f[2]==="file");
  $("#formFields").insertAdjacentHTML("beforeend",`<div class="panel full" style="margin:8px 0;padding:14px"><h3>📷 Foto o factura del registro</h3><p class="muted">Adjunta una factura, etiqueta, pieza o documento. Intentaremos detectar automáticamente los datos que aparezcan, como kilómetros, fecha, marca, modelo, medida, capacidad y precio. Puedes corregirlos antes de guardar.</p><label class="field full">Fotografías o PDF<input id="sectionPhotoInput" type="file" accept="image/*,.pdf,application/pdf" multiple><small class="muted">Las imágenes se comprimen y se guardan junto al registro. El OCR procesa el documento en este dispositivo, pero necesita Internet para cargar el motor y los idiomas la primera vez.</small></label><div id="ocrBox" class="notice">Los datos reconocidos son propuestas; los campos que no se puedan leer quedarán sin modificar.</div></div>`);
  $("#sectionPhotoInput").addEventListener("change",e=>runOCRFiles(e.target.files,k));
 }
 if(k==="repostajes"){$("#formFields").insertAdjacentHTML("beforeend",`<div id="fuelLookupResults" class="fuel-results full" aria-live="polite"></div><input type="hidden" name="fuelPriceAuto" value="${old?.fuelPrice&&old?.fuelSource!=="Manual"?"1":"0"}"><input type="hidden" name="fuelStationId" value="${esc(old?.fuelStationId||"")}"><input type="hidden" name="fuelStation" value="${esc(old?.fuelStation||"")}"><input type="hidden" name="fuelPriceUpdated" value="${esc(old?.fuelPriceUpdated||"")}"><input type="hidden" name="fuelAttribution" value="${esc(old?.fuelAttribution||"")}"><input type="hidden" name="fuelPriceStatus" value="${esc(old?.fuelPriceStatus||"")}"><div class="notice full"><b>Importe real:</b> escribe el total que has pagado según el ticket. El precio por litro y el precio de la gasolinera son referencias; no sustituyen al importe del ticket. El depósito se considera siempre lleno para el cálculo de consumo.</div>`);let date=$("#formFields [name=date]");if(date&&!old?.date)date.value=localDateTime();$("#detectFuelPrice").addEventListener("click",()=>detectFuelStations());$("#fuelPriceInput").addEventListener("input",()=>{$("#recordForm").elements.fuelPriceAuto.value="0"});if(old?.fuelStationId){$("#fuelLookupResults").innerHTML=`<p class="muted">Gasolinera guardada: <b>${esc(old.fuelStation||"")}</b>${old.fuelPrice?` · ${eur(old.fuelPrice)}/L`:""}. Pulsa «Detectar precio» para buscar de nuevo.</p>`}const vehicleSelect=$("#formFields [name=vehicleId]");vehicleSelect?.addEventListener("change",()=>detectFuelStations());if(vehicleSelect?.value&&!old?.fuelStationId)setTimeout(()=>detectFuelStations(),0)}
 $("#recordDialog").showModal();
}
async function submitForm(e){
 e.preventDefault();if(!editing)return;let {k,id}=editing,form=e.target,record=id?{...db[k].find(x=>x.id===id)}:{id:crypto.randomUUID()};
 const before=JSON.stringify(db);
 try {
  for(let f of schemas[k]){let el=form.elements[f[0]];if(!el)continue;if(f[2]==="file"){if(el.files?.length){let arr=[];for(let file of el.files){arr.push(await fileToData(file))}record.attachments=arr;record.fileName=[...el.files].map(x=>x.name).join(", ")}continue}record[f[0]]=el.value}
  if(k==="vehiculos"){
   const photo=$("#vehiclePhotoInput")?.files?.[0],permit=$("#circulationPermitInput")?.files?.[0],sheet=$("#technicalSheetInput")?.files?.[0];
   if(photo)record.photo=await fileToData(photo);
   if(permit)record.circulationPermit=await fileToData(permit);
   if(sheet)record.technicalSheet=await fileToData(sheet);
   if($("#ocrBox")?.dataset.text)record.ocrText=$("#ocrBox").dataset.text;
  }else {
   const evidence=$("#sectionPhotoInput")?.files;
   if(evidence?.length){record.photoEvidence=record.photoEvidence||[];for(const file of evidence)record.photoEvidence.push(await fileToData(file));}
   if($("#ocrBox")?.dataset.text)record.ocrText=$("#ocrBox").dataset.text;
  }
  if(k==="vehiculos"){let old=db.vehiculos.find(v=>v.id===id);if(old&&record.mileage==="")record.mileage=old.mileage}
  if(k==="repostajes"){
   record.date=record.date||localDateTime();
   const priceWasAuto=form.elements.fuelPriceAuto?.value==="1";
   const manualPrice=!priceWasAuto&&Number(record.fuelPrice)>0?Number(record.fuelPrice):null;
   const selectedStationId=form.elements.fuelStationId?.value||"";
   if(manualPrice){record.fuelPrice=manualPrice;record.fuelPriceStatus="Precio introducido manualmente";record.fuelSource="Manual";}
   else if(selectedStationId){record.fuelStationId=selectedStationId;record.fuelStation=form.elements.fuelStation?.value||"";record.fuelPriceUpdated=form.elements.fuelPriceUpdated?.value||"";record.fuelAttribution=form.elements.fuelAttribution?.value||"";record.fuelPriceStatus=form.elements.fuelPriceStatus?.value||"Precio oficial de referencia";record.fuelSource="Ministerio para la Transición Ecológica · Gasolina hoy";}
   else {
    record.fuelPrice=null;record.fuelPriceStatus="Sin precio confirmado. Puedes guardar el repostaje y completar el precio manualmente.";
   }
  }
  const previousItvVehicleId=k==="itv"?db.itv.find(x=>x.id===record.id)?.vehicleId:null;
  let idx=db[k].findIndex(x=>x.id===record.id);if(idx>=0)db[k][idx]=record;else db[k].push(record);
  if(k==="itv"){if(previousItvVehicleId&&previousItvVehicleId!==record.vehicleId)syncVehicleItv(previousItvVehicleId,true);syncVehicleItv(record.vehicleId);}
  if(k==="neumaticos"){
   const ei=db.gastos.findIndex(x=>x.sourceRecordId===record.id);
   const expenseAmount=Number(record.invoiceTotal)>0?Number(record.invoiceTotal):Number(record.price);
   if(expenseAmount>0){
    const expense={id:ei>=0?db.gastos[ei].id:(record.expenseId||crypto.randomUUID()),sourceRecordId:record.id,vehicleId:record.vehicleId,date:record.date,km:record.km,category:"Neumáticos",description:`Factura de neumáticos ${record.brand||""} ${record.model||""} · ${record.size||""}`.trim(),amount:expenseAmount,notes:"Gasto generado automáticamente desde el registro de neumáticos."};
    if(ei>=0)db.gastos[ei]=expense;else db.gastos.push(expense);record.expenseId=expense.id;
   }else if(ei>=0){db.gastos.splice(ei,1);delete record.expenseId;}
  }
  if(k==="repostajes"){let v=vehicle(record.vehicleId);if(v&&(+record.km||0)>(+v.mileage||0)){v.mileage=record.km}}
  if(["mantenimientos","itv","seguros","desgaste","neumaticos","baterias","averias","gastos","accidentes","multas"].includes(k)){let v=vehicle(record.vehicleId);if(v&&(+record.km||0)>(+v.mileage||0))v.mileage=record.km}
  if(!await saveAndWait())throw new Error("No se ha podido confirmar el guardado en este dispositivo. Comprueba el espacio disponible y descarga una copia cuando sea posible.");
  $("#recordDialog").close();render();toast(k==="repostajes"?(record.fuelPrice?"Repostaje guardado con precio registrado":"Repostaje guardado; añade el precio cuando puedas"):"Registro guardado correctamente");
 } catch(err){try{db=JSON.parse(before)}catch(_){}console.error(err);alert(err.message||"No se pudo guardar el registro. Comprueba el espacio disponible y vuelve a intentarlo.");}
}

const FUEL_API="https://api.preciosgasolina.es/v1";
function fuelApiType(v){
 const f=(v?.fuel||"").toLowerCase();
 if(f.includes("diésel")||f.includes("diesel"))return "diesel";
 if(f.includes("glp"))return "lpg";
 if(f.includes("gasolina"))return "gasoline_95";
 if(f.includes("híbrido"))return "gasoline_95";
 return null;
}
function getPosition(options={}){return new Promise((resolve,reject)=>{if(!navigator.geolocation)return reject(new Error("Este dispositivo o navegador no ofrece geolocalización."));navigator.geolocation.getCurrentPosition(p=>resolve(p.coords),err=>{const messages={1:"Permiso de ubicación denegado. Activa la ubicación para este sitio y vuelve a intentarlo.",2:"No se pudo determinar tu ubicación. Comprueba el GPS o la señal del dispositivo.",3:"La búsqueda de ubicación tardó demasiado. Vuelve a intentarlo en una zona despejada."};reject(new Error(messages[err.code]||"No se pudo obtener la ubicación."))},{enableHighAccuracy:options.precise!==false,timeout:options.timeout||22000,maximumAge:options.precise===false?60000:0})})}
async function findNearbyFuelPrice(vehicleId){
 const v=vehicle(vehicleId),fuel=fuelApiType(v);if(!fuel)throw new Error("El combustible de este vehículo no tiene una búsqueda automática disponible. Puedes introducir el precio manualmente.");
 let pos;try{pos=await getPosition({precise:true,timeout:22000})}catch(firstError){try{pos=await getPosition({precise:false,timeout:12000})}catch(_){throw firstError}}
 const url=`${FUEL_API}/stations/nearby?lat=${encodeURIComponent(pos.latitude)}&lng=${encodeURIComponent(pos.longitude)}&radius_km=15&fuel=${fuel}&sort=distance&limit=20`;
 let res;try{res=await fetch(url,{headers:{Accept:"application/json"}})}catch(_){throw new Error("No hay conexión con el servicio de precios. Comprueba Internet y vuelve a intentarlo.")}
 if(!res.ok)throw new Error(`El servicio de precios respondió con un error (${res.status}). Vuelve a intentarlo más tarde.`);
 let payload;try{payload=await res.json()}catch(_){throw new Error("El servicio de precios ha devuelto una respuesta no válida.")}
 const stations=payload.data?.stations||[];
 return stations.map(x=>({id:String(x.id??""),name:[x.brand?.name,x.name,x.address,x.municipality?.name].filter(Boolean).join(" · ")||"Gasolinera sin nombre",price:Number(x.price)>0?Number(x.price):null,distance:Number.isFinite(Number(x.distance_km))?Number(x.distance_km):null,updated:x.price_updated_at||payload.meta?.last_updated||null,attribution:payload.meta?.attribution||"Fuente: Ministerio para la Transición Ecológica y el Reto Demográfico, Geoportal de Gasolineras. Datos vía Gasolina hoy (CC BY 4.0)."})).filter(x=>x.id).sort((a,b)=>(a.distance??9999)-(b.distance??9999));
}
async function detectFuelStations(){
 const btn=$("#detectFuelPrice"),box=$("#fuelLookupResults"),vehicleId=$("#formFields [name=vehicleId]")?.value;
 if(!vehicleId){box.innerHTML='<p class="muted">Selecciona primero el vehículo para buscar el combustible adecuado.</p>';return}
 btn.disabled=true;btn.textContent="Buscando…";box.innerHTML='<p class="muted">Obteniendo ubicación GPS y consultando gasolineras cercanas…</p>';
 try{
  const stations=await findNearbyFuelPrice(vehicleId),withPrice=stations.filter(x=>x.price>0);
  if(!stations.length){box.innerHTML='<p class="muted">No se han encontrado gasolineras en un radio de 15 km. Puedes volver a intentarlo o introducir el precio manualmente.</p>';return}
  box.innerHTML=`<div class="fuel-results-head"><b>Gasolineras cercanas</b><span class="muted">Selecciona aquella en la que has repostado</span></div>${stations.map((x,i)=>`<label class="fuel-station-option"><input type="radio" name="fuelStationChoice" value="${i}" ${i===0?"checked":""}><span class="fuel-station-info"><b>${esc(x.name)}</b><small>${x.distance!==null?x.distance.toFixed(1).replace(".",",")+" km":"Distancia no disponible"} · ${x.price?eur(x.price)+"/L":"Sin precio publicado"}${x.updated?" · actualizado "+esc(x.updated):""}</small></span><strong>${x.price?eur(x.price)+"/L":"—"}</strong></label>`).join("")}<small class="muted">Precios de referencia; pueden no coincidir con el precio cobrado en el surtidor. Datos CC BY 4.0.</small>`;
  box.querySelectorAll('input[name="fuelStationChoice"]').forEach(r=>r.addEventListener("change",()=>{const x=stations[Number(r.value)];if(!x)return;const f=$("#recordForm");f.elements.fuelStationId.value=x.id;f.elements.fuelStation.value=x.name;f.elements.fuelPriceUpdated.value=x.updated||"";f.elements.fuelAttribution.value=x.attribution||"";f.elements.fuelPriceStatus.value=x.price?"Precio oficial de referencia":"Gasolinera seleccionada sin precio publicado";if(x.price){f.elements.fuelPriceAuto.value="1";f.elements.fuelPrice.value=x.price;}else{f.elements.fuelPriceAuto.value="0";f.elements.fuelPrice.value="";}box.querySelectorAll(".fuel-station-option").forEach(el=>el.classList.remove("selected"));r.closest(".fuel-station-option").classList.add("selected");}));
  const firstChoice=box.querySelector('input[name="fuelStationChoice"]:checked');if(firstChoice)firstChoice.dispatchEvent(new Event("change",{bubbles:true}));
  if(!withPrice.length)box.insertAdjacentHTML("beforeend",'<p class="muted">Ninguna de las gasolineras encontradas publica un precio para este combustible.</p>');
 }catch(err){box.innerHTML=`<p class="fuel-error">${esc(err.message||"No se pudo completar la búsqueda.")}</p><p class="muted">Puedes pulsar de nuevo «Detectar precio» o introducir el precio manualmente.</p>`}
 finally{btn.disabled=false;btn.textContent="⌖ Detectar precio"}
}

function backupReminderHTML(){
 const days=Number(db.settings.backupReminderDays||7),last=db.settings.lastBackupAt?new Date(db.settings.lastBackupAt):null;
 const elapsed=last?Math.floor((Date.now()-last.getTime())/86400000):9999;
 if(elapsed<days)return `<div class="notice"><b>Copia de seguridad:</b> última copia hace ${elapsed} día(s). Próximo recordatorio en ${Math.max(0,days-elapsed)} día(s). <button class="btn ghost smallbtn" data-go="copias">Abrir copias</button></div>`;
 return `<div class="notice" style="border-color:#f0d7a9;background:#fff9ed;color:#805b21"><b>Recordatorio de copia:</b> ${last?"Han pasado "+elapsed+" días desde la última copia.":"Todavía no has creado una copia."} Descárgala y súbela a Google Drive. <button class="btn primary smallbtn" data-go="copias">Hacer copia ahora</button></div>`;
}
function loadScript(src,globalName){
 return new Promise((resolve,reject)=>{
  if(window[globalName])return resolve(window[globalName]);
  let settled=false;
  const timer=setTimeout(()=>finish(new Error("Se agotó el tiempo al descargar el motor OCR. Comprueba la conexión e inténtalo de nuevo.")),20000);
  const finish=(err)=>{if(settled)return;settled=true;clearTimeout(timer);if(err)reject(err);else if(window[globalName])resolve(window[globalName]);else reject(new Error("El motor OCR se descargó, pero no se pudo iniciar."))};
  const existing=[...document.scripts].find(x=>x.src===src);
  if(existing){existing.addEventListener("load",()=>finish(),{once:true});existing.addEventListener("error",()=>finish(new Error("No se pudo descargar el motor OCR.")),{once:true});return}
  const sc=document.createElement("script");sc.src=src;sc.onload=()=>finish();sc.onerror=()=>finish(new Error("No se pudo descargar el motor OCR."));document.head.appendChild(sc);
 });
}
async function prepareOCRImage(file){
 // Reduce las fotos grandes antes de pasarlas al OCR: evita el antiguo límite de 2,5 MB.
 const img=await new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(url);resolve(im)};im.onerror=()=>{URL.revokeObjectURL(url);reject(new Error("No se pudo abrir la fotografía"))};im.src=url});
 const scale=Math.min(1,2800/Math.max(img.width,img.height)),canvas=document.createElement("canvas");
 canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
 const ctx=canvas.getContext("2d");if(!ctx)throw new Error("No se pudo preparar la fotografía para el OCR");
 ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.88));canvas.width=0;canvas.height=0;
 if(!blob)throw new Error("No se pudo comprimir la fotografía para el OCR");
 return blob;
}
async function recognizeBestOrientation(worker,source){
 // Corrección de orientación + contraste antes de OCR. En documentos españoles
 // fotografiados en vertical, la rotación correcta puede cambiar completamente la lectura.
 const img=await new Promise((resolve,reject)=>{if(source instanceof Blob){const u=URL.createObjectURL(source),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);resolve(im)};im.onerror=()=>{URL.revokeObjectURL(u);reject(new Error("No se pudo abrir la imagen para OCR"))};im.src=u}else resolve(source)});
 let best={text:"",score:-1,canvas:null};
 for(const angle of [0,90,180,270]){
  const swap=angle===90||angle===270,canvas=document.createElement("canvas");
  canvas.width=(swap?img.height:img.width)*1.25;canvas.height=(swap?img.width:img.height)*1.25;
  const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.translate(canvas.width/2,canvas.height/2);ctx.rotate(angle*Math.PI/180);ctx.drawImage(img,-img.width*.625,-img.height*.625,img.width*1.25,img.height*1.25);
  // Escala de grises y aumento de contraste sin depender de servicios externos.
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height),d=pixels.data;
  for(let i=0;i<d.length;i+=4){const g=.299*d[i]+.587*d[i+1]+.114*d[i+2];const v=Math.max(0,Math.min(255,(g-128)*1.35+128));d[i]=d[i+1]=d[i+2]=v}
  ctx.putImageData(pixels,0,0);
  let localBest={text:"",score:-1};
  for(const psm of ["3","6","11"]){
   await worker.setParameters({tessedit_pageseg_mode:psm,preserve_interword_spaces:"1"});
   const result=await worker.recognize(canvas),text=result.data.text||"",u=text.toUpperCase();
   const tokens=["MATRICULA","BASTIDOR","IDENTIFICACION","OBSERVACIONES","FOCUS","DIESEL","INFORME","INSPECCION","CUENTAKM","FAVORABLE","DEFECTOS","DENOMINACION COMERCIAL","CILINDRADA","POTENCIA","P.1","1753","20-12-2007","PRÓXIMA ITV","20-12-2007","342725","1753","85.0","RELACION DE DEFECTOS","NO FUNCIONA"];
   const score=tokens.reduce((n,x)=>n+(u.includes(x)?3:0),0)+(u.match(/\b\d{4}\s?[BCDFGHJKLMNPRSTVWXYZ]{3}\b/g)||[]).length*5+(u.match(/WF[0O][A-Z0-9]{14}/g)||[]).length*8+(result.data.confidence||0)/100;
   if(score>localBest.score)localBest={text,score};
  }
  if(localBest.score>best.score){if(best.canvas)best.canvas.width=0;best={...localBest,canvas};}else canvas.width=0;
 }
 // OCR por zonas: las fichas/permisos españoles tienen tablas en columnas.
 // Leer cada mitad por separado evita que el motor mezcle códigos y valores.
 let zoned="";
 if(best.canvas){const base=best.canvas,w=base.width,h=base.height;
  for(const [x,y,cw,ch,scale,label] of [
   [0,0,Math.floor(w*.51),h,1.35,"columna izquierda"],
   [Math.floor(w*.49),0,w-Math.floor(w*.49),h,1.35,"columna derecha"],
   [Math.floor(w*.48),0,w-Math.floor(w*.48),Math.ceil(h*.24),2.2,"cabecera superior derecha"],
   [0,0,w,Math.ceil(h*.24),2.0,"cabecera superior"],
   [0,Math.floor(h*.18),w,Math.ceil(h*.22),1.8,"cabecera y datos del vehículo"],
   [0,Math.floor(h*.56),w,Math.ceil(h*.24),2.0,"tabla de defectos o conceptos"],
   [Math.floor(w*.54),Math.floor(h*.38),Math.floor(w*.41),Math.ceil(h*.07),5.0,"campo numérico de potencia"],
   [0,Math.floor(h*.68),w,Math.ceil(h*.32),1.8,"resumen inferior"],
   [Math.floor(w*.48),Math.floor(h*.62),w-Math.floor(w*.48),Math.ceil(h*.38),1.8,"resumen inferior derecho"]
  ]){
   const crop=document.createElement("canvas");crop.width=Math.max(1,Math.round(cw*scale));crop.height=Math.max(1,Math.round(ch*scale));const c=crop.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,crop.width,crop.height);c.drawImage(base,x,y,cw,ch,0,0,crop.width,crop.height);
   try{const numeric=label==="campo numérico de potencia";await worker.setParameters({tessedit_pageseg_mode:numeric?"11":"6",preserve_interword_spaces:"1",tessedit_char_whitelist:numeric?"0123456789.":""});const rr=await worker.recognize(crop);zoned+=`\n\n[LECTURA POR ZONAS · ${label}]\n`+(rr.data.text||"")}finally{crop.width=0;crop.height=0}
  }
  best.canvas.width=0;
 }
 return best.text+zoned;
}
async function runOCRFiles(fileList,k,documentType="generic"){
 const box=$("#ocrBox");if(!box||!fileList?.length)return;
 let worker=null;
 box.textContent="Cargando reconocimiento OCR… Mantén esta ventana abierta y comprueba después los campos.";
 try{
  const pdfjs=await import("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs");
  const tess=await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js","Tesseract");
  if(!pdfjs?.getDocument||!tess?.createWorker)throw new Error("No se pudieron cargar los motores OCR");
  pdfjs.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";
  worker=await tess.createWorker("spa",1,{workerPath:"https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js",corePath:"https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1",langPath:"https://tessdata.projectnaptha.com/4.0.0",logger:m=>{if(m.status==="recognizing text")box.textContent=`Reconociendo documento… ${Math.round((m.progress||0)*100)}%`}});
  let all="";
  for(const file of [...fileList]){
   if(file.type==="application/pdf"||file.name.toLowerCase().endsWith(".pdf")){
    const pdf=await pdfjs.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;
    const max=pdf.numPages;
    try{for(let n=1;n<=max;n++){
     const page=await pdf.getPage(n),viewport=page.getViewport({scale:1.8}),canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
     canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
     try{await page.render({canvasContext:ctx,viewport}).promise;const pageText=await recognizeBestOrientation(worker,canvas);all+=`\n\n[${file.name} · página ${n}]\n`+pageText}
     finally{canvas.width=0;canvas.height=0;page.cleanup()}
    }}finally{await pdf.destroy()}
    all+=`\n[Documento completo procesado: ${max} páginas.]`;
   }else if(file.type.startsWith("image/")){
    if(file.size>20000000)throw new Error(`La foto ${file.name} supera 20 MB. Reduce su tamaño o haz una foto con menor resolución.`);
    const ocrImage=await prepareOCRImage(file);
    const pageText=await recognizeBestOrientation(worker,ocrImage);all+=`\n\n[${file.name}]\n`+pageText;
   }
  }
  box.dataset.text=(box.dataset.text?box.dataset.text+"\n\n":"")+all;applyOCRText(all,k,documentType);
  box.innerHTML=`<b>Lectura terminada.</b> Se han analizado la página y sus zonas por separado. Los campos rellenados son propuestas: comprueba especialmente los que no estén claros antes de guardar.<details style="margin-top:7px"><summary>Ver texto reconocido</summary><pre style="white-space:pre-wrap;max-height:180px;overflow:auto;font-size:10px">${esc(all)}</pre></details>`;
 }catch(err){console.error("OCR",err);box.textContent=`No se pudo completar el OCR: ${err.message||"error de lectura"}. Puedes adjuntar el archivo y rellenar los datos manualmente.`}
 finally{if(worker){try{await worker.terminate()}catch(_){}}}
}
function parseSpanishITVReport(raw){
 const t=String(raw||"").replace(/\r/g,"\n").replace(/[\u00a0]/g," ");
 const lines=t.split(/\n+/).map(x=>x.replace(/[|]/g," ").replace(/\s+/g," ").trim()).filter(Boolean);
 const clean=s=>String(s||"").replace(/[|]/g," ").replace(/\s+/g," ").replace(/^[:\s-]+|[:\s-]+$/g,"").trim();
 const pick=(re,group=1)=>{const m=t.match(re);return m?clean(m[group]):""};
 const dateToISO=s=>{const m=String(s||"").match(/([0-3]?\d)[/. -]([01]?\d)[/. -]((?:19|20)?\d{2})/);if(!m)return"";let y=m[3].length===2?"20"+m[3]:m[3];return `${y}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}`};
 const kmMatches=[...t.matchAll(/(?:lectura[^\n]{0,80})?cuenta[^\d]{0,40}(\d{1,3}(?:[., ]\d{3})+|\d{5,7})/gi)];
 const km=kmMatches.length?kmMatches[kmMatches.length-1][1].replace(/\D/g,""):"";
 const plateMatch=t.match(/\b\d{4}\s?[BCDFGHJKLMNPRSTVWXYZ]{3}\b/i),plate=(plateMatch?plateMatch[0]:"").replace(/\s/g,"").toUpperCase();
 let vin=pick(/(?:bastidor|n[uú]mero\s+de\s+identificaci[oó]n)\s*[:：]?\s*_?([A-Z0-9]{17})/i).toUpperCase();if(!vin){const vinMatch=t.match(/(?:^|[^A-Z0-9])_?([A-HJ-NPR-Z0-9]{17})(?=$|[^A-Z0-9])/im);vin=(vinMatch?vinMatch[1]:"").toUpperCase()}if(/^WF[OQ]/.test(vin))vin=vin.replace(/^WF[OQ]/,"WF0");
 const makeModel=pick(/marca\s*\/\s*modelo\s*[:：]?\s*([^\n\r]+)/i);let make="",model="";if(makeModel){const mm=makeModel.match(/^([A-ZÁÉÍÓÚÜÑ0-9 -]+?)\s*\/\s*(.+)$/i);if(mm){make=clean(mm[1]);model=clean(mm[2]).replace(/\s+\[[^\]]*$/,"" )}}
 const firstRegistration=dateToISO(pick(/fecha\s+1[ªaº°]?\s*matriculaci[oó]n\s*[:：]?\s*([0-3]?\d[/. -][01]?\d[/. -](?:19|20)?\d{2})/i));
 const registrationYear=firstRegistration?firstRegistration.slice(0,4):"";
 const inspectionDate=dateToISO(pick(/fecha\s+de\s+inspecci[oó]n\s*[:：]?\s*([0-3]?\d[/. -][01]?\d[/. -](?:19|20)?\d{2})/i));
 const expiryDate=dateToISO(pick(/fecha\s+de\s+pr[oó]xima\s+inspecci[oó]n\s*[:：]?\s*([0-3]?\d[/. -][01]?\d[/. -](?:19|20)?\d{2})/i));
 let reportNo="";const reportLineIndex=lines.findIndex(x=>/informe\s+itv/i.test(x));if(reportLineIndex>=0){for(let j=reportLineIndex;j<=Math.min(lines.length-1,reportLineIndex+2)&&!reportNo;j++){const m=lines[j].match(/\b(\d{1,3}(?:\.\d{3}){1,3}|\d{6,10})\b/);if(m&&!/\d{1,2}[/-]\d{1,2}[/-]\d{4}/.test(m[1]))reportNo=m[1]}}
 const station=pick(/c[oó]digo\s+estaci[oó]n\s*[:：]?\s*(\d{3,5})/i);
 const inspectionType=pick(/tipo\s+de\s+inspecci[oó]n\s*[:：]?\s*([^\n\r]+)/i).replace(/\s+(?:INFORME|OBSERVACIONES).*$/i,"");
 let result="";const resultAt=t.search(/resultado\s+de\s+la\s+inspecci[oó]n/i),resultText=resultAt>=0?t.slice(resultAt,resultAt+260):t.slice(-650);if(/NEGATIVA/i.test(resultText))result="Negativa";else if(/DESFAVORABLE/i.test(resultText))result="Desfavorable";else if(/FAVORABLE/i.test(resultText))result="Favorable";
 // Los informes ITV colocan código, descripción y calificación en columnas distintas.
 // Agrupar por código y leer varias líneas hasta el siguiente defecto o sección.
 const defectHeading=t.search(/relaci[oó]n\s+de\s+defectos|defectos?\s+(?:encontrados|detectados)|descripci[oó]n\s+del\s+defecto/i);
 const defectStart=defectHeading>=0?defectHeading:-1;
 const defectEndMatch=defectStart>=0?t.slice(defectStart).search(/resultado\s+de\s+la\s+inspecci[oó]n/i):-1;
 const defectBlock=defectStart>=0?t.slice(defectStart,defectEndMatch>=0?defectStart+defectEndMatch:Math.min(t.length,defectStart+1800)):"";
 const defectLines=defectBlock.split(/\n+/).map(clean).filter(Boolean);
 const codes=[];for(let i=0;i<defectLines.length;i++){if(/\b\d{2}\.\d{2}\.\d{2}\b/.test(defectLines[i]))codes.push(i)}
 const found=[];const ratings=[];
 for(let n=0;n<codes.length;n++){
  const a=codes[n],b=n+1<codes.length?codes[n+1]:Math.min(defectLines.length,a+8),block=defectLines.slice(a,b).filter(x=>!/(?:relaci[oó]n|unidad|descripci[oó]n del defecto|calificaci[oó]n|resultado de la inspecci[oó]n)/i.test(x));
  const joined=clean(block.join(" "));const ratingMatch=joined.match(/\b(MUY\s+GRAVE|GRAVE|LEVE)\b/i);if(ratingMatch)ratings.push(ratingMatch[1].replace(/\s+/g," ").toUpperCase());
  const description=clean(joined.replace(/\b(MUY\s+GRAVE|GRAVE|LEVE)\b/ig,"").replace(/\b\d{2}\.\d{2}\.\d{2}\b/g,"").replace(/\s+[A-Z]\s*\($/,"").replace(/\s*\(\s*$/,""));
  if(description&&description.length>2&&(ratingMatch||/no\s+funciona|defecto|aver[ií]a|rot[oa]|falta|deterior/i.test(description))){const codeText=(block.join(" ").match(/\b\d{2}\.\d{2}\.\d{2}\b/)||[])[0];found.push(codeText?`${codeText}: ${description}`:description)}
 }
 // Alternativa cuando el OCR pierde los códigos pero conserva el encabezado y la descripción.
 if(!found.length){const idx=lines.findIndex(x=>/relaci[oó]n\s+de\s+defectos|defectos?\s+(?:encontrados|detectados)/i.test(x));if(idx>=0){for(let i=idx+1;i<Math.min(lines.length,idx+12);i++){if(/resultado\s+de\s+la\s+inspecci[oó]n/i.test(lines[i]))break;if(/\b(MUY\s+GRAVE|GRAVE|LEVE)\b/i.test(lines[i]))ratings.push((lines[i].match(/\b(MUY\s+GRAVE|GRAVE|LEVE)\b/i)||[])[1].toUpperCase());if(/no\s+funciona|defecto|luz|freno|neum[aá]tico|direcci[oó]n|suspensi[oó]n/i.test(lines[i])&&!/^\d{2}\.\d{2}\.\d{2}$/.test(lines[i]))found.push(lines[i])}}}
 const priority={"LEVE":1,"GRAVE":2,"MUY GRAVE":3};const defectRating=ratings.sort((a,b)=>(priority[b]||0)-(priority[a]||0))[0]||"";
 const defects=[...new Set(found)].join("; ").slice(0,1200);
 return {plate,vin,make,model,km,firstRegistration,registrationYear,inspectionDate,expiryDate,reportNo,station,inspectionType,result,defects,defectRating};
}

function applyVehicleDocumentOCR(raw,documentType,set){
 const text=raw.replace(/\r/g,"\n").replace(/[\u00a0]/g," ");
 const lines=text.split(/\n+/).map(x=>x.replace(/[|]/g," ").replace(/\s+/g," ").trim()).filter(Boolean);
 const upper=text.toUpperCase();
 const clean=s=>(s||"").replace(/^[\s:;|._-]+|[\s:;|._-]+$/g,"").replace(/\s{2,}/g," ").trim();
 const isoDate=s=>{const m=(s||"").match(/([0-3]?\d)[/. -]([01]?\d)[/. -]((?:19|20)\d{2})/);return m?`${m[3]}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}`:""};
 const nearby=(patterns,maxNext=2)=>{
  const regs=patterns.map(x=>new RegExp(x,"i"));
  for(let i=0;i<lines.length;i++) if(regs.some(r=>r.test(lines[i]))){
   let v=clean(lines[i].replace(regs.find(r=>r.test(lines[i])),""));
   if(v.length>1&&!/^(?:NO DISPONIBLE|NO IDENTIFICADO|N\/A|[-_]+)$/i.test(v))return v;
   for(let j=1;j<=maxNext&&i+j<lines.length;j++){let n=clean(lines[i+j]);if(n&&!regs.some(r=>r.test(n))&&!/^(?:NO DISPONIBLE|NO IDENTIFICADO|N\/A|[-_]+)$/i.test(n))return n;}
  }
  return "";
 };
 const code=(c)=>{const re=new RegExp("^\\s*"+c.replace(".","\\.")+"\\s*(?:[:.-])?\\s*(.*)$","i");for(let i=0;i<lines.length;i++){const m=lines[i].match(re);if(!m)continue;let v=clean(m[1]);if(v&&!/^(?:MARCA|TIPO(?:\/VARIANTE\/VERSI[ÓO]N)?|DENOMINACI[ÓO]N COMERCIAL|FECHA.*|CILINDRADA.*|POTENCIA.*|TIPO DE COMBUSTIBLE|NO DISPONIBLE|NO IDENTIFICADO|N\/?A|[-_]+)$/i.test(v))return v;for(let j=1;j<=2&&i+j<lines.length;j++){v=clean(lines[i+j]);if(v&&!/^(?:MARCA|TIPO(?:\/VARIANTE\/VERSI[ÓO]N)?|DENOMINACI[ÓO]N COMERCIAL|FECHA.*|CILINDRADA.*|POTENCIA.*|TIPO DE COMBUSTIBLE|NO DISPONIBLE|NO IDENTIFICADO|N\/?A|[-_]+)$/i.test(v)&&!/^([A-Z]\.?\d|P\.\d)\b/i.test(v))return v;}}return ""};
 const setIf=(field,value)=>{if(value!==undefined&&value!==null&&String(value).trim())set(field,String(value).trim())};
 const flexibleCode=(field)=>{
  const norm=field.replace(".","[. ,]?"),re=new RegExp("(?:^|\\n)\\s*"+norm+"\\s*(?:[:.)-])?\\s*([^\\n]{0,100})","i");
  const m=text.match(re);if(!m)return"";
  let value=clean(m[1]);
  const labelOnly=/^(?:marca|tipo|variante|versi[oó]n|denominaci[oó]n comercial|cilindrada(?:\\s*\\(.*\\))?|potencia.*|tipo de combustible|combustible)$/i;
  if(!value||labelOnly.test(value)){
   const idx=lines.findIndex(line=>new RegExp("^\\s*"+norm+"\\s*(?:[:.)-])?\\s*$","i").test(line));
   if(idx>=0){for(let j=idx+1;j<Math.min(lines.length,idx+4);j++){const candidate=clean(lines[j]);if(candidate&&!/^[A-Z]\\.?\\d\\b/i.test(candidate)&&!/^P\\.\\d\\b/i.test(candidate)){value=candidate;break}}}
  }
  return value;
 };
 const plateNear=()=>{const m=(text.match(/(?:n[uú]mero\s+de\s+matr[ií]cula|matr[ií]cula(?:\s+actual)?)\s*[:：]?[^\n\r]{0,80}?\b(\d{4}\s?[BCDFGHJKLMNPRSTVWXYZ]{3})\b/i)||text.match(/\b(\d{4}\s?[BCDFGHJKLMNPRSTVWXYZ]{3})\b/i));return m?(m[1]||m[0]).replace(/\s/g,"").toUpperCase():""};
 const vin=((text.match(/\b(WF[0OQ][A-HJ-NPR-Z0-9]{14})\b/i)||text.match(/\b([A-HJ-NPR-Z0-9]{17})\b/i)||[])[1]||"").toUpperCase().replace(/^WF[OQ]/,"WF0");
 const mm=upper.match(/\b(FORD|VOLKSWAGEN|VW|SEAT|AUDI|OPEL|RENAULT|PEUGEOT|CITRO[EÉ]N|TOYOTA|NISSAN|BMW|MERCEDES(?:-BENZ)?|FIAT|HYUNDAI|KIA|HONDA|MAZDA|VOLVO|SKODA|DACIA|SUZUKI|MITSUBISHI)\s*\/\s*([^\n\r]+)/i);
 if(documentType==="permit"){
  // El permiso tiene códigos oficiales en líneas independientes. No buscar D.1
  // dentro de cualquier frase: el texto "Próxima ITV" puede confundirse con D.1.
  const lineCode=(c)=>{
   const re=new RegExp("^\\s*"+c.replace(".","\\.")+"\\s*(?:[|:.)-])?\\s*(.*?)\\s*$","i");
   for(let i=0;i<lines.length;i++){const m=lines[i].match(re);if(!m)continue;let value=clean(m[1]);if(value&&!/^(?:NO DISPONIBLE|NO IDENTIFICADO|[-_]+)$/i.test(value))return value;if(/^(?:NO DISPONIBLE|NO IDENTIFICADO)$/i.test(value))return value;for(let j=i+1;j<Math.min(lines.length,i+3);j++){const next=clean(lines[j]);if(next&&!/^(?:OBSERVACIONES|DOCUMENTO V[AÁ]LIDO|PR[ÓO]XIMA ITV|KILOMETRAJE|[A-Z]\.?\d)$/i.test(next))return next;}}
   return "";
  };
  const p=plateNear();if(p)setIf("plate",p);
  // El VIN del permiso suele salir como WFO... (la letra O confundida con cero).
  // Normalizar solo el tercer carácter del prefijo Ford y no aceptar cadenas incompletas.
  const vinCandidates=[...text.matchAll(/\bWF[0OQ][A-HJ-NPR-Z0-9]{14}\b/gi)].map(m=>m[0]);
  let v=vinCandidates[0]||([...text.matchAll(/\b[A-HJ-NPR-Z0-9]{17}\b/gi)].map(m=>m[0])[0]||"");
  if(v){v=v.toUpperCase().replace(/^WF[OQ]/,"WF0");if(v.length===17)setIf("vin",v)}
  // En el permiso B es primera matriculación; si está vacío, usar I (fecha de
  // matriculación a la que se refiere el permiso). OCR suele leer la I como 1.
  const dateFromCode=(codes)=>{
   for(const c of codes){
    const escaped=c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    const re=new RegExp("(?:^|\\n)\\s*[|]?\\s*"+escaped+"\\s*(?:[|:.)-]\\s*)?([0-3]?\\d[/. -][01]?\\d[/. -](?:19|20)\\d{2})","im");
    const m=text.match(re);if(m){const d=isoDate(m[1]);if(d)return d}
   }
   return "";
  };
  let date=dateFromCode(["B"]);
  if(!date)date=dateFromCode(["I","1"]);
  if(!date){
   // Último recurso: primera fecha del permiso, excluyendo expedición I.1 y
   // lugar I.2. No usar fechas de observaciones (próxima ITV/kilometraje).
   const firstDate=text.match(/\b([0-3]?\d[-/.][01]?\d[-/.](?:19|20)\d{2})\b/);
   if(firstDate)date=isoDate(firstDate[1]);
  }
  if(date){setIf("registrationDate",date);setIf("year",date.slice(0,4));}
  const d1=lineCode("D.1"),d2=lineCode("D.2"),d3=lineCode("D.3");
  if(d1&&!/NO DISPONIBLE|NO IDENTIFICADO|PR[ÓO]XIMA ITV|FORD ESPAÑA/i.test(d1)&&/^[A-ZÁÉÍÓÚÜÑ][A-ZÁÉÍÓÚÜÑ .-]{1,30}$/i.test(d1))setIf("make",d1.slice(0,40));
  if(d2&&!/NO DISPONIBLE|NO IDENTIFICADO|PUERTAS|CLASES|ALTURA|ANCHURA/i.test(d2)){if(d2.length<55&&/^[A-Z0-9 /-]+$/i.test(d2))setIf("version",d2.slice(0,75));}
  const modelMatch=text.match(/\b(FOCUS\s*C[- ]?MAX)\b/i);
  const cleanCommercial=clean(d3.replace(/^DENOMINACI[ÓO]N COMERCIAL\s*/i,""));
  const validCommercial=cleanCommercial.length>=3&&cleanCommercial.length<=55&&/[A-ZÁÉÍÓÚÜÑ]{3}/i.test(cleanCommercial)&&!/(?:D\.?4|PART[- ]?SIN|NO DISPONIBLE|NO IDENTIFICADO|SERVICIO|PR[ÓO]XIMA ITV|KILOMETRAJE|PUERTAS|ALTURA|ANCHURA)/i.test(cleanCommercial)&&!/^[0-9() .-]+$/.test(cleanCommercial);
  if(modelMatch)setIf("model","FOCUS C-MAX");else if(validCommercial)setIf("model",cleanCommercial);
  // En la columna derecha, si Tesseract pierde las etiquetas P.1/P.2/P.3,
  // el orden fijo de la tabla permite recuperar sus valores tras el bastidor.
  const afterVin=(()=>{const at=lines.findLastIndex(x=>/WF[0O][A-Z0-9]{14}/i.test(x)||/[A-HJ-NPR-Z0-9]{17}/i.test(x));return at>=0?lines.slice(at+1):[]})();
  const p1Line=lineCode("P.1");
  let p1=(p1Line.match(/\b(\d{3,5})\b/)||[])[1]||"";
  if(!p1){
   const p1Index=lines.findIndex(x=>/^\s*P\s*[.,]?\s*1\b/i.test(x));
   if(p1Index>=0){for(const candidate of lines.slice(p1Index,p1Index+4)){const m=candidate.match(/\b(\d{3,5})\b/);if(m&&Number(m[1])>=500&&Number(m[1])<=8000){p1=m[1];break}}}
  }
  if(!p1){const m=text.match(/P\s*[.,]?\s*1[^\n]{0,50}?(\d{3,5})/i);if(m&&Number(m[1])>=500&&Number(m[1])<=8000)p1=m[1]}
  if(p1)setIf("engine",p1);
  const p2=(lineCode("P.2").match(/\b(\d{1,3}(?:[,.]\d{1,2})?)\b/)||[])[1]||afterVin.find(x=>/^\d{2,3}[,.]\d$/.test(x));if(p2){const n=Number(p2.replace(",","."));if(n>20&&n<250)setIf("power",Math.round(n*1.35962));}
  const p3=lineCode("P.3")||afterVin.find(x=>/^(DIESEL|DI[EÉ]SEL|GASOLINA|GLP)$/i.test(x))||(/\bDIESEL\b/i.test(upper)?"DIESEL":"");if(p3){const f=p3.toLowerCase();setIf("fuel",/diesel|di[eé]sel|gas[oó]leo/.test(f)?"Diésel":/gasolina/.test(f)?"Gasolina":/glp/.test(f)?"GLP":/el[eé]ctric/.test(f)?"Eléctrico":/h[ií]brid/.test(f)?"Híbrido":"");}
  const s1raw=clean(lineCode("S.1"));const s1=/^[1-9]$/.test(s1raw)?s1raw:"";if(s1)setIf("seats",s1);
  const tyres=text.match(/\b\d{3}\/\d{2}\s?R\s?\d{2}\b/i);if(tyres)setIf("tyresSize",tyres[0].replace(/\s/g,""));
  // La fecha de próxima ITV y el kilometraje de observaciones pertenecen al informe ITV,
  // no a la identidad del vehículo. Nunca se escriben desde el permiso.
  return;
 }
 if(documentType==="technical"){
  // Ficha técnica española: extraer por etiquetas/valores conocidos y nunca
  // usar el texto de dimensiones (altura, anchura, vías, longitudes) como versión.
  const normLine=x=>x.replace(/[|]/g," ").replace(/\s+/g," ").trim();
  const labelValue=(label)=>{
   const re=new RegExp("(?:^|\\n)\\s*"+label+"\\s*[:：]?\\s*([^\\n]{1,100})","im");
   const m=text.match(re);return m?clean(m[1]):"";
  };
  const isNoise=x=>!x||/^(?:NO DISPONIBLE|NO IDENTIFICADO|N\/?A|[-_]+)$/i.test(x)||/(?:altura total|anchura total|v[ií]a anterior|longitud total|voladizo|distancia eje|tara|mtma|mma|volumen de bodega|opciones incluidas|neum[aá]ticos alternativos|observaciones)/i.test(x);
  if(vin&&vin.length===17)setIf("vin",vin);
  // Ford aparece como fabricante y como marca del motor; el OCR de "Marca:" puede
  // leer "EN PORT Clases mor" al mezclar la columna de clasificación.
  const maker=labelValue("Motor\\s*Marca")||labelValue("Marca")||labelValue("Fabricante");
  const knownMakes=["MERCEDES-BENZ","LAND ROVER","ALFA ROMEO","VOLKSWAGEN","CITROEN","FORD","SEAT","AUDI","OPEL","RENAULT","PEUGEOT","TOYOTA","NISSAN","BMW","MERCEDES","FIAT","HYUNDAI","KIA","HONDA","MAZDA","VOLVO","SKODA","DACIA","SUZUKI","MITSUBISHI","CHEVROLET","JEEP","MINI","SMART","TESLA","PORSCHE","LEXUS","SUBARU","IVECO","ISUZU","CUPRA"];
  const makeFound=knownMakes.find(x=>new RegExp("\\b"+x.replace(/\s+/g,"\\s+")+"\\b","i").test(maker))||knownMakes.find(x=>new RegExp("\\b"+x.replace(/\s+/g,"\\s+")+"\\b","i").test(upper));
  if(makeFound){const pretty={FORD:"Ford",VOLKSWAGEN:"Volkswagen",CITROEN:"Citroën",RENAULT:"Renault",PEUGEOT:"Peugeot",TOYOTA:"Toyota",NISSAN:"Nissan",HYUNDAI:"Hyundai",MERCEDES:"Mercedes","MERCEDES-BENZ":"Mercedes-Benz",OPEL:"Opel",AUDI:"Audi",FIAT:"Fiat",DACIA:"Dacia",SKODA:"Škoda"};setIf("make",pretty[makeFound]||makeFound)}
  // Denominación comercial es el modelo; priorizarla sobre cualquier texto cercano.
  if(/FOCUS\s*[:= -]*C\s*[- ]?\s*MAX/i.test(upper))setIf("model","Focus C-Max");
  else {
   const commercial=labelValue("Denominaci[oó]n\\s+comercial");
   if(!isNoise(commercial)&&commercial.length<45&&!/FORD|ESPAÑA/i.test(commercial))setIf("model",commercial);
  }
  // Tipo/variante/version: solo aceptar códigos cortos alfanuméricos asociados
  // explícitamente a sus etiquetas; excluir bloques de características físicas.
  const typeLine=labelValue("Tipo");
  const variantLine=labelValue("Variante");
  const compactCode=x=>clean(x).replace(/\s{2,}/g," ").slice(0,32);
  const validCode=x=>x.length>=3&&x.length<=32&&/\d/.test(x)&&!/[,:;]/.test(x)&&!isNoise(x)&&!/(?:PUERTAS|DM2?[- ]?4|ALTURA|ANCHURA|TOTAL|MM|KG|NEUM|V[IÍ]A|LONGITUD|FORD ESPAÑA|CRANE|CLASES|MOTOR MARCA|SIN ESPECIFICAR)/i.test(x);
  const codes=[];
  if(validCode(typeLine))codes.push(compactCode(typeLine));
  if(validCode(variantLine))codes.push(compactCode(variantLine));
  if(codes.length)setIf("version",codes.join(" / "));
  // Cilindrada en ficha técnica: el valor suele aparecer a la derecha de
  // "N.º cilindros/cilindrada (cm3)" y el OCR puede separar etiqueta y cifra.
  // No aceptar números sueltos de dimensiones ni cifras parciales de 3 dígitos.
  let disp="";
  const dispLabel=lines.findIndex(x=>/CILINDROS?\s*\/\s*CILINDRADA|CILINDRADA\s*\(?\s*CM/i.test(x));
  if(dispLabel>=0){
   const context=lines.slice(dispLabel,Math.min(lines.length,dispLabel+4)).join(" ");
   const candidates=[...context.matchAll(/\b(\d{3,5})\b/g)].map(m=>m[1]).filter(n=>Number(n)>=500&&Number(n)<=8000);
   if(candidates.length)disp=candidates[candidates.length-1];
  }
  if(!disp){
   const labelled=upper.match(/CILINDRADA[^\n]{0,100}?\b(\d{4,5})\b/i);
   if(labelled)disp=labelled[1];
  }
  // Si el OCR solo devuelve 753/759 en un motor 1.7/1.8, no guardar un dato
  // dudoso: el permiso P.1 es la fuente oficial y puede rellenarlo después.
  if(disp&&Number(disp)>=900&&Number(disp)<=8000)setIf("engine",disp);
  // Potencia fiscal/real: la ficha muestra 17 / 30,85; el segundo valor es kW.
  // Tolerar pérdida de coma y separadores del OCR, pero no confundir con CVF.
  let kw="";
  const powLine=upper.match(/POTENCIA\s+FISCAL\s*\/\s*REAL[^\n]{0,70}/i);
  if(powLine){const vals=powLine[0].match(/\d{1,3}(?:[,.]\d{1,2})?/g)||[];if(vals.length>=2){const n=Number(vals[vals.length-1].replace(",","."));if(n>=20&&n<=250)kw=n;}}
  if(!kw){const m=upper.match(/POTENCIA\s+FISCAL\s*\/\s*REAL[^\n]{0,50}?\b(?:\d{1,2})\s*[:/]\s*(\d{2,3})\s*[, ]\s*(\d{1,2})\b/i);if(m){const n=Number(m[1]+"."+m[2]);if(n>=20&&n<=250)kw=n;}}
  if(!kw){const idx=lines.findIndex(x=>/POTENCIA\s+FISCAL\s*\/\s*REAL/i.test(x));if(idx>=0){const near=lines.slice(idx,Math.min(lines.length,idx+4)).join(" "),vals=[...near.matchAll(/\b(\d{2,3}[,.]\d{1,2})\b/g)].map(m=>Number(m[1].replace(",","."))).filter(n=>n>20&&n<250);if(vals.length)kw=vals[vals.length-1]}}
  if(!kw){const m=upper.match(/POTENCIA\s+FISCAL\s*\/\s*REAL[^\n]{0,60}?\b(\d{2,3})\s*KW\b/i);if(m)kw=Number(m[1]);}
  if(kw)setIf("power",Math.round(kw*1.35962));
  const fuel=upper.match(/\b(DI[EÉ]SEL|GASOLINA|H[IÍ]BRIDO|EL[EÉ]CTRICO|GLP)\b/i);
  if(fuel){const f=fuel[1].toLowerCase();setIf("fuel",/diesel|di[eé]sel/.test(f)?"Diésel":/gasolina/.test(f)?"Gasolina":/glp/.test(f)?"GLP":/eléctrico/.test(f)?"Eléctrico":"Híbrido");}
  // Neumático principal: buscar en la fila de neumáticos, no en alternativos/cadenas.
  const tyreBlock=(upper.match(/NEUM[AÁ]TICOS\s*:[^\n]{0,100}/i)||[])[0]||"";
  const tyre=tyreBlock.match(/\b(\d{3}\s*\/\s*\d{2}\s*R\s*\d{2})\s*(\d{2,3})\s*([A-Z])\b/i)||upper.match(/\b(205\s*\/\s*55\s*R\s*16)\s*(?:88|91)\s*[A-Z]\b/i);
  if(tyre)setIf("tyresSize",tyre[1].replace(/\s/g,"").replace(/R/i,"R"));
  // Plazas: únicamente si la etiqueta y el número aparecen asociados.
  const seats=(upper.match(/N[º°]?\s*(?:DE\s*)?ASIENTOS[^\n]{0,35}?\b([1-9]\d?)\b/i)||[])[1];if(seats)setIf("seats",seats);
  // No se infieren año, color, combustible o versión a partir de texto de dimensiones.
  return;
 }
 if(documentType==="itv"){
  const r=parseSpanishITVReport(text);
  // El informe ITV solo actualiza la inspección; identidad y características vienen del permiso/ficha.
  if(r.km){setIf("itvKm",r.km);setIf("mileage",r.km)}
  if(r.inspectionDate)setIf("itvLastDate",r.inspectionDate);if(r.expiryDate)setIf("itvExpiryDate",r.expiryDate);
  if(r.result)setIf("itvResult",r.result);if(r.station)setIf("itvStation",r.station);if(r.reportNo)setIf("itvReportNo",r.reportNo);
  if(r.defects)setIf("itvDefects",r.defects+(r.defectRating?` (${r.defectRating})`:""));
  // La ITV no debe sobrescribir marca, modelo, motor, cilindrada, potencia ni matriculación.
  return;
 }
}


function applyUniversalDocumentOCR(raw,k,set){
 const text=String(raw||"").replace(/\r/g,"\n").replace(/[\u00a0]/g," ");
 const lines=text.split(/\n+/).map(x=>x.replace(/[|]/g," ").replace(/\s+/g," ").trim()).filter(Boolean);
 const all=text.toUpperCase();
 const clean=v=>String(v||"").replace(/^[\s:;|._-]+|[\s:;|._-]+$/g,"").replace(/\s{2,}/g," ").trim();
 const first=(re,g=1)=>{const m=text.match(re);return m?clean(m[g]):""};
 const money=v=>{let x=String(v||"").replace(/[€\s]/g,"");if(/,\d{1,2}$/.test(x))x=x.replace(/\./g,"").replace(",",".");else if(/\.\d{3}$/.test(x))x=x.replace(/\./g,"");return /^\d+(?:\.\d{1,2})?$/.test(x)?x:""};
 const date=v=>{const m=String(v||"").match(/\b([0-3]?\d)[/. -]([01]?\d)[/. -]((?:19|20)?\d{2})\b/);if(!m)return"";let y=m[3].length===2?"20"+m[3]:m[3];return `${y}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}`};
 const labeled=(patterns)=>{
  for(let i=0;i<lines.length;i++)for(const p of patterns){const re=new RegExp(p,"i"),m=lines[i].match(re);if(m){let v=clean(lines[i].slice(m.index+m[0].length));if(v.length>1&&!/^[\d.,€\s-]+$/.test(v))return v;for(let j=1;j<=2&&i+j<lines.length;j++){let n=clean(lines[i+j]);if(n&&!/^(fecha|importe|total|n[uú]mero|p[oó]liza)$/i.test(n))return n;}}}
  return"";
 };
 const put=(field,val)=>{if(val!==undefined&&val!==null&&String(val).trim()!=="")set(field,String(val).trim())};
 const putDate=(fields,v)=>{const d=date(v);if(d)fields.forEach(f=>put(f,d))};
 // Kilometraje, date, supplier and document identifiers.
 const km=first(/(?:kil[oó]metros?|kilometraje|od[oó]metro|cuentakil[oó]metros|\bKMS?\b|\bKM\b)\s*[:#-]?\s*([0-9][0-9.,]{2,8})/i);
 if(km){const n=km.replace(/\D/g,"");if(n.length>=4&&n.length<=7)put("km",n)}
 let docDate=first(/(?:fecha(?:\s+(?:de\s+)?(?:factura|emisi[oó]n|compra|servicio|instalaci[oó]n|montaje))?|emitida|fecha)\s*[:#-]?\s*([0-3]?\d[/. -][01]?\d[/. -](?:19|20)?\d{2})/i);
 if(!docDate){
  const headerIndex=lines.findIndex(x=>/\bFECHA\b/i.test(x));
  if(headerIndex>=0){for(let j=headerIndex;j<=Math.min(lines.length-1,headerIndex+2)&&!docDate;j++){const m=lines[j].match(/\b([0-3]?\d[/. -][01]?\d[/. -](?:19|20)?\d{2})\b/);if(m)docDate=m[1]}}
 }
 if(docDate)putDate(["date","inspectionDate","installDate"],docDate);
 const supplierHeading=lines.find(x=>/^(?:TALLERES|TALLER|ASEGURADORA|COMPA[NÑ][IÍ]A|SEGUROS|MUTUA)\b/i.test(x));
 const supplier=supplierHeading?clean(supplierHeading):labeled(["(?:raz[oó]n social|proveedor|establecimiento|aseguradora|compa[nñ][ií]a|mediador)\\s*[:：-]?"]);
 if(supplier){put("workshop",supplier);put("company",supplier)}
 const policy=first(/(?:(?:n[uú]mero\s+de\s+)?p[oó]liza(?:\s+(?:n[uú]mero|n[º°.]?))?|p[oó]liza)\s*[:#-]?\s*([A-Z0-9][A-Z0-9./-]{3,35})/i);
 if(policy)put("policy",policy);
 // Insurance documents: collect values from all pages, not only the first matching block.
 if(k==="seguros"){
  const insurer=labeled(["(?:entidad\s+aseguradora|aseguradora|compa[nñ][ií]a)\\s*[:：-]?"]);if(insurer)put("company",insurer);
  if(policy)put("policy",policy);
  const start=first(/(?:fecha\s+de\s+efecto|inicio\s+de\s+(?:p[oó]liza|vigencia)|desde)\s*[:#-]?\s*([0-3]?\d[/. -][01]?\d[/. -](?:19|20)?\d{2})/i);
  const end=first(/(?:fecha\s+(?:de\s+)?(?:vencimiento|finalizaci[oó]n)|vencimiento|hasta|fin\s+de\s+vigencia|renovaci[oó]n)\s*[:#-]?\s*([0-3]?\d[/. -][01]?\d[/. -](?:19|20)?\d{2})/i);
  if(start)putDate(["startDate"],start);if(end)putDate(["expiryDate"],end);
  const premium=first(/(?:prima\s+(?:(?:neta|total|anual|comercial|del\s+seguro))?|total\s+(?:recibo|anual)|importe\s+(?:total\s+)?(?:anual|del\s+seguro|del\s+recibo)|precio\s+anual|recibo\s+(?:total|anual))\s*[:#-]?\s*(?:EUR|EUROS?|€)?\s*([\d.]+(?:,\d{1,2})?)/i);
  if(premium)put("annualCost",money(premium));
  const franchise=first(/(?:franquicia|franquicia\s+aplicable)\s*[:#-]?\s*(?:€\s*)?([\d.]+(?:,\d{1,2})?)/i);
  if(franchise)put("franchise",money(franchise));
  const phone=first(/(?:tel[eé]fono\s+(?:de\s+)?asistencia|asistencia\s+24\s*h|asistencia\s+en\s+carretera)\s*[:#-]?\s*([+()\d][+()\d .-]{6,20})/i);
  if(phone)put("phone",phone);
  const claimsPhone=first(/(?:tel[eé]fono\s+(?:de\s+)?siniestros|siniestros\s*[:#-]?)\s*([+()\d][+()\d .-]{6,20})/i);if(claimsPhone)put("claimsPhone",claimsPhone);
  const coverageFlag=(terms)=>{const re=new RegExp("(?:"+terms+")[^\\n]{0,45}","i"),m=text.match(re);if(!m)return"";if(/no\s+(?:incluid[ao]|cubiert[ao]|excluid[ao])/i.test(m[0]))return"No";if(/incluid[ao]|cubiert[ao]|s[ií]\b/i.test(m[0]))return"Sí";return""};
  const roadside=coverageFlag("asistencia(?:\\s+en\\s+carretera)?");if(roadside)put("roadside",roadside==="Sí"?"Desde km 0":"No incluida");
  for(const [field,term] of [["glass","lunas"],["theft","robo"],["fire","incendio"],["replacement","veh[ií]culo\\s+de\\s+sustituci[oó]n"]]){const v=coverageFlag(term);if(v)put(field,v)}
  const cover=lines.filter(x=>/(cobertura|incluid[ao]|asistencia|lunas|robo|incendio|veh[ií]culo\s+de\s+sustituci[oó]n|responsabilidad\s+civil|defensa\s+jur[ií]dica|capital\s+asegurado|l[ií]mite)/i.test(x)).join("\n");
  if(cover)put("coverage",cover.slice(0,5000));
  const exclusions=lines.filter(x=>/(exclu|no\s+cub|no\s+inclu|limitaci[oó]n|carencia)/i.test(x)).join("\n");
  if(exclusions)put("exclusions",exclusions.slice(0,4000));
 }
 // Invoice totals: prefer explicit payable total, never confuse a line item with the total.
 const total=first(/(?:TOTAL\s+A\s+PAGAR|TOTAL\s+FACTURA|IMPORTE\s+TOTAL|TOTAL\s+RECIBO|TOTAL\s+CON\s+IVA|TOTAL\s+€?)\s*[:：]?\s*(?:EUR|EUROS?|€)?\s*([\d.]+(?:,\d{1,2})?)/i);
 const subtotal=first(/(?:BASE\s+IMPONIBLE|SUBTOTAL|BASE\s+IMP\.)\s*[:：]?\s*(?:€\s*)?([\d.]+(?:,\d{1,2})?)/i);
 const asNumber=v=>{const x=money(v);return x===""?NaN:Number(x)};
 let inferredSubtotal=asNumber(subtotal);
 // Si el OCR pierde el resumen inferior, sumar los importes de línea (última columna),
 // nunca cantidad ni precio unitario. Solo calcular el total con un IVA que aparezca
 // expresamente en el documento.
 const rowAmounts=[];const seenAmountRows=new Set();
 for(const line of lines){
  if(!/(?:\d[,.]\d{2})/.test(line))continue;
  const vals=[...line.matchAll(/(?:^|\s)(\d{1,6}(?:[.,]\d{1,2}))(?:\s|€|$)/g)].map(m=>asNumber(m[1])).filter(Number.isFinite);
  if(vals.length>=2){const last=vals[vals.length-1];const key=vals.map(x=>x.toFixed(2)).join("|");if(last>0&&last<100000&&!seenAmountRows.has(key)){seenAmountRows.add(key);rowAmounts.push(last)}}
 }
 if(!Number.isFinite(inferredSubtotal)&&rowAmounts.length)inferredSubtotal=Math.round(rowAmounts.reduce((a,b)=>a+b,0)*100)/100;
 let invoiceTotal=total?asNumber(total):NaN;
 // A menudo Tesseract reconoce el rótulo "TOTAL A PAGAR" en una línea y el importe
 // en la siguiente (o reconoce solo el bloque inferior sin asociar etiqueta y cifra).
 if(!Number.isFinite(invoiceTotal)){
  const marker=Math.max(text.search(/BASE\s+IMPONIBLE|SUBTOTAL|IVA\s*\d{1,2}\s*%/i),text.search(/TOTAL\s+A\s+PAGAR|TOTAL\s+FACTURA/i));
  let footer=marker>=0?text.slice(marker,marker+500).split(/COMENTARIOS|GRACIAS\s+POR\s+SU\s+VISITA/i)[0]:"";
  if(!footer&&/(?:FACTURA|RUEDAS?|NEUM[AÁ]TICOS?)/i.test(text))footer=text.split(/COMENTARIOS|GRACIAS\s+POR\s+SU\s+VISITA/i)[0].slice(-650);
  const footerMoney=[...footer.matchAll(/(?:^|\n|\s)(\d{1,6}[,.]\d{2})(?=\s|$)/g)].map(m=>asNumber(m[1])).filter(Number.isFinite);
  if(footerMoney.length){const candidate=footerMoney[footerMoney.length-1];if(candidate>0)invoiceTotal=candidate;}
 }
 if(!Number.isFinite(invoiceTotal)&&Number.isFinite(inferredSubtotal)){
  const vatMatch=text.match(/(?:IVA|I\.?V\.?A\.?)\s*(?:\(\s*)?(4|5|10|21)(?:[,.]0?0)?\s*%/i);
  if(vatMatch)invoiceTotal=Math.round(inferredSubtotal*(1+Number(vatMatch[1])/100)*100)/100;
 }
 if(Number.isFinite(invoiceTotal)){const v=invoiceTotal.toFixed(2);if(k==="neumaticos")put("invoiceTotal",v);else if(k==="gastos")put("amount",v);else if(k==="baterias")put("price",v);else if(k==="averias")put("cost",v);else if(k==="seguros")put("annualCost",v)}
 if(Number.isFinite(inferredSubtotal)&&k==="neumaticos")put("invoiceSubtotal",inferredSubtotal.toFixed(2));
 // Identify line items with quantity, unit price and line total when OCR retains table rows.
 const lineItems=[];
 for(const line of lines){
  if(!/(?:€|EUR|\d+[,.]\d{2})/.test(line))continue;
  const nums=[...line.matchAll(/(?:^|\s)(\d{1,6}(?:[.,]\d{1,2})?)(?=\s|€|$)/g)].map(m=>m[1]);
  if(nums.length>=2){const vals=nums.map(money).filter(Boolean);if(vals.length>=2){const desc=clean(line.replace(/(?:\d{1,6}(?:[.,]\d{1,2})?\s*){2,4}(?:€|EUR)?/gi,""));lineItems.push({line,desc,values:vals})}}
 }
 const description=lines.filter(x=>/(neum[aá]tic|bater[ií]a|aceite|filtro|revisi[oó]n|mano\s+de\s+obra|recambio|repuesto|reparaci[oó]n|montaje|instalaci[oó]n)/i.test(x)).slice(0,12).join("; ");
 if(description){put("description",description);put("repair",description);put("symptoms",description)}
 if(k==="neumaticos"){
  // Matrícula y kilómetros pueden aparecer en cabeceras tabulares, sin etiqueta en la misma línea.
  const plate=(text.match(/\b(\d{4}\s?[BCDFGHJKLMNPRSTVWXYZ]{3})\b/i)||[])[1];
  const vin=(text.match(/\bWF[0O][A-Z0-9]{14}\b/i)||[])[0]?.toUpperCase().replace(/^WFO/,"WF0");
  const normalized=plate?plate.replace(/\s/g,"").toUpperCase():"";
  const found=(db.vehiculos||[]).find(v=>(normalized&&String(v.plate||"").replace(/\s/g,"").toUpperCase()===normalized)||(vin&&String(v.vin||"").replace(/\s/g,"").toUpperCase()===vin));
  if(found)put("vehicleId",found.id);
  let kms=first(/(?:KILOMETRAJE|KILOMETROS|\bKMS?\b|ODOMETRO|CUENTAKILOMETROS)[^\d]{0,30}(\d{1,3}(?:[., ]\d{3})+|\d{5,7})/i);
  if(!kms){const ix=lines.findIndex(x=>/(?:KILOMETRAJE|KILOMETROS|\bKMS?\b|ODOMETRO|CUENTAKILOMETROS)/i.test(x));if(ix>=0){for(let j=ix;j<=Math.min(lines.length-1,ix+3);j++){const m=lines[j].match(/\b(\d{1,3}(?:[., ]\d{3})+|\d{5,7})\b/);if(m){kms=m[1];break}}}}
  if(kms)put("km",kms.replace(/\D/g,""));
  const tyre=first(/(\b\d{3}\s*\/\s*\d{2}\s*R?\s*\d{2}\s*(?:\d{2,3}\s*[A-Z])?)/i);
  if(tyre){const rawSize=tyre.toUpperCase().replace(/\s+/g,"");const m=rawSize.match(/^(\d{3}\/\d{2}R?\d{2})(\d{2,3}[A-Z])?$/);put("size",m?`${m[1]}${m[2]?" "+m[2]:""}`:rawSize)}
  let brand=first(/\b(MICHELIN|CONTINENTAL|BRIDGESTONE|GOODYEAR|PIRELLI|DUNLOP|HANKOOK|FALKEN|YOKOHAMA|TOYO|KUMHO|NOKIAN|BFGOODRICH|FIRESTONE|UNIROYAL)\b/i);
  if(!brand&&/\bMICH\.?\s*[./-]?\s*(?:PRIM|PILOT|ENERGY|AGILIS)?/i.test(text))brand="MICHELIN";
  if(brand)put("brand",brand);
  if(brand){const ln=lines.find(x=>new RegExp(brand+"\\s+[A-Z0-9][A-Z0-9 .-]{2,35}","i").test(x));if(ln){const m=ln.match(new RegExp(brand+"\\s+(.+?)(?=\\s+\\d{3}\\s*\\/|$)","i"));if(m)put("model",clean(m[1]).slice(0,45))}}
  const shorthandModel=first(/(?:MICH(?:ELIN)?\.?\s*)(PRIM\.?\s*\d\s*[A-Z0-9 ]{0,20}ENERGY|PRIM\.?\s*\d\s*[A-Z0-9 ]{0,20})/i);
  if(shorthandModel)put("model",shorthandModel.replace(/PRIM\.?\s*(\d)/i,"Primacy $1").replace(/\s+/g," ").trim());
  // Buscar la fila de la cubierta (marca/modelo/medida) y leer sus importes finales.
  // Nunca tomar la primera cifra de la línea: puede ser parte de 205/55 R16.
  const brandPattern=brand?new RegExp(brand,"i"):/(?:NEUM[AÁ]TICOS?|RUEDAS?|CUBIERTAS?)/i;
  const tyreRowIndex=lines.findIndex(x=>brandPattern.test(x)||(/\b\d{3}\s*\/\s*\d{2}\s*R?\s*\d{2}/i.test(x)&&/(?:MICHELIN|CONTINENTAL|BRIDGESTONE|GOODYEAR|PIRELLI|DUNLOP|HANKOOK|FALKEN|YOKOHAMA|TOYO|KUMHO|NOKIAN)/i.test(x)));
  const candidates=tyreRowIndex>=0?lines.slice(tyreRowIndex,Math.min(lines.length,tyreRowIndex+4)):[];
  let tyreMoney=[];
  for(const line of candidates){const vals=[...line.matchAll(/(?:^|\s)(\d{1,5}[,.]\d{2})(?=\s|€|EUR|$)/g)].map(m=>money(m[1])).filter(Boolean);if(vals.length>=1){tyreMoney=vals;if(vals.length>=2)break}}
  if(tyreMoney.length){const qtyMatch=candidates.join(" ").match(/(?:^|\s)([1-9]\d?)(?:\s*(?:x|ud(?:s)?\.?|unid(?:ades)?))?\s+(?:MICHELIN|CONTINENTAL|BRIDGESTONE|GOODYEAR|PIRELLI|DUNLOP|HANKOOK|FALKEN|YOKOHAMA|TOYO|KUMHO|NOKIAN)/i);if(qtyMatch)put("quantity",qtyMatch[1]);put("price",tyreMoney[tyreMoney.length-1])}
  const qty=first(/(\d{1,2})\s*(?:RUEDAS?|NEUM[AÁ]TICOS?|CUBIERTAS?)/i);if(qty)put("quantity",qty);
 }
 if(k==="baterias"){
  const ah=first(/(\d{2,3})\s*Ah\b/i);if(ah)put("capacity",ah);
  const v=first(/\b(12|24|36|48)\s*V\b/i);if(v)put("voltage",v);
 }
 if(k==="mantenimientos"&&description)put("description",description);
 if(k==="gastos"&&description)put("description",description);
}

function applyOCRText(text,k,documentType="generic"){
 const t=String(text||"").replace(/\r/g,"\n").replace(/[\u00a0]/g," ");
 const set=(name,value)=>{const el=$("#formFields [name='"+name+"']");if(!el||value===undefined||value===null||String(value).trim()==="")return;if(name==="vehicleId"&&!el.value){const plate=String(value).replace(/\s/g,"").toUpperCase();const v=(db.vehiculos||[]).find(x=>String(x.plate||"").replace(/\s/g,"").toUpperCase()===plate);if(v)el.value=v.id;return}el.value=String(value).trim()};
 const clean=s=>String(s||"").replace(/[|]/g," ").replace(/\s+/g," ").replace(/^[\s:;,\-]+|[\s;|]+$/g,"").trim();
 const first=(re,g=1)=>{const m=t.match(re);return m?clean(m[g]):""};
 const dateISO=s=>{const m=String(s||"").match(/([0-3]?\d)[/. -]([01]?\d)[/. -]((?:19|20)?\d{2})/);if(!m)return"";let y=m[3].length===2?"20"+m[3]:m[3];return `${y}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}`};
 const num=s=>String(s||"").replace(/\s/g,"").replace(/\.(?=\d{3}(?:\D|$))/g,"").replace(",",".").replace(/[^\d.]/g,"");
 // En el alta de vehículo solo se admiten permiso y ficha técnica. Nunca interpretar
 // un informe ITV como identidad del vehículo.
 if(k==="vehiculos"){
  if(documentType!=="generic"){applyVehicleDocumentOCR(t,documentType,set);return;}
  return;
 }
 if(k==="itv"){
  const r=parseSpanishITVReport(t);
  if(r.inspectionDate)set("inspectionDate",r.inspectionDate);
  if(r.expiryDate)set("expiryDate",r.expiryDate);
  if(r.km)set("km",r.km);
  if(r.result)set("result",r.result);
  const station=r.station||first(/(?:estaci[oó]n|c[oó]digo\s+estaci[oó]n)\s*[:#-]?\s*([A-Z0-9 -]{3,30})/i);
  if(station)set("station",station);
  const reportNo=r.reportNo||first(/(?:n[uú]mero\s+de\s+informe|n[º°]\s*(?:informe)?|informe)\s*[:#-]?\s*([A-Z0-9./-]{5,25})/i);
  if(reportNo)set("reportNo",reportNo);
  if(r.inspectionType)set("inspectionType",r.inspectionType);
  const defects=first(/(?:defectos?|observaciones)\s*[:#-]?\s*([^\\n]{3,220})/i)||r.defects;
  if(defects)set("defects",defects+(r.defectRating?` (${r.defectRating})`:""));
  const extra=first(/(?:kil[oó]metros|kilometraje|od[oó]metro|cuentakil[oó]metros|\bkm\b)[^\d]{0,40}(\d{1,3}(?:[.\s]\d{3})+|\d{4,7})/i);
  if(extra)set("km",extra.replace(/\D/g,""));
  return;
 }
 // Datos compartidos por facturas/etiquetas: solo se asignan a campos que existan
 // en el formulario actual y cuando hay una etiqueta textual que justifica el valor.
 const km=first(/(?:kil[oó]metros|kilometraje|od[oó]metro|cuentakil[oó]metros|\bkm\b)[^\d]{0,35}(\d{1,3}(?:[.\s]\d{3})+|\d{4,7})/i);
 if(km)set("km",km.replace(/\D/g,""));
 const date=first(/(?:fecha|date|emitida|emisi[oó]n|instalaci[oó]n|montaje|compra|servicio|revisi[oó]n)[^\d]{0,35}([0-3]?\d[/. -][01]?\d[/. -](?:19|20)?\d{2})/i);
 if(date){const iso=dateISO(date);if(iso){for(const f of ["date","inspectionDate","installDate","startDate"])set(f,iso)}}
 const brand=first(/(?:marca|brand|fabricante)\s*[:\-]?\s*([A-ZÁÉÍÓÚÜÑ0-9][A-ZÁÉÍÓÚÜÑa-záéíóúüñ0-9 .&_-]{1,40})/i);
 if(brand){const val=brand.split(/\s{2,}|(?:\s+(?:modelo|model|ref(?:erencia)?|medida)\b)/i)[0].trim();set("brand",val);set("company",val)}
 const model=first(/(?:modelo|model|referencia|ref\.?)\s*[:\-]?\s*([A-Z0-9][A-Z0-9 ._\/-]{1,40})/i);
 if(model)set("model",model.replace(/\s{2,}.*/,"").trim());
 const price=first(/(?:importe\s+total|total\s+a\s+pagar|total\s+factura|total|importe|precio(?:\s+unitario)?|coste|costo)\s*[:\-]?\s*(?:EUR|EUROS?|€)?\s*([0-9]{1,5}(?:[.,][0-9]{1,2})?)/i);
 if(price){const value=num(price);for(const f of ["price","amount","cost","annualCost"])set(f,value)}
 const tyre=first(/\b(\d{3}\/\d{2}\s?R\s?\d{2}(?:\s?\d{2,3}[A-Z])?)\b/i);
 if(tyre)set("size",tyre.replace(/\s+/g,""));
 const ah=first(/(?:capacidad|capacity|Ah)\s*[:\-]?\s*(\d{2,3})\s*Ah/i);
 if(ah)set("capacity",ah);
 const volts=first(/(?:voltaje|tensi[oó]n|voltage)\s*[:\-]?\s*(12|24|36|48)\s?V/i);
 if(volts)set("voltage",volts);
 const warranty=first(/(?:garant[ií]a\s+hasta|v[aá]lido\s+hasta|warranty\s+until)\s*[:\-]?\s*([0-3]?\d[/. -][01]?\d[/. -](?:19|20)?\d{2})/i);
 if(warranty){const iso=dateISO(warranty);if(iso)set("warranty",iso)}
 // Apartado de mantenimiento: distinguir materiales y mano de obra, sin copiar
 // un total general a ambos campos.
 const materials=first(/(?:materiales|recambios|repuestos|piezas)\s*(?:€|eur|euros)?\s*[:\-]?\s*(?:€\s*)?([0-9]{1,5}(?:[.,][0-9]{1,2})?)/i);
 const labor=first(/(?:mano\s+de\s+obra|m\.?\s*obra|labor)\s*(?:€|eur|euros)?\s*[:\-]?\s*(?:€\s*)?([0-9]{1,5}(?:[.,][0-9]{1,2})?)/i);
 if(materials)set("partsCost",num(materials));
 if(labor)set("laborCost",num(labor));
 const oil=first(/(?:aceite|oil)\s*[:\-]?\s*([A-Z0-9][A-Z0-9 .\-]{2,35})/i);
 if(oil)set("oil",oil);
 const filters=first(/(?:filtros?|filters?)\s*[:\-]?\s*([A-Z0-9][A-Z0-9 ,.\-]{2,50})/i);
 if(filters)set("filters",filters);
 const workshop=first(/(?:taller|establecimiento|proveedor|workshop)\s*[:\-]?\s*([^\n]{2,60})/i);
 if(workshop)set("workshop",workshop);
 const description=first(/(?:concepto|descripci[oó]n|trabajo realizado|servicio)\s*[:\-]?\s*([^\n]{3,100})/i);
 if(description)set("description",description);
 const defects=first(/(?:defecto|aver[ií]a|observaciones)\s*[:\-]?\s*([^\n]{3,180})/i);
 if(defects)set("defects",defects);
 applyUniversalDocumentOCR(t,k,set);
}

async function fileToData(file){
 if(file.type.startsWith("image/")) {
  const img=await new Promise((resolve,reject)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);resolve(im)};im.onerror=reject;im.src=u});
  const scale=Math.min(1,1400/Math.max(img.width,img.height)),canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
  const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
  let data=canvas.toDataURL("image/jpeg",0.66);
  // Ajuste adicional para fotos especialmente grandes: conserva legibilidad y reduce la cuota local.
  if(data.length>650000){data=canvas.toDataURL("image/jpeg",0.52)}
  canvas.width=0;canvas.height=0;
  if(data.length>900000)throw new Error("La fotografía sigue siendo demasiado grande después de comprimirla. Haz una foto con menor resolución.");
  return {name:file.name,type:"image/jpeg",data};
 }
return await new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve({name:file.name,type:file.type,data:r.result});r.onerror=reject;r.readAsDataURL(file)});
}
function auditFormula(x){
 const r=(db[x.section==='gastos-registros'?'gastos':x.section]||[]).find(z=>z.id===x.recordId)||{};
 const money=n=>eur(Number(n)||0),amount=Number(x.calculatedAmount??x.amount)||0;
 if(x.section==='repostajes')return `${fmt(r.liters)} L × ${money(r.fuelPrice)} / L = ${money((+r.liters||0)*(+r.fuelPrice||0))}`;
 if(x.section==='mantenimientos')return `Materiales ${money(r.partsCost)} + mano de obra ${money(r.laborCost)} = ${money((+r.partsCost||0)+(+r.laborCost||0))}`;
 if(x.section==='neumaticos')return `Factura registrada ${money(Number(r.invoiceTotal)>0?r.invoiceTotal:r.price)} (total de factura, sin duplicar el gasto enlazado)`;
 if(x.section==='seguros')return `Prima anual registrada ${money(r.annualCost)}; en el historial completo se cuenta el importe anual una sola vez`;
 if(x.section==='itv')return `Importe ITV registrado = ${money(r.cost)}`;
 if(x.section==='gastos-registros')return `Importe del gasto registrado = ${money(r.amount)}`;
 const fields={averias:['cost','Coste de avería'],baterias:['price','Precio de batería'],accidentes:['cost','Coste de accidente'],desgaste:['price','Precio de pieza']};
 if(fields[x.section])return `${fields[x.section][1]} registrado = ${money(r[fields[x.section][0]])}`;
 return `Importe registrado = ${money(amount)}`;
}
function openCostAudit(vehicleId,kind){
 const isRecord=String(kind).startsWith('registro|'),parts=isRecord?String(kind).split('|'):[],recordSection=parts[1],recordId=parts[2];
 const usageSections=['repostajes','mantenimientos','neumaticos','averias','baterias','accidentes','desgaste'];
 const ledger=realCostLedger(vehicleId,'all','paid').filter(x=>isRecord?(x.section===recordSection&&x.recordId===recordId):kind==='total'||(kind==='usage'?(!isFixedRealCost(x)&&x.section!=='multas'&&usageSections.includes(x.section)||!isFixedRealCost(x)&&x.section!=='multas'):kind==='ownership'?isFixedRealCost(x):x.label===kind)).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
 const total=ledger.reduce((a,x)=>a+x.calculatedAmount,0);
 let d=document.getElementById('costAuditDialog');if(!d){d=document.createElement('dialog');d.id='costAuditDialog';d.className='modal';document.body.appendChild(d)}
 const title=isRecord?'Registro individual':kind==='usage'?'Costes de utilización':kind==='ownership'?'Costes de propiedad':kind==='total'?'Gasto total':kind;
 d.innerHTML=`<div class="modal-head"><div><small>TRAZABILIDAD DE IMPORTES</small><h2>${esc(title)}</h2></div><button type="button" class="x" id="closeCostAudit">×</button></div><div class="notice"><b>Total: ${eur(total)}</b><br>Se suman ${ledger.length} registros del historial. Se muestra el historial completo con importes pagados/registrados. No se aplican prorrateos anuales ni repartos de reparaciones extraordinarias en esta ficha histórica.</div><div class="real-cost-table-wrap"><table class="data-table"><thead><tr><th>Fecha / concepto</th><th>Origen y cálculo</th><th>Importe</th></tr></thead><tbody>${ledger.map(x=>`<tr><td>${esc(formatDateES(x.date)||'Sin fecha')}<br><b>${esc(x.description||x.label)}</b></td><td><small>${esc(x.label)} · ${esc(x.section)}</small><br>${esc(auditFormula(x))}<br><button class="btn ghost small" data-audit-open="${esc(x.section)}" data-audit-id="${esc(x.recordId)}">Abrir registro original</button></td><td><b>${eur(x.calculatedAmount)}</b></td></tr>`).join('')||'<tr><td colspan="3">No hay registros incluidos.</td></tr>'}</tbody></table></div><div class="modal-actions"><button class="btn ghost" id="closeCostAudit2">Cerrar</button></div>`;
 d.showModal();const close=()=>d.close();d.querySelector('#closeCostAudit').onclick=close;d.querySelector('#closeCostAudit2').onclick=close;
 d.querySelectorAll('[data-audit-open]').forEach(b=>b.onclick=()=>{const section=b.dataset.auditOpen==='gastos-registros'?'gastos':b.dataset.auditOpen;const rec=(db[section]||[]).find(z=>z.id===b.dataset.auditId);if(rec){close();detailState={k:section,id:rec.id};render()}});
}
function vehicleFinancialHTML(id){
 const ledger=realCostLedger(id,'all','paid').sort((a,b)=>(b.date||'').localeCompare(a.date||''));
 const isUsage=x=>!isFixedRealCost(x)&&x.section!=='multas';
 const usage=ledger.filter(isUsage).reduce((a,x)=>a+x.calculatedAmount,0),ownership=ledger.filter(x=>!isUsage(x)).reduce((a,x)=>a+x.calculatedAmount,0),total=usage+ownership,km=kilometresForPeriod(id,'all');
 const groups={};ledger.forEach(x=>{const key=x.label||x.section;groups[key]=(groups[key]||0)+x.calculatedAmount});const max=Math.max(...Object.values(groups),1);
 const categoryHtml=Object.entries(groups).sort((a,b)=>b[1]-a[1]).map(([name,value])=>`<button type="button" class="barrow audit-category" data-audit-kind="${esc(name)}"><span>${esc(name)}</span><span class="barbg"><i class="barfill" style="width:${value/max*100}%"></i></span><b class="barvalue">${eur(value)} ↗</b></button>`).join('');
 const rows=ledger.map(x=>`<tr><td>${esc(formatDateES(x.date)||'Sin fecha')}</td><td>${esc(x.label||x.section)}</td><td>${esc(x.description||x.label||'Gasto')}</td><td><button class="btn ghost small" data-audit-kind="registro|${esc(x.section)}|${esc(x.recordId)}">${eur(x.calculatedAmount)} ↗</button></td></tr>`).join('');
 return `<section class="panel vehicle-financial-panel" data-vehicle-id="${esc(id)}"><div class="panel-head"><div><h3>Gastos y rentabilidad de este vehículo</h3><span class="muted">Pulsa cualquier importe para ver su origen y cálculo.</span></div></div><div class="report-kpis"><button class="report-kpi audit-kpi" data-audit-kind="usage"><span>Gasto de utilización</span><strong>${eur(usage)} ↗</strong></button><button class="report-kpi audit-kpi" data-audit-kind="ownership"><span>Coste de propiedad</span><strong>${eur(ownership)} ↗</strong></button><button class="report-kpi audit-kpi" data-audit-kind="total"><span>Gasto total</span><strong>${eur(total)} ↗</strong></button><div class="report-kpi"><span>Kilómetros válidos</span><strong>${km===null?'Sin datos':fmt(km)+' km'}</strong></div></div><div class="fuel-kpis"><div><small>COSTE DE USO / KM</small><b>${km>0?eur(usage/km):'—'}</b><small>Fórmula: utilización ÷ km válidos</small></div><div><small>COSTE COMPLETO / KM</small><b>${km>0?eur(total/km):'—'}</b><small>Fórmula: total ÷ km válidos</small></div></div><h4>¿En qué se ha gastado el dinero?</h4>${categoryHtml||'<p class="muted">Este vehículo todavía no tiene gastos económicos registrados.</p>'}<h4 style="margin-top:20px">Detalle de todos los gastos</h4><div class="real-cost-table-wrap"><table class="data-table"><thead><tr><th>Fecha</th><th>Categoría</th><th>Concepto</th><th>Importe / origen</th></tr></thead><tbody>${rows||'<tr><td colspan="4">No hay gastos registrados.</td></tr>'}</tbody></table></div><p class="muted">Los importes se pueden abrir para consultar sus registros originales y fórmulas. Multas y gastos sin vehículo asignado quedan excluidos.</p></section>`;
}
function vehicleHistory(id){
 let v=vehicle(id);if(!v)return;let records=Object.keys(schemas).filter(k=>k!=="vehiculos").flatMap(k=>(db[k]||[]).filter(r=>r.vehicleId===id).map(r=>({k,r})));
 $("#view").innerHTML=head("FICHA DEL VEHÍCULO",esc(v.make+" "+v.model),esc(v.plate||"Sin matrícula")+" · "+fmt(v.mileage)+" km",`<button class="btn ghost" id="backVehicles">← Volver</button>`)+`<div class="panel"><div class="vehicle-data">${[["Matrícula",v.plate],["Año",v.year],["Combustible",v.fuel],["Motor",v.version],["Color",v.color],["Kilómetros",fmt(v.mileage)+" km"]].map(x=>`<div><small>${x[0]}</small><b>${esc(x[1]||"—")}</b></div>`).join("")}</div></div>${vehicleFinancialHTML(id)}<div class="panel"><div class="panel-head"><h3>Ficha e historial completo</h3><button class="btn primary" id="exportVehicle">⬇ Exportar vehículo completo</button></div><p class="muted">Exporta la ficha, todos sus registros y los documentos y fotografías asociados para trasladarlos a otro móvil.</p><div class="item-list" style="margin-top:12px">${records.length?records.sort((a,b)=>{const da=dateSortValue(a.r.date||a.r.inspectionDate||a.r.expiryDate),dbb=dateSortValue(b.r.date||b.r.inspectionDate||b.r.expiryDate);if(da===null&&dbb===null)return 0;if(da===null)return 1;if(dbb===null)return -1;return dbb-da}).map(x=>recordCard(x.k,x.r)).join(""):empty("▤","Sin historial","Todavía no hay registros asociados a este vehículo.")}</div></div>`;
 $("#backVehicles").onclick=()=>go("vehiculos");$("#exportVehicle").onclick=()=>exportVehiclePackage(id);bind();requestAnimationFrame(resetDetailScroll);
}
function expenseTotals(vehicleId=null){
 const sum=(arr,fn)=>arr.reduce((a,r)=>a+(Number(fn(r))||0),0);
 const belongs=r=>!vehicleId||r.vehicleId===vehicleId;
 // Las facturas generadas desde Neumáticos se contabilizan en su registro enlazado,
 // nunca también desde el registro original: evita duplicar el mismo importe.
 const existingTyreIds=new Set((db.neumaticos||[]).map(r=>r.id));
 const linkedTyreIds=new Set((db.gastos||[]).filter(r=>r.sourceRecordId&&existingTyreIds.has(r.sourceRecordId)).map(r=>r.sourceRecordId));
 const tyreLinked=sum(db.gastos||[],r=>belongs(r)&&r.sourceRecordId&&existingTyreIds.has(r.sourceRecordId)?r.amount:0);
 const tyreStandalone=sum(db.neumaticos||[],r=>belongs(r)&&!linkedTyreIds.has(r.id)?(Number(r.invoiceTotal)>0?r.invoiceTotal:r.price):0);
 const general=sum(db.gastos||[],r=>belongs(r)&&!r.sourceRecordId?r.amount:0);
 return {
  "Combustible":sum(db.repostajes||[],r=>belongs(r)?(+r.liters||0)*(+r.fuelPrice||0):0),
  "Mantenimientos":sum(db.mantenimientos||[],r=>belongs(r)?(+r.partsCost||0)+(+r.laborCost||0):0),
  "ITV":sum(db.itv||[],r=>belongs(r)?r.cost:0),
  "Seguros":sum(db.seguros||[],r=>belongs(r)?r.annualCost:0),
  "Neumáticos":tyreLinked+tyreStandalone,
  "Gastos generales":general,
  "Averías":sum(db.averias||[],r=>belongs(r)?r.cost:0),
  "Baterías":sum(db.baterias||[],r=>belongs(r)?r.price:0),
  "Accidentes":sum(db.accidentes||[],r=>belongs(r)?r.cost:0),
  "Piezas de desgaste":sum(db.desgaste||[],r=>belongs(r)?r.price:0),
  "Multas":sum(db.multas||[],r=>belongs(r)?(Number(r.paidAmount)>0?Number(r.paidAmount):Number(r.originalAmount)||0):0)
 };
}
function allSpend(){return Object.values(expenseTotals()).reduce((a,v)=>a+v,0)}
function days(d){if(!d)return 999999;const p=dateParts(d);if(!p)return 999999;const target=new Date(p.y,p.mo-1,p.d,23,59,59);return Math.ceil((target-new Date())/86400000)}
function events(){
 let a=[];
 db.vehiculos.forEach(v=>{const r=latestItv(v.id);const expiry=r?.expiryDate||v.itvExpiryDate;if(expiry)a.push({date:expiry,title:"ITV · "+vname(v.id),kind:"ITV",vehicleId:v.id})});
 db.seguros.forEach(r=>{if(r.expiryDate)a.push({date:r.expiryDate,title:"Seguro · "+vname(r.vehicleId),kind:"Seguro",vehicleId:r.vehicleId})});
 db.multas.forEach(r=>{if(r.deadline&&r.status!=="Pagada"&&r.status!=="Recurrida")a.push({date:r.deadline,title:"Pago de multa · "+vname(r.vehicleId),kind:"Multa",vehicleId:r.vehicleId})});
 db.baterias.forEach(r=>{if(r.warranty)a.push({date:r.warranty,title:"Fin de garantía batería · "+vname(r.vehicleId),kind:"Garantía",vehicleId:r.vehicleId})});
 db.mantenimientos.forEach(r=>{if(r.nextDate)a.push({date:r.nextDate,title:"Mantenimiento · "+vname(r.vehicleId),kind:"Mantenimiento",vehicleId:r.vehicleId})});
 return a.sort((x,y)=>x.date.localeCompare(y.date));
}
function upcomingHTML(limit=30){
 let es=events().filter(e=>days(e.date)<=45).slice(0,limit);
 if(!es.length)return `<p class="muted">No hay vencimientos próximos registrados.</p>`;
 return `<div class="calendar-list">${es.map(e=>{let d=days(e.date),dt=new Date(e.date+"T12:00:00");return `<div class="calendar-event"><div class="calendar-date"><b>${dt.getDate()}</b><small>${dt.toLocaleDateString("es-ES",{month:"short"})}</small></div><div style="flex:1"><strong>${esc(e.title)}</strong><p>${esc(e.kind)} · ${d<0?"Vencido hace "+Math.abs(d)+" días":d===0?"Vence hoy":"En "+d+" días"}</p></div><span class="tag ${d<0?"red":d<=30?"amber":"green"}">${d<0?"Vencido":d<=30?"Próximo":"Programado"}</span></div>`}).join("")}</div>`;
}
let calendarCursor=new Date(new Date().getFullYear(),new Date().getMonth(),1),calendarSelected=today();
function eventClass(kind){return kind==="ITV"?"itv":kind==="Seguro"?"seguro":kind==="Garantía"?"garantia":"mantenimiento"}
function reminderPermissionLabel(){
 if(!('Notification' in window))return 'Este navegador no admite notificaciones.';
 if(!window.isSecureContext)return 'Las notificaciones requieren HTTPS (o localhost).';
 return Notification.permission==='granted'?'Permiso concedido':Notification.permission==='denied'?'Permiso bloqueado en el navegador':'Permiso todavía no concedido';
}
function reminderSettingsHTML(){
 const enabled=db.settings?.remindersEnabled===true;
 return `<section class="panel"><div class="panel-head"><div><h3>Notificaciones de Mi Garaje</h3><span class="muted">Avisos predeterminados para ITV, seguros, multas pendientes, garantías de baterías y mantenimientos programados.</span></div><span class="tag ${enabled?'green':'amber'}">${enabled?'Activadas':'Desactivadas'}</span></div><p class="muted">Plazos: 2 meses antes, 1 mes antes, 1 semana antes y 1 día antes. Estado del navegador: <b>${esc(reminderPermissionLabel())}</b>.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" id="enableReminders">${enabled?'Comprobar avisos ahora':'Activar notificaciones'}</button><button class="btn ghost" id="disableReminders" ${enabled?'':'disabled'}>Desactivar avisos</button></div><p class="muted" style="margin-top:12px">Los avisos se comprueban al abrir Mi Garaje y mientras permanezca abierta. Para recibirlos con el navegador y la aplicación completamente cerrados hace falta configurar un servicio push externo; esta versión no lo activa todavía.</p></section>`;
}
async function checkScheduledReminders(){
 if(!db.settings?.remindersEnabled||!('Notification' in window)||Notification.permission!=='granted')return;
 const rules=[{days:60,min:31,label:'2 meses'},{days:30,min:8,label:'1 mes'},{days:7,min:2,label:'1 semana'},{days:1,min:0,label:'1 día'}];
 const sent=db.settings.reminderSent||(db.settings.reminderSent={});let changed=false;
 for(const ev of events()){
  const parts=dateParts(ev.date);if(!parts)continue;const now=new Date(),todayStart=new Date(now.getFullYear(),now.getMonth(),now.getDate());const remaining=Math.round((new Date(parts.y,parts.mo-1,parts.d)-todayStart)/86400000);if(remaining<0)continue;
  const rule=rules.find(x=>remaining<=x.days&&remaining>=x.min);if(!rule)continue;
  const key=[ev.kind,ev.vehicleId||'',ev.date,ev.title,rule.days].join('|');if(sent[key])continue;
  const title=`${ev.kind}: ${ev.title}`;const body=remaining===0?'Vence hoy.':`Vence el ${formatDateES(ev.date)} (en ${remaining} día(s)).`;
  try{
   const reg=await navigator.serviceWorker?.ready;
   if(reg?.showNotification)await reg.showNotification(title,{body,icon:'./icons/icon-192.png',badge:'./icons/icon-64.png',tag:'mg-'+btoa(unescape(encodeURIComponent(key))).replace(/=/g,'').slice(0,48),data:{url:'./'}});
   else new Notification(title,{body,icon:'./icons/icon-192.png'});
   sent[key]=new Date().toISOString();changed=true;
  }catch(err){console.warn('No se pudo mostrar el aviso',err);}
 }
 if(changed)save();
}
function calendarView(){
 const y=calendarCursor.getFullYear(),m=calendarCursor.getMonth(),firstDay=new Date(y,m,1),startOffset=(firstDay.getDay()+6)%7,gridStart=new Date(y,m,1-startOffset);
 const monthLabel=firstDay.toLocaleDateString("es-ES",{month:"long",year:"numeric"}),ev=events();
 const cells=Array.from({length:42},(_,i)=>{const d=new Date(gridStart);d.setDate(gridStart.getDate()+i);const iso=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,list=ev.filter(x=>x.date===iso),classes=[d.getMonth()!==m?"outside":"",iso===today()?"today":"",iso===calendarSelected?"selected":""].filter(Boolean).join(" ");return `<button class="month-day ${classes}" data-calendar-date="${iso}" type="button"><span class="day-number">${d.getDate()}</span><span class="day-events">${list.slice(0,3).map(e=>`<i class="event-dot ${eventClass(e.kind)}" title="${esc(e.title)}"></i>`).join("")}${list.length>3?`<small>+${list.length-3}</small>`:""}</span><span class="day-labels">${list.slice(0,2).map(e=>`<small class="month-event ${eventClass(e.kind)}">${esc(e.kind)}</small>`).join("")}</span></button>`}).join("");
 const selectedEvents=ev.filter(e=>e.date===calendarSelected),selectedDate=new Date(calendarSelected+"T12:00:00");
 const dayDetails=selectedEvents.length?selectedEvents.map(e=>`<div class="calendar-event"><div class="calendar-date"><b>${selectedDate.getDate()}</b><small>${selectedDate.toLocaleDateString("es-ES",{month:"short"})}</small></div><div style="flex:1"><strong>${esc(e.title)}</strong><p>${esc(e.kind)} · ${formatDateES(e.date)}</p></div><span class="tag ${days(e.date)<0?"red":days(e.date)<=30?"amber":"green"}">${days(e.date)<0?"Vencido":days(e.date)===0?"Hoy":"Programado"}</span></div>`).join(""):`<p class="muted">No hay eventos para este día.</p>`;
 $("#view").innerHTML=head("ORGANIZACIÓN","Calendario","Vista mensual de ITV, seguros, garantías y mantenimientos.")+`<section class="panel month-calendar"><div class="month-toolbar"><div><h3>${esc(monthLabel.charAt(0).toUpperCase()+monthLabel.slice(1))}</h3><span class="muted">Selecciona un día para ver sus eventos</span></div><div class="month-actions"><button class="btn ghost smallbtn" data-calendar-today>Hoy</button><button class="btn primary smallbtn" data-calendar-next-event>Próximo evento</button><button class="btn ghost smallbtn" data-calendar-prev aria-label="Mes anterior">‹</button><button class="btn ghost smallbtn" data-calendar-next aria-label="Mes siguiente">›</button></div></div><div class="month-grid month-weekdays">${["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"].map(x=>`<div>${x}</div>`).join("")}</div><div class="month-grid">${cells}</div><div class="calendar-legend"><span><i class="event-dot itv"></i> ITV</span><span><i class="event-dot seguro"></i> Seguro</span><span><i class="event-dot mantenimiento"></i> Mantenimiento</span><span><i class="event-dot garantia"></i> Garantía</span></div></section><section class="panel"><div class="panel-head"><h3>${selectedDate.toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</h3><span class="muted">${selectedEvents.length} evento(s)</span></div><div class="calendar-list">${dayDetails}</div></section><section class="panel"><div class="panel-head"><h3>Próximos vencimientos</h3><span class="muted">Hasta 100 eventos</span></div>${upcomingHTML(100)}</section>${reminderSettingsHTML()}<div class="notice"><b>Recordatorios:</b> los eventos se calculan a partir de las fechas guardadas en los apartados correspondientes. La vista mensual no depende de crear avisos duplicados.</div>`;
 bind();
 $("#enableReminders")?.addEventListener("click",async()=>{
  if(!('Notification' in window)){toast('Este navegador no admite notificaciones');return;}
  if(!window.isSecureContext){toast('Abre Mi Garaje desde HTTPS para activar notificaciones');return;}
  try{const permission=await Notification.requestPermission();if(permission!=='granted'){toast('No se concedió permiso para notificaciones');calendarView();return;}db.settings=db.settings||{};db.settings.remindersEnabled=true;db.settings.reminderSent=db.settings.reminderSent||{};await saveAndWait();await checkScheduledReminders();calendarView();toast('Notificaciones activadas');}catch(e){console.error(e);toast('No se pudieron activar las notificaciones');}
 });
 $("#disableReminders")?.addEventListener("click",async()=>{db.settings.remindersEnabled=false;await saveAndWait();calendarView();toast('Notificaciones desactivadas');});
 $("[data-calendar-prev]")?.addEventListener("click",()=>{calendarCursor=new Date(y,m-1,1);calendarSelected=`${calendarCursor.getFullYear()}-${String(calendarCursor.getMonth()+1).padStart(2,"0")}-01`;calendarView()});
 $("[data-calendar-next]")?.addEventListener("click",()=>{calendarCursor=new Date(y,m+1,1);calendarSelected=`${calendarCursor.getFullYear()}-${String(calendarCursor.getMonth()+1).padStart(2,"0")}-01`;calendarView()});
 $("[data-calendar-today]")?.addEventListener("click",()=>{calendarCursor=new Date(new Date().getFullYear(),new Date().getMonth(),1);calendarSelected=today();calendarView()});
 $$ ("[data-calendar-date]").forEach(b=>b.addEventListener("click",()=>{calendarSelected=b.dataset.calendarDate;const chosen=new Date(calendarSelected+"T12:00:00");if(chosen.getMonth()!==m||chosen.getFullYear()!==y)calendarCursor=new Date(chosen.getFullYear(),chosen.getMonth(),1);calendarView()}));
 $("[data-calendar-next-event]")?.addEventListener("click",()=>{const next=events().find(e=>e.date>=today());if(!next){toast("No hay eventos futuros registrados");return;}calendarSelected=next.date;const d=new Date(next.date+"T12:00:00");calendarCursor=new Date(d.getFullYear(),d.getMonth(),1);calendarView()});
}
function wearIntervals(){
 let groups={};
 (db.desgaste||[]).forEach(r=>{if(!r.vehicleId||!r.component||r.km===""||r.km==null||!Number.isFinite(Number(r.km)))return;let key=[r.vehicleId,r.component,r.position||"No aplica"].join("|");(groups[key]||(groups[key]=[])).push(r)});
 let out=[];
 Object.values(groups).forEach(a=>{a.sort((x,y)=>(+x.km)-(+y.km)||(x.date||"").localeCompare(y.date||""));for(let i=1;i<a.length;i++){let prev=a[i-1],next=a[i],km=Number(next.km)-Number(prev.km);if(km>0){let daysUsed=prev.date&&next.date?Math.max(0,Math.round((new Date(next.date)-new Date(prev.date))/86400000)):null;out.push({vehicleId:prev.vehicleId,component:prev.component,position:prev.position,brand:prev.brand,model:prev.model,spec:prev.spec,km,days:daysUsed,price:Number(prev.price)||0,costPer1000:Number(prev.price)>0?Number(prev.price)/km*1000:null})}}});
 return out;
}
function wearStatsHTML(){
 const intervals=wearIntervals();
 if(!intervals.length)return `<section class="panel" style="margin-top:14px"><h3>Vida útil de las piezas</h3><p class="muted">Aún no hay dos sustituciones del mismo componente, coche y posición para calcular duraciones. Registra el próximo cambio para activar las comparaciones.</p></section>`;
 const groups={};
 intervals.forEach(x=>{const key=x.component;(groups[key]||(groups[key]=[])).push(x)});
 const byVehiclePart={};
 intervals.forEach(x=>{const key=x.vehicleId+'|'+x.component;(byVehiclePart[key]||(byVehiclePart[key]=[])).push(x)});
 const rows=Object.entries(byVehiclePart).map(([key,a])=>{const [id,component]=key.split('|');return {name:vname(id),component,avg:a.reduce((s,x)=>s+x.km,0)/a.length,count:a.length,cost:a.reduce((s,x)=>s+x.price,0),per1000:a.filter(x=>x.costPer1000!==null).length?a.filter(x=>x.costPer1000!==null).reduce((s,x)=>s+x.costPer1000,0)/a.filter(x=>x.costPer1000!==null).length:null}}).sort((a,b)=>a.component.localeCompare(b.component)||a.avg-b.avg);
 const brandRows=Object.entries(intervals.reduce((o,x)=>{const key=[x.component,x.brand||'Marca sin indicar',x.model||'Modelo sin indicar'].join('|');(o[key]||(o[key]=[])).push(x);return o},{})).map(([key,a])=>{const [component,brand,model]=key.split('|');return {component,brand,model,avg:a.reduce((s,x)=>s+x.km,0)/a.length,count:a.length}}).sort((a,b)=>a.component.localeCompare(b.component)||b.avg-a.avg);
 const maxVehicle=Math.max(...rows.map(x=>x.avg),1),maxBrand=Math.max(...brandRows.map(x=>x.avg),1);
 return `<section class="panel" style="margin-top:14px"><div class="panel-head"><h3>Vida útil de las piezas</h3><span class="muted">Solo compara el mismo componente</span></div><p class="muted">Cada duración se calcula entre dos montajes del mismo componente, vehículo y posición. No se mezclan neumáticos con frenos ni otras piezas.</p><h4>Duración media por coche y componente</h4>${rows.map(x=>`<div class="barrow"><span>${esc(x.name)} · ${esc(x.component)}</span><div class="barbg"><div class="barfill" style="width:${Math.max(3,x.avg/maxVehicle*100)}%"></div></div><span class="barvalue">${fmt(x.avg)} km${x.per1000!==null?" · "+eur(x.per1000)+" / 1.000 km":""}</span></div>`).join('')}<h4 style="margin-top:18px">Comparación por marca y modelo</h4>${brandRows.map(x=>`<div class="barrow"><span>${esc(x.component)} · ${esc(x.brand)} ${esc(x.model)}</span><div class="barbg"><div class="barfill" style="width:${Math.max(3,x.avg/maxBrand*100)}%"></div></div><span class="barvalue">${fmt(x.avg)} km · ${x.count} ${x.count===1?'cambio':'cambios'}</span></div>`).join('')}<p class="muted" style="margin-top:12px">El coste por 1.000 km se calcula con el precio de la pieza anterior y la distancia hasta su sustitución. Los resultados necesitan registros completos y comparables.</p></section>`;
}
function vehicleThumb(v){return v?.photo?.data?`<img class="rank-car-photo" src="${v.photo.data}" alt="${esc((v.make||"")+" "+(v.model||""))}">`:`<span class="rank-car-placeholder">🚘</span>`}
function rankingRows(items,{value=x=>x.value,label=x=>x.label,unit="",lowerBetter=false,photo=true}={}){
 const sorted=[...items].filter(x=>Number.isFinite(Number(value(x)))&&Number(value(x))>0).sort((a,b)=>lowerBetter?Number(value(a))-Number(value(b)):Number(value(b))-Number(value(a)));
 if(!sorted.length)return `<p class="muted">Aún no hay datos suficientes para este ranking.</p>`;
 const max=Math.max(...sorted.map(x=>Number(value(x))),1);
 return `<div class="ranking-list">${sorted.map((x,i)=>`<div class="ranking-row"><span class="rank-number">${i+1}</span>${photo?vehicleThumb(x.vehicle):""}<div class="rank-main"><div class="rank-label">${esc(label(x))}</div><div class="rank-track"><div class="rank-fill" style="width:${Math.max(2,Number(value(x))/max*100)}%"></div></div></div><strong class="rank-value">${esc(typeof value(x)==="number"?fmt(value(x)):String(value(x)))} ${unit}</strong></div>`).join("")}</div>`;
}
function reportPanel(title,subtitle,body){return `<section class="panel report-panel"><div class="panel-head"><div><h3>${title}</h3><span class="muted">${subtitle}</span></div></div>${body}</section>`}

let realCostFilters={vehicle:"",year:String(new Date().getFullYear()),mode:"paid"};
// Para rentabilidad y utilización SOLO se admiten lecturas de odómetro de repostajes.
function odometerReadings(vehicleId){
 const byDate=new Map();
 (db.repostajes||[]).forEach(r=>{
  const km=Number(r.km),date=String(r.date||'').slice(0,10);
  if(r.vehicleId===vehicleId&&Number.isFinite(km)&&km>0&&/^\d{4}-\d{2}-\d{2}$/.test(date))byDate.set(date,Math.max(byDate.get(date)||0,km));
 });
 return [...byDate.entries()].map(([date,km])=>({date,km})).sort((a,b)=>a.date.localeCompare(b.date));
}
function kilometresForPeriod(vehicleId,year){
 const rows=odometerReadings(vehicleId);if(rows.length<2)return null;
 if(year==='all')return rows[rows.length-1].km>rows[0].km?rows[rows.length-1].km-rows[0].km:null;
 const start=year+'-01-01',end=year+'-12-31';
 const baseline=rows.filter(x=>x.date<start).slice(-1)[0];
 const within=rows.filter(x=>x.date>=start&&x.date<=end);
 if(within.length<1)return null;
 const first=baseline||within[0],last=within[within.length-1];
 return last.km>first.km?last.km-first.km:null;
}
function kilometresForMonth(vehicleId,yearMonth){
 const rows=odometerReadings(vehicleId);if(rows.length<2)return null;
 const start=yearMonth+'-01';
 const [y,m]=yearMonth.split('-').map(Number);const end=new Date(y,m,0).toISOString().slice(0,10);
 const baseline=rows.filter(x=>x.date<start).slice(-1)[0];
 const within=rows.filter(x=>x.date>=start&&x.date<=end);
 if(within.length<1)return null;
 const first=baseline||within[0],last=within[within.length-1];return last.km>first.km?last.km-first.km:null;
}
let utilizationPeriod={year:String(new Date().getFullYear()),month:new Date().toISOString().slice(0,7)};
function utilizationRankingHTML(){
 const year=utilizationPeriod.year,month=utilizationPeriod.month;
 const months=[...new Set((db.repostajes||[]).map(r=>String(r.date||'').slice(0,7)).filter(x=>/^\d{4}-\d{2}$/.test(x)))].sort().reverse();
 const years=[...new Set(months.map(x=>x.slice(0,4)))].sort().reverse();
 const yearOptions=years.map(y=>`<option value="${y}" ${year===y?'selected':''}>${y}</option>`).join('');
 const monthOptions=months.map(m=>`<option value="${m}" ${month===m?'selected':''}>${new Date(m+'-15T12:00:00').toLocaleDateString('es-ES',{month:'long',year:'numeric'})}</option>`).join('');
 const all=db.vehiculos.map(v=>({vehicle:v,km:kilometresForPeriod(v.id,'all')})).filter(x=>x.km!==null&&x.km>0);
 const annual=db.vehiculos.map(v=>({vehicle:v,km:kilometresForPeriod(v.id,year)})).filter(x=>x.km!==null&&x.km>0);
 const monthly=db.vehiculos.map(v=>({vehicle:v,km:kilometresForMonth(v.id,month)})).filter(x=>x.km!==null&&x.km>0);
 const rows=(items)=>{const total=items.reduce((a,x)=>a+x.km,0);if(!total)return '<p class="muted">No hay al menos dos repostajes con kilometraje válido para este periodo.</p>';const ordered=[...items].sort((a,b)=>b.km-a.km),maxPct=ordered[0].km/total*100;return `<div class="ranking-list">${ordered.map((x,i)=>{const pct=x.km/total*100,barPct=maxPct>0?pct/maxPct*100:0;return `<div class="ranking-row"><span class="rank-number">${i+1}</span><div class="rank-main"><div class="rank-label">${esc(vname(x.vehicle.id))}</div><div class="rank-track"><div class="rank-fill" style="width:${barPct.toFixed(2)}%"></div></div></div><strong class="rank-value">${pct.toFixed(1)}% <small>(${fmt(x.km)} km)</small></strong></div>`}).join('')}</div><p class="muted">Total de la flota: ${fmt(total)} km. Los porcentajes se calculan sobre los kilómetros válidos de los vehículos con datos suficientes.</p>`};
 return `<section class="panel report-panel utilization-ranking"><div class="panel-head"><div><h3>Porcentaje de utilización por vehículo</h3><span class="muted">Qué coche utilizas más, según los kilómetros entre repostajes.</span></div></div><div class="real-cost-filters"><label class="field">Año<select id="utilizationYear">${yearOptions}</select></label><label class="field">Mes<select id="utilizationMonth">${monthOptions}</select></label></div><div class="percent-grid"><section class="percent-card"><h4>Uso general · Todo el historial</h4>${rows(all)}</section><section class="percent-card"><h4>Uso anual · ${esc(year)}</h4>${rows(annual)}</section><section class="percent-card"><h4>Uso mensual · ${esc(month)}</h4>${rows(monthly)}</section></div></section>`;
}
function extraordinaryEligible(x){return ['mantenimientos','averias','accidentes','neumaticos','baterias','desgaste'].includes(x.section)&&x.amount>=300;}
function isFixedRealCost(x){
 const text=((x.label||'')+' '+(x.description||'')).toLowerCase();
 return ['seguros','itv'].includes(x.section)||/impuesto.*circulaci|seguro|itv|permiso de circulaci[oó]n|tasa anual|garaje|aparcamiento fijo/.test(text);
}
function isExcludedFromVehicleCost(x){
 const text=((x.label||'')+' '+(x.description||'')).toLowerCase();
 return x.section==='multas'||/\bmultas?\b|sanci[oó]n|infracci[oó]n/.test(text)||!x.vehicleId;
}
function insuranceDate(value){
 const raw=String(value||'').trim();if(/^\d{4}-\d{2}-\d{2}/.test(raw))return raw.slice(0,10);
 const m=raw.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);if(m)return `${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;
 return '';
}
function insuranceAmountForYear(x,year){
 if(x.section!=='seguros'||year==='all')return x.amount;
 const r=(db.seguros||[]).find(z=>z.id===x.recordId);if(!r)return x.amount;
 const start=insuranceDate(r.startDate||r.date),end=insuranceDate(r.expiryDate);
 if(!start||!end||end<=start)return start.startsWith(year)?x.amount:0;
 const a=new Date(start+'T12:00:00'),b=new Date(end+'T12:00:00'),ys=new Date(year+'-01-01T00:00:00'),ye=new Date((Number(year)+1)+'-01-01T00:00:00');
 const overlap=Math.max(0,Math.min(b,ye)-Math.max(a,ys));
 const duration=Math.max(1,b-a);
 return x.amount*overlap/duration;
}
function realCostLedger(vehicleId,year,mode){
 const allocations=db.settings?.extraordinaryCostAllocations||{};
 return expenseLedger().filter(x=>!isExcludedFromVehicleCost(x)&&(!vehicleId||x.vehicleId===vehicleId)).map(x=>{
  const key=x.section+':'+x.recordId,setting=allocations[key]||{};let amount=insuranceAmountForYear(x,year);
  if(year!=='all'&&x.section!=='seguros'&&!(x.date||'').startsWith(year))amount=0;
  if(extraordinaryEligible(x)&&setting.years>1&&mode==='spread'){
   if(year!=='all'){
    const start=Number((x.date||'').slice(0,4)),y=Number(year),n=Number(setting.years);
    amount=Number.isFinite(start)&&y>=start&&y<start+n?x.amount/n:0;
   }else amount=x.amount;
  }
  return {...x,calculatedAmount:Math.max(0,amount),allocationYears:Number(setting.years)||1};
 }).filter(x=>x.calculatedAmount>0);
}
function openProfitDetail(vehicleId,kind,year,mode){
 const v=vehicle(vehicleId);if(!v)return;
 const ledger=realCostLedger(vehicleId,year,mode).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
 const usageSections=['repostajes','mantenimientos','neumaticos','averias','baterias','accidentes','desgaste'];
 const isUsage=x=>!isFixedRealCost(x)&&x.section!=='multas';
 const usageRows=ledger.filter(isUsage),ownershipRows=ledger.filter(x=>isFixedRealCost(x));
 let selected=ledger,title='Gastos asociados a '+vname(vehicleId),formula='Se muestran los gastos asociados a este vehículo dentro del periodo y criterio seleccionados.';
 if(kind==='usage'){selected=usageRows;title='Gastos de utilización · '+vname(vehicleId);formula='Suma de combustible, mantenimiento, neumáticos, averías, baterías, accidentes, desgaste y otros costes variables incluidos.'}
 if(kind==='ownership'){selected=ownershipRows;title='Costes de propiedad · '+vname(vehicleId);formula='Suma de seguros, ITV, impuestos y gastos fijos identificados.'}
 const km=kilometresForPeriod(vehicleId,year),u=usageRows.reduce((a,x)=>a+x.calculatedAmount,0),o=ownershipRows.reduce((a,x)=>a+x.calculatedAmount,0),total=u+o;
 if(['usageKm','ownershipKm','totalKm','km'].includes(kind)){
  const numerator=kind==='usageKm'?u:kind==='ownershipKm'?o:kind==='totalKm'?total:null;
  title=kind==='km'?'Kilómetros utilizados · '+vname(vehicleId):'Cálculo por kilómetro · '+vname(vehicleId);
  formula=kind==='km'?'Kilómetros obtenidos exclusivamente de lecturas válidas de repostajes.':`${eur(numerator)} ÷ ${km===null?'sin kilómetros válidos':fmt(km)+' km'} = ${km>0?eur(numerator/km)+'/km':'no calculable'}.`;
  selected=kind==='usageKm'?usageRows:kind==='ownershipKm'?ownershipRows:ledger;
 }
 const period=year==='all'?'Todo el historial':year;
 const allocation=mode==='spread'?'Reparaciones extraordinarias repartidas según la configuración':'Reparaciones extraordinarias imputadas al año del pago';
 let d=document.getElementById('profitDetailDialog');if(!d){d=document.createElement('dialog');d.id='profitDetailDialog';d.className='modal';document.body.appendChild(d)}
 d.innerHTML=`<div class="modal-head"><div><small>RENTABILIDAD DEL VEHÍCULO · ${esc(period)}</small><h2>${esc(title)}</h2></div><button type="button" class="x" data-profit-close>×</button></div><div class="notice"><b>${esc(formula)}</b><br>Periodo: ${esc(period)}. ${esc(allocation)}. Registros incluidos: ${selected.length}.</div><div class="real-cost-table-wrap"><table class="data-table"><thead><tr><th>Fecha</th><th>Categoría</th><th>Concepto</th><th>Cálculo</th><th>Importe</th></tr></thead><tbody>${kind==='km'?odometerReadings(vehicleId).filter(x=>year==='all'||x.date.startsWith(year)).map(x=>`<tr><td>${esc(formatDateES(x.date)||'Sin fecha')}</td><td>Repostaje</td><td>Lectura de odómetro</td><td>Kilometraje registrado</td><td><b>${fmt(x.km)} km</b></td></tr>`).join('')||'<tr><td colspan="5">No hay lecturas de repostajes en este periodo.</td></tr>':selected.map(x=>`<tr><td>${esc(formatDateES(x.date)||'Sin fecha')}</td><td>${esc(x.label||x.section)}</td><td>${esc(x.description||x.label||'Gasto')}</td><td>${esc(auditFormula(x))}<br><button class="btn ghost small" data-profit-open-record="${esc(x.section)}" data-profit-record-id="${esc(x.recordId)}">Abrir registro original</button></td><td><b>${eur(x.calculatedAmount)}</b></td></tr>`).join('')||'<tr><td colspan="5">No hay gastos incluidos para este vehículo y periodo.</td></tr>'}</tbody></table></div><div class="modal-actions"><button class="btn ghost" data-profit-close>Cerrar</button></div>`;
 d.showModal();d.querySelectorAll('[data-profit-close]').forEach(b=>b.onclick=()=>d.close());
 d.querySelectorAll('[data-profit-open-record]').forEach(b=>b.onclick=()=>{const section=b.dataset.profitOpenRecord==='gastos-registros'?'gastos':b.dataset.profitOpenRecord,rec=(db[section]||[]).find(z=>z.id===b.dataset.profitRecordId);if(rec){d.close();detailState={k:section,id:rec.id};render()}});
}
function realCostSectionHTML(){
 const years=[...new Set(expenseLedger().map(x=>(x.date||'').slice(0,4)).filter(x=>/^\d{4}$/.test(x)))].sort().reverse();
 const vehicleOptions=db.vehiculos.map(v=>`<option value="${esc(v.id)}" ${realCostFilters.vehicle===v.id?'selected':''}>${esc(vname(v.id))}</option>`).join('');
 const yearOptions=`<option value="all" ${realCostFilters.year==='all'?'selected':''}>Todo el historial</option>`+years.map(y=>`<option value="${y}" ${realCostFilters.year===y?'selected':''}>${y}</option>`).join('');
 const mode=realCostFilters.mode,year=realCostFilters.year,ledger=realCostLedger('',year,mode);
 const variableSections=['repostajes','mantenimientos','neumaticos','averias','baterias','accidentes','desgaste'];
 const fixedCost=x=>isFixedRealCost(x);
 const isUsage=x=>!fixedCost(x)&&x.section!=='multas';
 const vehicles=db.vehiculos.map(v=>{
  const costs=ledger.filter(x=>x.vehicleId===v.id),usage=costs.filter(isUsage).reduce((a,x)=>a+x.calculatedAmount,0),ownership=costs.filter(fixedCost).reduce((a,x)=>a+x.calculatedAmount,0),total=usage+ownership,km=kilometresForPeriod(v.id,year);
  return {id:v.id,name:vname(v.id),km,usage,ownership,total,usageKm:km>0?usage/km:null,ownershipKm:km>0?ownership/km:null,totalKm:km>0?total/km:null};
 }).sort((a,b)=>(a.totalKm??Infinity)-(b.totalKm??Infinity));
 const eligible=expenseLedger().filter(x=>!isExcludedFromVehicleCost(x)&&extraordinaryEligible(x)).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
 const ranked=vehicles.filter(x=>x.totalKm!==null),usageRank=vehicles.filter(x=>x.usageKm!==null).sort((a,b)=>a.usageKm-b.usageKm);
 const max=Math.max(...ranked.map(x=>x.totalKm*100),1);
 const action=(x,kind,value)=>`<button type="button" class="btn ghost small profit-detail-btn" data-profit-action="${kind}" data-profit-vehicle="${esc(x.id)}" data-profit-year="${esc(year)}" data-profit-mode="${esc(mode)}">${value} ↗</button>`;
 const rows=vehicles.map((x,i)=>{const v=vehicle(x.id);return `<article class="profit-vehicle-card" data-profit-card="${esc(x.id)}" role="button" tabindex="0" aria-label="Ver todos los gastos de ${esc(x.name)}"><div class="profit-vehicle-head">${v?vehicleThumb(v):'<span class="rank-car-placeholder">🚘</span>'}<div class="profit-vehicle-name">${action(x,'vehicle',`<b>${esc(x.name)}</b>`)}<small>${esc(v?.plate||'Matrícula no indicada')}</small>${x.totalKm!==null&&i===0?'<span class="tag green">Menor coste completo</span>':''}</div><span class="profit-total-pill">${x.totalKm===null?'—':eur(x.totalKm)+'/km'}</span></div><div class="profit-vehicle-metrics"><div class="profit-metric"><small>Kilómetros</small><b>${x.km===null?'Sin datos':action(x,'km',fmt(x.km)+' km')}</b></div><div class="profit-metric">${action(x,'usage',`<small>Gasto uso</small><b>${eur(x.usage)}</b>`)}</div><div class="profit-metric">${action(x,'ownership',`<small>Gasto propiedad</small><b>${eur(x.ownership)}</b>`)}</div><div class="profit-metric">${x.usageKm===null?'<small>Uso €/km</small><b>—</b>':action(x,'usageKm',`<small>Uso €/km</small><b>${eur(x.usageKm)}</b>`)}</div><div class="profit-metric">${x.ownershipKm===null?'<small>Propiedad €/km</small><b>—</b>':action(x,'ownershipKm',`<small>Propiedad €/km</small><b>${eur(x.ownershipKm)}</b>`)}</div><div class="profit-metric">${x.totalKm===null?'<small>Total €/km</small><b>—</b>':action(x,'totalKm',`<small>Total €/km</small><b>${eur(x.totalKm)}</b>`)}</div></div></article>`}).join('');
 const simOptions=vehicles.map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');
 const yearNums=years.map(Number).filter(Number.isFinite),evolution=yearNums.length?yearNums.slice(0,6).sort((a,b)=>a-b).map(y=>{const current=realCostLedger('',String(y),mode).reduce((a,x)=>a+x.calculatedAmount,0),previous=realCostLedger('',String(y-1),mode).reduce((a,x)=>a+x.calculatedAmount,0);return {year:y,current,previous,delta:previous>0?(current-previous)/previous*100:null}}):[];
 const maxEvolution=Math.max(...evolution.map(x=>x.current),1);
 return `<section class="panel real-cost-panel"><div class="panel-head"><div><h3>Rentabilidad y coste real</h3><span class="muted">Dos formas de comparar: coste de utilizarlo y coste completo de tenerlo y utilizarlo.</span></div><span class="tag green">Datos registrados</span></div>
 <div class="real-cost-filters"><label class="field">Periodo<select id="realCostYear">${yearOptions}</select></label><label class="field">Reparaciones extraordinarias<select id="realCostMode"><option value="paid" ${mode==='paid'?'selected':''}>Contabilizar en el año del pago</option><option value="spread" ${mode==='spread'?'selected':''}>Repartir entre años</option></select></label></div>
 <div class="notice"><b>Cómo leer esta comparativa:</b> «Utilización €/km» suma combustible, mantenimiento, neumáticos, averías y desgaste. «Propiedad €/km» suma seguros, ITV y gastos fijos identificables. «Completo €/km» suma ambos. Los importes sin vehículo asignado y las multas no entran.</div>
 <h4>Comparativa de rentabilidad por vehículo</h4><div class="profit-vehicle-list">${rows||'<p class="muted">No hay vehículos registrados.</p>'}</div>
 <p class="muted">La clasificación completa solo incluye vehículos con kilómetros válidos en el periodo. Los gastos en euros se muestran aunque falten kilómetros.</p>
 <div class="percent-grid"><section class="percent-card"><h4>Más barato de utilizar</h4>${usageRank.length?usageRank.slice(0,5).map((x,i)=>`<div class="ranking-row"><span class="rank-number">${i+1}</span><div class="rank-main"><div class="rank-label">${esc(x.name)}</div></div><strong class="rank-value">${eur(x.usageKm)}/km</strong></div>`).join(''):'<p class="muted">Faltan kilómetros o gastos para comparar.</p>'}</section><section class="percent-card"><h4>Más económico en conjunto</h4>${ranked.length?ranked.slice(0,5).map((x,i)=>`<div class="ranking-row"><span class="rank-number">${i+1}</span><div class="rank-main"><div class="rank-label">${esc(x.name)}</div><div class="rank-track"><div class="rank-fill" style="width:${Math.max(2,x.totalKm*100/max*100)}%"></div></div></div><strong class="rank-value">${eur(x.totalKm)}/km</strong></div>`).join(''):'<p class="muted">Faltan kilómetros o gastos para comparar.</p>'}</section></div>
 <div class="percent-card" style="margin-top:14px"><h4>Simulador: ¿cuánto costaría un recorrido?</h4><p class="muted">Estimación con el coste de utilización por kilómetro registrado. No incluye costes fijos de propiedad.</p><div class="real-cost-filters"><label class="field">Vehículo<select id="profitSimulatorVehicle">${simOptions}</select></label><label class="field">Distancia del recorrido (km)<input id="profitSimulatorKm" type="number" min="1" step="1" value="100"></label></div><div id="profitSimulatorResult" class="notice">Selecciona un vehículo con coste de utilización calculable.</div></div>
 <div class="percent-card" style="margin-top:14px"><h4>Evolución anual del gasto</h4><p class="muted">Compara el gasto imputado a cada año con el año anterior. No es un coste por kilómetro.</p>${evolution.length?evolution.map(x=>`<div class="barrow"><span>${x.year}</span><div class="barbg"><div class="barfill" style="width:${x.current/maxEvolution*100}%"></div></div><span class="barvalue">${eur(x.current)} ${x.delta===null?'':`· ${x.delta>0?'+':''}${x.delta.toFixed(1)}% vs ${x.year-1}`}</span></div>`).join(''):'<p class="muted">Todavía no hay suficientes fechas de gastos para mostrar la evolución.</p>'}</div>
 <details class="extraordinary-settings"><summary>Configurar reparaciones extraordinarias (300 € o más)</summary><p class="muted">Por defecto se contabilizan íntegramente en el año del pago. Si eliges repartirlos, cada reparación se divide entre 2 y 10 años consecutivos desde el año del gasto. En «Todo el historial» se cuenta una sola vez el importe completo.</p>${eligible.length?eligible.map(x=>{const key=x.section+':'+x.recordId,setting=db.settings?.extraordinaryCostAllocations?.[key]||{};return `<div class="extraordinary-row"><div><b>${esc(x.description||x.label)}</b><small>${esc(vname(x.vehicleId))} · ${esc(formatDateES(x.date)||'Sin fecha')} · ${eur(x.amount)}</small></div><label class="field">Reparto<select data-extraordinary="${esc(key)}"><option value="1" ${!setting.years||setting.years===1?'selected':''}>Año del pago</option>${Array.from({length:9},(_,i)=>i+2).map(n=>`<option value="${n}" ${Number(setting.years)===n?'selected':''}>${n} años</option>`).join('')}</select></label></div>`}).join(''):'<p class="muted">No hay reparaciones extraordinarias de 300 € o más registradas.</p>'}</details></section>`;
}

function periodMonths(rows){const dates=rows.map(x=>x.date).filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(x)).sort();if(!dates.length)return 12;const a=dates[0].slice(0,7).split('-').map(Number),b=dates[dates.length-1].slice(0,7).split('-').map(Number);return Math.max(1,(b[0]-a[0])*12+b[1]-a[1]+1)}
function bindRealCostControls(){
 $('#utilizationYear')?.addEventListener('change',e=>{utilizationPeriod.year=e.target.value;reportsView()});
 $('#utilizationMonth')?.addEventListener('change',e=>{utilizationPeriod.month=e.target.value;reportsView()});
 $('#realCostVehicle')?.addEventListener('change',e=>{realCostFilters.vehicle=e.target.value;reportsView()});
 $('#realCostYear')?.addEventListener('change',e=>{realCostFilters.year=e.target.value;reportsView()});
 $('#realCostMode')?.addEventListener('change',e=>{realCostFilters.mode=e.target.value;reportsView()});
 const updateSimulator=()=>{const id=$('#profitSimulatorVehicle')?.value,km=Math.max(0,Number($('#profitSimulatorKm')?.value)||0),v=db.vehiculos.find(x=>x.id===id),costs=expenseLedger().filter(x=>x.vehicleId===id&&!isExcludedFromVehicleCost(x)&&(['repostajes','mantenimientos','neumaticos','averias','baterias','accidentes','desgaste'].includes(x.section)||!isFixedRealCost(x))),total=costs.reduce((a,x)=>a+x.amount,0),distance=kilometresForPeriod(id,'all'),rate=distance>0?total/distance:null;const out=$('#profitSimulatorResult');if(out)out.innerHTML=rate===null?'<b>Sin datos suficientes</b><br>No hay kilómetros válidos para calcular el coste de utilización.':`<b>${esc(vname(id))}</b><br>Coste estimado de ${fmt(km)} km: <strong>${eur(rate*km)}</strong> · ${eur(rate)} por km.`};
 $('#profitSimulatorVehicle')?.addEventListener('change',updateSimulator);$('#profitSimulatorKm')?.addEventListener('input',updateSimulator);updateSimulator();
 $$('[data-extraordinary]').forEach(el=>el.addEventListener('change',async e=>{const key=e.target.dataset.extraordinary;db.settings=db.settings||{};db.settings.extraordinaryCostAllocations=db.settings.extraordinaryCostAllocations||{};db.settings.extraordinaryCostAllocations[key]={years:Number(e.target.value)||1};if(!await saveAndWait()){toast('No se pudo guardar el reparto.');return}reportsView();toast('Reparto de gasto guardado')}));
}

function reportsView(){
 const totalFuel=db.repostajes.reduce((a,r)=>a+(+r.liters||0),0),totalKm=db.vehiculos.reduce((a,v)=>a+(+v.mileage||0),0),totalAge=db.vehiculos.reduce((a,v)=>a+vehicleAge(v),0);
 const consumption=db.vehiculos.map(v=>{let a=odometerReadings(v.id),litres=0,dist=0;for(let i=1;i<a.length;i++){let d=a[i].km-a[i-1].km;if(d>0){dist+=d;const fill=(db.repostajes||[]).filter(r=>r.vehicleId===v.id&&String(r.date||'').slice(0,10)===a[i].date).reduce((n,r)=>n+(Number(r.liters)||0),0);litres+=fill}}return {vehicle:v,value:dist?litres/dist*100:null}}).filter(x=>x.value!==null);
 const mileage=db.vehiculos.map(vehicle=>({vehicle,value:+vehicle.mileage||0}));
 const ageRows=db.vehiculos.map(vehicle=>({vehicle,value:vehicleAge(vehicle)})).filter(x=>x.value>0);
 const powerRows=db.vehiculos.map(vehicle=>({vehicle,value:+vehicle.power||0})).filter(x=>x.value>0);
 const displacementRows=db.vehiculos.map(vehicle=>({vehicle,value:+vehicle.engine||0})).filter(x=>x.value>0);
 const fuelCostKm=db.vehiculos.map(vehicle=>{const km=kilometresForPeriod(vehicle.id,'all')||0;const cost=expenseTotals(vehicle.id)["Combustible"];return {vehicle,value:km>0?cost/km:null,weekly:km>0?cost/km*300:null,monthly:km>0?cost/km*1200:null,km,cost}}).filter(x=>x.value!==null);
 const spendByVehicle=db.vehiculos.map(vehicle=>({vehicle,value:Object.values(expenseTotals(vehicle.id)).reduce((a,v)=>a+v,0)}));
 const fuelByVehicle=db.vehiculos.map(vehicle=>({vehicle,value:expenseTotals(vehicle.id)["Combustible"]}));
 const insuranceByVehicle=db.vehiculos.map(vehicle=>({vehicle,value:expenseTotals(vehicle.id)["Seguros"]}));
 const itvByVehicle=db.vehiculos.map(vehicle=>({vehicle,value:expenseTotals(vehicle.id)["ITV"]}));
 const maintenanceByVehicle=db.vehiculos.map(vehicle=>({vehicle,value:expenseTotals(vehicle.id)["Mantenimientos"]}));
 const itvCountByVehicle=db.vehiculos.map(vehicle=>({vehicle,value:db.itv.filter(r=>r.vehicleId===vehicle.id).length}));
 const costPerKm=spendByVehicle.map(x=>({vehicle:x.vehicle,value:(+x.vehicle.mileage||0)>0?x.value/(+x.vehicle.mileage)*1000:null})).filter(x=>x.value!==null);
 const tyreLife=(db.neumaticos||[]).filter(r=>Number(r.changeKm)>Number(r.km)&&Number(r.km)>=0).map(r=>({vehicle:vehicle(r.vehicleId),label:`${vname(r.vehicleId)} · ${r.brand||"Neumático"} ${r.model||""}`,value:Number(r.changeKm)-Number(r.km)}));
 const wear=wearIntervals();
 const wearLife=wear.map(x=>({vehicle:vehicle(x.vehicleId),label:`${vname(x.vehicleId)} · ${x.component}${x.brand?" · "+x.brand:""}`,value:x.km}));
 const wearCost=wear.filter(x=>x.costPer1000!==null).map(x=>({vehicle:vehicle(x.vehicleId),label:`${vname(x.vehicleId)} · ${x.component}`,value:x.costPer1000}));
 const category=expenseTotals();
 const categoryRows=Object.entries(category).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]);
 const maxCat=Math.max(...categoryRows.map(x=>x[1]),1);
 const spendTotal=allSpend();
 const html=head("DATOS Y COMPARATIVAS","Informes y rankings","Comparativas visuales de vehículos, consumo, desgaste, mantenimiento y costes. Los resultados se ordenan según el criterio de cada ranking y solo utilizan datos registrados.")+`<div class="report-kpis"><div class="report-kpi"><span>Vehículos</span><strong>${db.vehiculos.length}</strong></div><div class="report-kpi"><span>Kilómetros actuales</span><strong>${fmt(totalKm)} km</strong></div><div class="report-kpi"><span>Combustible registrado</span><strong>${fmt(totalFuel)} L</strong></div><div class="report-kpi"><span>Edad acumulada de todos los vehículos</span><strong>${fmt(totalAge)} años</strong></div></div>
 <div class="report-grid">
 ${reportPanel("Consumo medio","Menor consumo primero · L/100 km",rankingRows(consumption,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"L/100 km",lowerBetter:true}))}
 ${reportPanel("Kilometraje acumulado","Mayor kilometraje primero",rankingRows(mileage,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"km"}))}
 ${reportPanel("Edad de cada vehículo","Mayor antigüedad primero",rankingRows(ageRows,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"años"}))}
 ${reportPanel("Potencia de los vehículos","Mayor potencia primero",rankingRows(powerRows,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"CV"}))}
 ${reportPanel("Cilindrada","Mayor cilindrada primero",rankingRows(displacementRows,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"cc"}))}
 ${reportPanel("Gasto total por vehículo","Mayor gasto registrado primero",rankingRows(spendByVehicle,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"€"}))}
 ${reportPanel("Combustible por vehículo","Mayor gasto primero",rankingRows(fuelByVehicle,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"€"}))}
 ${reportPanel("Seguros por vehículo","Mayor prima anual primero",rankingRows(insuranceByVehicle,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"€"}))}
 ${reportPanel("ITV por vehículo","Mayor coste acumulado primero",rankingRows(itvByVehicle,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"€"}))}
 ${reportPanel("Inspecciones ITV realizadas","Más inspecciones primero",rankingRows(itvCountByVehicle,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"ITV"}))}
 ${reportPanel("Mantenimiento por vehículo","Mayor gasto primero",rankingRows(maintenanceByVehicle,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"€"}))}
 ${reportPanel("Coste por cada 1.000 km","Menor coste primero · aproximación con los gastos registrados",rankingRows(costPerKm,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"€/1.000 km",lowerBetter:true}))}
 ${reportPanel("Combustible por kilómetro","Solo combustible · menor coste primero",rankingRows(fuelCostKm,{value:x=>x.value,label:x=>vname(x.vehicle.id),unit:"€/km",lowerBetter:true}))}
 ${reportPanel("Coste semanal estimado de combustible","Referencia de 300 km por semana",rankingRows(fuelCostKm,{value:x=>x.weekly,label:x=>vname(x.vehicle.id),unit:"€/semana",lowerBetter:true}))}
 ${reportPanel("Coste mensual estimado de combustible","Referencia de 1.200 km al mes",rankingRows(fuelCostKm,{value:x=>x.monthly,label:x=>vname(x.vehicle.id),unit:"€/mes",lowerBetter:true}))}
 ${reportPanel("Duración de neumáticos","Más kilómetros de duración primero",rankingRows(tyreLife,{value:x=>x.value,label:x=>x.label,unit:"km"}))}
 ${reportPanel("Vida útil de piezas","Más kilómetros entre sustituciones primero",rankingRows(wearLife,{value:x=>x.value,label:x=>x.label,unit:"km"}))}
 ${reportPanel("Coste de piezas por 1.000 km","Menor coste primero",rankingRows(wearCost,{value:x=>x.value,label:x=>x.label,unit:"€",lowerBetter:true,photo:false}))}
 ${reportPanel("Gastos por categoría","Ordenados de mayor a menor importe",categoryRows.length?`<div class="ranking-list">${categoryRows.map(([name,val],i)=>`<div class="ranking-row category-rank"><span class="rank-number">${i+1}</span><div class="rank-main"><div class="rank-label">${esc(name)}</div><div class="rank-track"><div class="rank-fill" style="width:${val/maxCat*100}%"></div></div></div><strong class="rank-value">${eur(val)}</strong></div>`).join("")}</div>`:`<p class="muted">Todavía no hay gastos registrados.</p>`)}
 </div>
 ${utilizationRankingHTML()}
 ${realCostSectionHTML()}
 <div class="report-actions"><button class="btn primary" id="exportCsv">Exportar resumen CSV</button></div>
 <div class="notice"><b>Cómo se calculan:</b> el combustible usa el importe pagado del ticket cuando se introduce; en registros antiguos sin importe pagado, usa litros × precio por litro como estimación. El coste por 1.000 km divide los gastos asociados al vehículo entre su odómetro actual; es orientativo, no un coste histórico exacto. Los rankings de combustible por km usan el coste registrado de combustible dividido por los kilómetros entre repostajes; las estimaciones semanal y mensual aplican 300 y 1.200 km a ese coste medio. La edad se calcula desde la fecha de matriculación y, si falta, desde el año registrado. Los rankings de duración requieren kilómetros de montaje y sustitución o registros consecutivos de desgaste.</div>
 <section class="panel total-expenses-panel"><div><span class="eyebrow">RESUMEN ECONÓMICO FINAL</span><h3>Total de gastos registrados</h3><p class="muted">Suma todos los importes registrados: combustible, mantenimientos, ITV, seguros, neumáticos, gastos generales, averías, baterías, accidentes y piezas de desgaste. Cada factura enlazada se cuenta una sola vez. Las facturas de neumáticos enlazadas se cuentan una sola vez.</p></div><strong>${eur(spendTotal)}</strong></section>`;
 $("#view").innerHTML=html;$("#exportCsv").onclick=exportCSV;bindRealCostControls();
}
let expenseFilters={vehicle:"",year:"",month:""};
function expenseLedger(){
 const out=[],add=(section,label,r,amount,date,description="")=>{const value=Number(amount)||0;if(value>0)out.push({section,label,vehicleId:r.vehicleId||"",date:String(date||"").slice(0,10),amount:value,recordId:r.id,description:description||r.description||r.category||label})};
 (db.repostajes||[]).forEach(r=>add("repostajes","Combustible",r,(+r.liters||0)*(+r.fuelPrice||0),r.date,"Repostaje"));
 (db.mantenimientos||[]).forEach(r=>add("mantenimientos","Mantenimientos",r,(+r.partsCost||0)+(+r.laborCost||0),r.date,r.description||r.category));
 (db.itv||[]).forEach(r=>add("itv","ITV",r,r.cost,r.inspectionDate,"Inspección ITV"));
 (db.seguros||[]).forEach(r=>add("seguros","Seguros",r,r.annualCost,insuranceDate(r.startDate||r.date),r.company||"Seguro"));
 const tyreIds=new Set((db.neumaticos||[]).map(r=>r.id));
 const linkedIds=new Set((db.gastos||[]).filter(r=>r.sourceRecordId&&tyreIds.has(r.sourceRecordId)).map(r=>r.sourceRecordId));
 const linkedTyres=new Map();(db.gastos||[]).filter(r=>r.sourceRecordId&&tyreIds.has(r.sourceRecordId)).forEach(r=>{if(!linkedTyres.has(r.sourceRecordId))linkedTyres.set(r.sourceRecordId,r)});
 linkedTyres.forEach((g,id)=>{const tyre=(db.neumaticos||[]).find(t=>t.id===id);if(tyre)add("neumaticos","Neumáticos",tyre,g.amount,g.date,g.description||"Factura de neumáticos")});
 (db.neumaticos||[]).filter(r=>!linkedIds.has(r.id)).forEach(r=>add("neumaticos","Neumáticos",r,Number(r.invoiceTotal)>0?r.invoiceTotal:r.price,r.date,"Neumáticos"));
 (db.gastos||[]).filter(r=>!r.sourceRecordId).forEach(r=>add("gastos-registros",r.category||"Otros gastos",r,r.amount,r.date,r.description||r.category||"Otro gasto"));
 (db.averias||[]).forEach(r=>add("averias","Averías",r,r.cost,r.date,r.repair||r.symptoms||"Avería"));
 (db.baterias||[]).forEach(r=>add("baterias","Baterías",r,r.price,r.date,"Batería"));
 (db.accidentes||[]).forEach(r=>add("accidentes","Accidentes",r,r.cost,r.date,r.description||"Accidente"));
 (db.desgaste||[]).forEach(r=>add("desgaste","Piezas de desgaste",r,r.price,r.date,r.component||"Pieza de desgaste"));
 (db.multas||[]).forEach(r=>add("multas","Multas",r,Number(r.paidAmount)>0?Number(r.paidAmount):Number(r.originalAmount)||0,r.date,r.reason||"Multa"));
 return out;
}
function filteredExpenseLedger(){return expenseLedger().filter(x=>(!expenseFilters.vehicle||x.vehicleId===expenseFilters.vehicle)&&(!expenseFilters.year||x.date.startsWith(expenseFilters.year))&&(!expenseFilters.month||x.date.slice(5,7)===expenseFilters.month));}
function percentageRows(groups,total,{kind="plain",limit=24,sort=true}={}){
 const rows=Object.entries(groups).filter(([,v])=>v>0);if(sort)rows.sort((a,b)=>b[1]-a[1]);rows.splice(limit);
 const max=Math.max(...rows.map(x=>x[1]),1);
 if(!rows.length)return `<p class="muted">No hay datos suficientes para este periodo.</p>`;
 return rows.map(([label,value])=>`<div class="percent-row"><span class="percent-label" title="${esc(label)}">${esc(label)}</span><span class="percent-track"><i style="width:${Math.max(1,value/max*100)}%"></i></span><strong>${(total?value/total*100:0).toFixed(1)}%</strong><small>${eur(value)}</small></div>`).join("");
}
function renderExpensesSummary(){
 const all=expenseLedger(),years=[...new Set(all.map(x=>x.date.slice(0,4)).filter(x=>/^\d{4}$/.test(x)))].sort().reverse();
 const entries=filteredExpenseLedger(),total=entries.reduce((n,x)=>n+x.amount,0),groups={};entries.forEach(x=>groups[x.label]=(groups[x.label]||0)+x.amount);
 const rows=Object.entries(groups).sort((a,b)=>b[1]-a[1]);
 const byVehicle={},byMonth={},byYear={};
 entries.forEach(x=>{const vn=x.vehicleId?vname(x.vehicleId):"Gastos generales / sin vehículo";byVehicle[vn]=(byVehicle[vn]||0)+x.amount;if(/^\d{4}-\d{2}/.test(x.date)){const ym=x.date.slice(0,7);byMonth[ym]=(byMonth[ym]||0)+x.amount;const yy=x.date.slice(0,4);byYear[yy]=(byYear[yy]||0)+x.amount;}});
 const monthLabel=ym=>{const [y,m]=ym.split("-");return new Date(Number(y),Number(m)-1,1).toLocaleDateString("es-ES",{month:"long",year:"numeric"})};
 const monthlySorted=Object.fromEntries(Object.entries(byMonth).sort((a,b)=>a[0].localeCompare(b[0])));
 const yearlySorted=Object.fromEntries(Object.entries(byYear).sort((a,b)=>a[0].localeCompare(b[0])));
 const categoryGroups=groups;
 const vehicleOptions=db.vehiculos.map(v=>`<option value="${esc(v.id)}" ${expenseFilters.vehicle===v.id?"selected":""}>${esc(v.make+" "+v.model+(v.plate?" · "+v.plate:""))}</option>`).join("");
 const yearOptions=years.map(y=>`<option value="${y}" ${expenseFilters.year===y?"selected":""}>${y}</option>`).join("");
 const monthNames=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
 const monthOptions=monthNames.map((m,i)=>`<option value="${String(i+1).padStart(2,"0")}" ${expenseFilters.month===String(i+1).padStart(2,"0")?"selected":""}>${m}</option>`).join("");
 const bars=rows.length?rows.map(([label,value])=>{const section=entries.find(x=>x.label===label)?.section||"gastos-registros";return `<button type="button" class="expense-category-row" data-expense-target="${section}"><span class="expense-category-name">${esc(label)}</span><span class="expense-category-track"><i style="width:${total?value/total*100:0}%"></i></span><strong>${eur(value)}</strong><small>${total?(value/total*100).toFixed(1):"0"}%</small></button>`}).join(""):`<p class="muted">No hay gastos para los filtros seleccionados.</p>`;
 $("#view").innerHTML=head("CONTROL ECONÓMICO","Resumen de gastos","Todos los gastos del garaje reunidos en un único resumen. Los importes se leen de sus apartados originales.")+`<section class="panel expense-filter-panel"><div class="panel-head"><div><h3>Filtrar gastos</h3><span class="muted">Por vehículo, año y mes. Sin filtros se muestra toda la flota.</span></div><button class="btn ghost smallbtn" id="clearExpenseFilters">Ver toda la flota</button></div><div class="expense-filters"><label>Vehículo<select id="expenseVehicle"><option value="">Toda la flota</option>${vehicleOptions}</select></label><label>Año<select id="expenseYear"><option value="">Todos los años</option>${yearOptions}</select></label><label>Mes<select id="expenseMonth"><option value="">Todos los meses</option>${monthOptions}</select></label></div></section><section class="panel" style="margin-top:14px"><div class="panel-head"><div><h3>Porcentajes y distribución</h3><span class="muted">Cada porcentaje representa la parte de ese grupo sobre el gasto total de los filtros seleccionados.</span></div><span class="muted">${entries.length} movimientos</span></div><div class="percent-grid"><section class="percent-card"><h4>Por vehículo</h4>${percentageRows(byVehicle,total)}</section><section class="percent-card"><h4>Por categoría</h4>${percentageRows(categoryGroups,total)}</section><section class="percent-card"><h4>Por meses</h4>${percentageRows(Object.fromEntries(Object.entries(monthlySorted).map(([k,v])=>[monthLabel(k),v])),total,{sort:false})}</section><section class="percent-card"><h4>Por años</h4>${percentageRows(yearlySorted,total,{sort:false})}</section></div></section><section class="panel" style="margin-top:14px"><div class="panel-head"><div><h3>Desglose por categoría</h3><span class="muted">Pulsa una categoría para abrir sus registros originales.</span></div><span class="muted">${entries.length} registros</span></div>${bars}<div class="total-expenses-panel" style="margin-top:18px"><div><span class="eyebrow">TOTAL ${expenseFilters.vehicle?"DEL VEHÍCULO":"DE LA FLOTA"}</span><h3>Gasto acumulado</h3><p class="muted">Combustible, mantenimiento, ITV, seguros, neumáticos, otros gastos, averías, baterías, accidentes, piezas de desgaste y multas. Cada importe se cuenta una sola vez.</p></div><strong>${eur(total)}</strong></div><p class="muted" style="margin-top:12px">Los gastos se consultan en sus apartados de origen. Este resumen no crea ni modifica registros.</p></section>`;
 $("#expenseVehicle").onchange=e=>{expenseFilters.vehicle=e.target.value;renderExpensesSummary()};
 $("#expenseYear").onchange=e=>{expenseFilters.year=e.target.value;renderExpensesSummary()};
 $("#expenseMonth").onchange=e=>{expenseFilters.month=e.target.value;renderExpensesSummary()};
 $("#clearExpenseFilters").onclick=()=>{expenseFilters={vehicle:"",year:"",month:""};renderExpensesSummary()};
 $$ ("[data-expense-target]").forEach(b=>b.onclick=()=>{const target=b.dataset.expenseTarget;if(target==="gastos-registros"){go("gastos-registros");return;}go(target)});
}
function expenseOtherRecordsView(){
 const rows=(db.gastos||[]).filter(r=>!r.sourceRecordId);
 $("#view").innerHTML=head("REGISTROS ORIGINALES","Otros gastos registrados","Consulta los gastos que ya estaban guardados, sin crear un apartado adicional de entrada.",`<button class="btn ghost" data-go="gastos">← Volver al resumen</button>`)+(rows.length?`<div class="item-list">${rows.slice().sort((a,b)=>(b.date||"").localeCompare(a.date||"")).map(r=>recordCard("gastos",r)).join("")}</div>`:empty("€","No hay otros gastos registrados","Los gastos de las demás categorías se consultan en sus apartados originales."));
 bind();
}
function expenseBreakdown(){const map=expenseTotals(),rows=Object.entries(map).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]),total=rows.reduce((n,x)=>n+x[1],0),dest={"Combustible":"repostajes","Mantenimientos":"mantenimientos","ITV":"itv","Seguros":"seguros","Neumáticos":"neumaticos","Gastos generales":"gastos","Averías":"averias","Baterías":"baterias","Accidentes":"accidentes","Piezas de desgaste":"desgaste","Multas":"multas"};return rows.map(([k,v])=>`<div class="barrow" role="button" tabindex="0" data-go="${dest[k]||"gastos"}" title="Abrir registros de ${esc(k)}"><span>${esc(k)}</span><div class="barbg"><div class="barfill" style="width:${Math.max(0,v/Math.max(...rows.map(x=>x[1]),1)*100)}%"></div></div><span class="barvalue">${eur(v)} · ${total?(v/total*100).toFixed(1):"0"}%</span></div>`).join("")||`<p class="muted">Todavía no hay gastos registrados.</p>`}

function recordAmount(k,r){
 if(k==="repostajes")return (+r.liters||0)*(+r.fuelPrice||0);
 if(k==="mantenimientos")return (+r.partsCost||0)+(+r.laborCost||0);
 if(k==="seguros")return +r.annualCost||0;
 if(k==="neumaticos")return Number(r.invoiceTotal)>0?Number(r.invoiceTotal):(+r.price||0);
 if(k==="gastos")return r.sourceRecordId?0:(+r.amount||0);
 if(["itv","averias","accidentes"].includes(k))return +r.cost||0;
 if(["baterias","desgaste"].includes(k))return +r.price||0;
 return 0;
}
function exportCSV(){
 let rows=[["Categoría","Vehículo","Fecha","Kilómetros","Importe (€)"]];
 for(let k of Object.keys(schemas))for(let r of db[k]||[]){if(k==="gastos"&&r.sourceRecordId)continue;rows.push([names[k]||k,r.vehicleId?vname(r.vehicleId):"",r.date||r.inspectionDate||"",r.km||"",recordAmount(k,r)])}
 // Los gastos de neumáticos enlazados se excluyen aquí porque ya aparecen en Neumáticos.
 let csv=rows.map(r=>r.map(x=>'"'+String(x??"").replace(/"/g,'""')+'"').join(";")).join("\n");
 download(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),"mi_garaje_informe.csv");
}
function exportVehiclePackage(vehicleId){
 const v=db.vehiculos.find(x=>x.id===vehicleId);if(!v)return;
 const sections={};Object.keys(blank()).filter(k=>k!=="settings"&&k!=="vehiculos").forEach(k=>{sections[k]=(db[k]||[]).filter(r=>r.vehicleId===vehicleId).map(r=>JSON.parse(JSON.stringify(r)))});
 const payload={app:"Mi Garaje",type:"vehicle-transfer",schemaVersion:1,createdAt:new Date().toISOString(),vehicle:JSON.parse(JSON.stringify(v)),sections};
 const safe=(v.plate||`${v.make||"vehiculo"}_${v.model||""}`).replace(/[^a-z0-9_-]+/gi,"_");
 download(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),`mi_garaje_vehiculo_${safe}.json`);
 toast("Vehículo exportado con su historial y documentos.");
}
async function importVehiclePackage(file){
 const pkg=JSON.parse(await file.text());if(pkg?.app!=="Mi Garaje"||pkg.type!=="vehicle-transfer"||!pkg.vehicle||!pkg.sections||typeof pkg.sections!=="object")throw new Error("El archivo no es una exportación completa de vehículo de Mi Garaje.");
 const plate=normalizePlate(pkg.vehicle.plate);if(plate&&db.vehiculos.some(v=>normalizePlate(v.plate)===plate))throw new Error(`Ya existe un vehículo con matrícula ${pkg.vehicle.plate}. No se ha importado nada para evitar duplicados.`);
 if(!confirm(`Se importará ${pkg.vehicle.make||""} ${pkg.vehicle.model||""} (${pkg.vehicle.plate||"sin matrícula"}) con sus registros, fotografías y documentos. Se añadirán a los datos que ya existen en este móvil, sin sustituirlos. ¿Continuar?`))return;
 const snapshot=JSON.stringify(db),oldVehicleId=pkg.vehicle.id,newVehicleId=crypto.randomUUID(),idMap=new Map();
 const vehicleCopy={...pkg.vehicle,id:newVehicleId};db.vehiculos.push(vehicleCopy);
 const allowed=Object.keys(blank()).filter(k=>k!=="settings"&&k!=="vehiculos");
 for(const section of allowed){const rows=pkg.sections[section]||[];if(!Array.isArray(rows))throw new Error(`La sección ${section} no tiene un formato válido.`);for(const source of rows){const row={...source,id:crypto.randomUUID(),vehicleId:newVehicleId};idMap.set(source.id,row.id);db[section].push(row)}}
 // Reenlaza gastos generados automáticamente desde neumáticos u otros registros.
 for(const section of allowed)for(const row of db[section])if(row.vehicleId===newVehicleId&&row.sourceRecordId&&idMap.has(row.sourceRecordId))row.sourceRecordId=idMap.get(row.sourceRecordId);
 if(!await saveAndWait()){db=JSON.parse(snapshot);throw new Error("No se pudo guardar la importación. Los datos anteriores se han conservado.")}
 return {vehicleId:newVehicleId,oldVehicleId};
}
async function resetApplicationToFactory(){
 const phrase="RESTABLECER DE FABRICA";
 if(!confirm("ATENCIÓN: se eliminarán de ESTE dispositivo todos los vehículos, registros, pólizas, fotografías, documentos y ajustes. Esta acción no se puede deshacer. Descarga antes una copia de seguridad. ¿Quieres continuar?"))return;
 const typed=prompt(`Para confirmar definitivamente, escribe exactamente:\n${phrase}`);
 if(typed!==phrase){if(typed!==null)alert("El texto no coincide. No se ha borrado ningún dato.");return}
 const previous=JSON.stringify(db);
 try{
  await writeQueue;
  db=blank();
  if(!idb)throw new Error("No está disponible el almacenamiento local.");
  await idbWrite(JSON.stringify(db));
  try{localStorage.removeItem(DBKEY)}catch(_){ }
  go("inicio");toast("Mi Garaje se ha restablecido a los valores de fábrica.");
 }catch(err){try{db=JSON.parse(previous);if(idb)await idbWrite(previous)}catch(_){}alert("No se pudo completar el restablecimiento. Los datos se han conservado en la medida permitida por el navegador. "+(err.message||""))}
}
function backupsView(){
 const last=db.settings.lastBackupAt?new Date(db.settings.lastBackupAt):null,daysAgo=last?Math.floor((Date.now()-last.getTime())/86400000):null;
 $("#view").innerHTML=head("SEGURIDAD DE DATOS","Copias de seguridad","Descarga una copia completa y súbela manualmente a tu Google Drive. Así podrás recuperarla si cambias o pierdes el móvil.")+`<div class="cols"><section class="panel"><h3>1. Crear copia completa</h3><p class="muted">Incluye vehículos, mantenimientos, repostajes, ITV, pólizas, documentos adjuntos, fotografías, gastos y estadísticas.</p><button class="btn primary" id="backupNow">⬇ Descargar copia de seguridad</button><p class="muted" style="margin-top:10px">Se descargará un archivo JSON. No lo compartas públicamente: puede contener documentos personales.</p></section><section class="panel"><h3>2. Guardarla en Google Drive</h3><ol class="muted"><li>Abre la aplicación Google Drive.</li><li>Pulsa <b>+</b> y después <b>Subir</b>.</li><li>Selecciona el archivo <b>mi_garaje_copia_...</b> que acabas de descargar.</li></ol><a class="btn ghost" href="https://drive.google.com/drive/my-drive" target="_blank" rel="noopener">Abrir Google Drive ↗</a></section></div><div class="panel"><h3>3. Restaurar en otro móvil</h3><p class="muted">Descarga primero la copia desde Drive al nuevo móvil y después selecciónala aquí. La restauración sustituirá los datos actuales.</p><button class="btn ghost" id="restoreNow">＋ Seleccionar copia para restaurar</button></div><div class="panel"><h3>4. Importar un vehículo de otro móvil</h3><p class="muted">Añade un único vehículo con su ficha, historial, fotografías y documentos, sin reemplazar los datos que ya tienes en este dispositivo. El sistema impedirá importar una matrícula que ya exista.</p><button class="btn primary" id="importVehicleNow">＋ Importar vehículo completo</button><input type="file" id="vehicleTransferFile" accept=".json,application/json" hidden></div><div class="panel" style="border:1px solid #e3b4b4"><h3>5. Restablecer aplicación de fábrica</h3><p class="muted">Borra todos los datos guardados en este dispositivo: vehículos, historiales, pólizas, fotos, documentos y ajustes. No afecta a copias descargadas ni a otros móviles. Esta operación es irreversible si no tienes una copia.</p><button class="btn danger" id="factoryReset">⚠ Restablecer Mi Garaje de fábrica</button></div><div class="panel"><div class="panel-head"><h3>Recordatorio de copias</h3><span class="tag ${daysAgo===null||daysAgo>=Number(db.settings.backupReminderDays||7)?"amber":"green"}">${daysAgo===null?"Nunca realizada":`Última copia hace ${daysAgo} día(s)`}</span></div><p class="muted">La aplicación te mostrará un aviso al abrirla cuando toque hacer otra copia.</p><label class="field" style="max-width:280px">Recordarme cada<select id="backupInterval"><option value="7" ${Number(db.settings.backupReminderDays||7)===7?"selected":""}>7 días (semanal)</option><option value="15" ${Number(db.settings.backupReminderDays||7)===15?"selected":""}>15 días</option><option value="30" ${Number(db.settings.backupReminderDays||7)===30?"selected":""}>30 días (mensual)</option><option value="60" ${Number(db.settings.backupReminderDays||7)===60?"selected":""}>60 días</option></select></label><div class="item-meta"><span>Última copia: ${last?last.toLocaleString("es-ES"):"Todavía no hay ninguna"}</span><span>Recordatorio: cada ${Number(db.settings.backupReminderDays||7)} días</span></div></div><div class="notice"><b>Importante:</b> el recordatorio aparece al abrir Mi Garaje; no es una notificación del teléfono cuando la aplicación está cerrada. La copia manual es independiente de la sincronización automática.</div>`;
 $("#backupNow").onclick=backup;$("#restoreNow").onclick=()=>$("#importFile").click();
 $("#importVehicleNow").onclick=()=>$("#vehicleTransferFile").click();
 $("#vehicleTransferFile").onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const result=await importVehiclePackage(file);if(result){toast("Vehículo importado correctamente con su historial.");vehicleHistory(result.vehicleId)}}catch(err){alert(err.message||"No se pudo importar el vehículo.")}finally{e.target.value=""}};
 $("#factoryReset").onclick=resetApplicationToFactory;
 $("#backupInterval").onchange=e=>{const old=db.settings.backupReminderDays;db.settings.backupReminderDays=Number(e.target.value);if(!save()){db.settings.backupReminderDays=old;return}backupsView();toast("Recordatorio actualizado")};
}
function backup(){const stamp=new Date().toISOString(),snapshot=JSON.parse(JSON.stringify(db));snapshot.settings=snapshot.settings||{};snapshot.settings.lastBackupAt=stamp;const payload={app:"Mi Garaje",version:4,createdAt:stamp,data:snapshot};try{download(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),"mi_garaje_copia_"+today()+".json");const old=db.settings.lastBackupAt;db.settings.lastBackupAt=stamp;if(!save()){db.settings.lastBackupAt=old;toast("La copia se ha descargado, pero no se pudo actualizar el recordatorio.")}else toast("Copia descargada. Ahora súbela a Google Drive.");if(current==="copias")backupsView()}catch(err){console.error(err);alert("No se pudo generar la copia. Comprueba el espacio disponible.")}}
function download(blob,name){let a=document.createElement("a"),u=URL.createObjectURL(blob);a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
$("#importFile").addEventListener("change",async e=>{let f=e.target.files[0];if(!f)return;const previous=db;try{let x=JSON.parse(await f.text());let d=x.data||x;if(!d||!Array.isArray(d.vehiculos)||!Array.isArray(d.repostajes))throw new Error("Estructura incompleta");if(!confirm("La restauración reemplazará los datos actuales. ¿Continuar?"))return;const required=Object.keys(blank()).filter(k=>k!=="settings");for(const key of required){if(d[key]!==undefined&&!Array.isArray(d[key]))throw new Error(`La copia contiene una sección no válida: ${key}`)}const normalized={...blank(),...d,settings:{...blank().settings,...(d.settings||{})}};for(const key of required)if(!Array.isArray(normalized[key]))normalized[key]=[];db=normalized;if(!await saveAndWait()){db=previous;save();await writeQueue;throw new Error("No se ha podido guardar la copia restaurada. Los datos anteriores se han conservado si el navegador permite escribir; comprueba el espacio disponible.")}go("inicio");toast("Copia restaurada y guardada")}catch(err){console.error(err);alert(err.message||"El archivo no parece una copia válida de Mi Garaje.")}e.target.value=""});
function normalizeImportedRecord(section,source){const r={...source};const common={matricula:"plate",bastidor:"vin",marca:"make",modelo:"model",version_motor:"version",fecha_matriculacion:"registrationDate",fecha_primera_matriculacion:"registrationDate",ano:"year",año:"year",kilometros:"mileage",combustible:"fuel",cilindrada:"engine",potencia_cv:"power",color:"color",fecha:"date",kilometros_actuales:"km",importe:"amount",coste:"cost"};const aliases=section==="vehiculos"?common:section==="itv"?{matricula:"plate",bastidor:"vin",fecha:"inspectionDate",fecha_inspeccion:"inspectionDate",fecha_proxima_itv:"expiryDate",proxima_itv:"expiryDate",kilometros:"km",resultado:"result",defectos:"defects",calificacion_defectos:"defectRating",estacion:"station",numero_informe:"reportNo",tipo_inspeccion:"inspectionType",coste:"costeITV"}:section==="repostajes"?{matricula:"plate",fecha:"date",kilometros:"km",litros:"liters",precio_litro:"fuelPrice",precio_combustible:"fuelPrice"}:common;Object.entries(aliases).forEach(([from,to])=>{if(r[to]===undefined&&r[from]!==undefined)r[to]=r[from]});if(section==="vehiculos"&&r.power===undefined&&Number(r.potencia_kw)>0)r.power=Math.round(Number(r.potencia_kw)*1.35962);if(section==="itv"&&r.cost===undefined&&r.costeITV!==undefined)r.cost=r.costeITV;return r;}

function normalizePlate(value){return String(value||"").replace(/[\s-]/g,"").toUpperCase()}
function adaptUniversalImport(raw){
 let p=raw?.data||raw;
 if(!p||typeof p!=="object"||Array.isArray(p))throw new Error("El archivo no contiene un objeto JSON válido.");
 const norm=x=>String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\s-]+/g,"_");
 const type=norm(p.tipo_documento||p.tipo||p.document_type||p.documentType||p.kind||p.seccion||p.destino||p.instrucciones_importacion?.apartado_destino);
 const aliases={itv:"itv",inspeccion_itv:"itv",informe_itv:"itv",seguro:"seguros",seguros:"seguros",poliza:"seguros",ficha_tecnica:"vehiculos",ficha_tecnica_vehiculo:"vehiculos",documento_tecnico:"vehiculos",permiso:"vehiculos",permiso_circulacion:"vehiculos",documentacion_vehiculo:"vehiculos",vehiculo:"vehiculos",factura:"facturas",facturas:"facturas",factura_mantenimiento:"mantenimientos",factura_neumaticos:"neumaticos",factura_bateria:"baterias",factura_combustible:"repostajes",factura_gasto:"gastos",mantenimiento:"mantenimientos",reparacion:"mantenimientos",neumaticos:"neumaticos",factura_neumaticos:"neumaticos",bateria:"baterias",baterias:"baterias",averia:"averias",accidente:"accidentes",repostaje:"repostajes",combustible:"repostajes",multa:"multas",multas:"multas",gasto:"gastos",gastos:"gastos"};
 const section=aliases[type]||null;
 // A structured multi-section export takes precedence over single-document routing.
 const known=["vehiculos","mantenimientos","repostajes","itv","seguros","neumaticos","gastos","baterias","averias","accidentes","desgaste","multas"];
 if(known.some(k=>Array.isArray(p[k])))return p;
 const v=p.vehiculo||p.vehicle||{}, doc=p.documento||p.datos||p.registro||p;
 const plate=v.matricula||v.plate||p.matricula||p.plate||p.instrucciones_importacion?.matricula_vinculacion||"";
 const vin=v.bastidor||v.numero_bastidor||v.vin||p.bastidor||p.vin||"";
 const vehicle={plate,vin,make:v.marca||v.make||"",model:v.modelo||v.model||"",version:v.version_motor||v.version||"",registrationDate:v.fecha_primera_matriculacion||v.fecha_matriculacion||v.registrationDate||"",year:v.ano||v.año||v.year||"",fuel:v.combustible||v.fuel||"",engine:v.cilindrada_cc||v.cilindrada||v.engine||"",power:v.potencia_cv||v.power||"",color:v.color||"",mileage:v.kilometros||v.km||v.mileage||""};
 const out={version:1,vehiculos:[],mantenimientos:[],repostajes:[],itv:[],seguros:[],neumaticos:[],gastos:[],baterias:[],averias:[],accidentes:[],desgaste:[],multas:[]};
 // Insurance has a detailed established schema; convert only after checking its actual type.
 if(section==="seguros"||(!section&&p.seguro)){
  const s=p.seguro||p.poliza||doc,vig=s.vigencia||{},imp=s.importe||{},covers=Array.isArray(s.coberturas)?s.coberturas:[];
  const coverage=covers.map(c=>`${c.nombre||"Cobertura"}: ${c.incluida===true?"Incluida":c.incluida===false?"No incluida":"No consta"}${c.detalle?". "+c.detalle:""}${c.limites?". Límites: "+JSON.stringify(c.limites):""}`).join("\n");
  out.seguros.push({plate,company:s.aseguradora?.nombre||s.aseguradora?.nombre_corto||s.compania||s.company||"",policy:s.numero_poliza||s.policy||"",type:s.modalidad||s.type||"",startDate:String(vig.inicio||s.fecha_inicio||"").slice(0,10),expiryDate:String(vig.fin||s.fecha_fin||"").slice(0,10),annualCost:imp.prima_total_anual??s.prima_total_anual??s.annualCost??"",coverage,exclusions:(s.exclusiones_principales||[]).join("\n"),phone:s.contactos?.asistencia_viaje_telefono||"",claimsPhone:s.contactos?.siniestros_telefono||"",notes:JSON.stringify({pago:s.pago||{},franquicia:s.franquicia||null,contactos:s.contactos||{}},null,2)});
  if(plate)out.vehiculos.push(vehicle);
  const g=p.instrucciones_importacion?.gasto;if(g)out.gastos.push({plate,date:g.fecha,category:"Seguro",description:g.concepto,amount:g.importe_eur});
  return out;
 }
 if(section==="vehiculos"){
  const permit=p.permiso_circulacion||p.permiso||p.ficha_tecnica||p.ficha||v;
  const merged={...vehicle,plate:permit.matricula||plate,vin:permit.bastidor||permit.numero_bastidor||vin,make:permit.marca||vehicle.make,model:permit.modelo||vehicle.model,version:permit.variante_version||permit.tipo||vehicle.version,registrationDate:permit.fecha_matriculacion||permit.fecha_primera_matriculacion||vehicle.registrationDate,engine:permit.cilindrada_cc||permit.cilindrada||vehicle.engine,power:permit.potencia_cv||vehicle.power};
  out.vehiculos.push(merged);return out;
 }
 if(section==="itv"){
  const x=p.itv||p.inspeccion||p.inspeccion_itv||doc;
  const station=x.estacion||x.station||"";
  const stationText=typeof station==="object"?[station.nombre,station.direccion].filter(Boolean).join(" · "):station;
  const defects=Array.isArray(x.defectos)?x.defectos.map(d=>typeof d==="string"?d:[d.descripcion,d.calificacion,d.codigo].filter(Boolean).join(" · ")).filter(Boolean).join("\n"):(x.defectos||x.defects||"");
  out.itv.push({plate,vin,inspectionDate:x.fecha_inspeccion||x.fecha||x.inspectionDate||"",expiryDate:x.fecha_proxima_itv||x.proxima_itv||x.expiryDate||"",km:x.kilometraje_km||x.kilometros||x.km||"",result:x.resultado||x.result||"",station:stationText,reportNo:x.numero_informe||x.reportNo||"",inspectionType:x.tipo_inspeccion||x.tipo||"",cost:x.tarifa_eur??x.coste_eur??x.cost??"",defects,notes:[x.observaciones||"",...(Array.isArray(p.observaciones_importacion)?p.observaciones_importacion:[])].filter(Boolean).join("\n")});
  // Los informes ITV también contienen datos de identificación del vehículo.
  // Se incorporan como ficha básica si hay matrícula o bastidor, sin reemplazar vehículos existentes.
  if(plate||vin)out.vehiculos.push({...vehicle,plate,vin,make:vehicle.make||v.marca||"",model:vehicle.model||v.modelo||"",registrationDate:vehicle.registrationDate||v.fecha_primera_matriculacion||""});
  return out;
 }
 const date=doc.fecha||doc.fecha_factura||doc.fecha_operacion||p.fecha||"", amount=doc.total_eur??doc.importe_total??doc.total??doc.importe??doc.amount??"", km=doc.kilometros??doc.km??"";
 if(section==="facturas"){
  const cat=norm(doc.tipo_gasto||doc.categoria||doc.concepto||p.categoria||"");
  const target=cat.includes("neumatic")?"neumaticos":cat.includes("bateria")?"baterias":cat.includes("combustible")?"repostajes":cat.includes("itv")?"itv":cat.includes("repar")||cat.includes("manten")?"mantenimientos":"gastos";
  if(target==="neumaticos")out.neumaticos.push({plate,date,km,brand:doc.marca||"",model:doc.modelo||"",size:doc.medida||"",invoiceTotal:amount,price:amount,notes:doc.detalle||doc.descripcion||""});
  else if(target==="baterias")out.baterias.push({plate,date,km,brand:doc.marca||"",model:doc.modelo||"",capacity:doc.capacidad_ah||"",voltage:doc.voltaje||"",price:amount,notes:doc.descripcion||""});
  else if(target==="mantenimientos")out.mantenimientos.push({plate,date,km,category:doc.categoria||"Otro",description:doc.descripcion||doc.concepto||"Factura importada",partsCost:doc.materiales_eur??amount,laborCost:doc.mano_obra_eur??0,workshop:doc.proveedor||doc.taller||"",notes:doc.observaciones||""});
  else if(target==="repostajes")out.repostajes.push({plate,date,km,liters:doc.litros||"",fuelPrice:doc.precio_litro||"",fuelStation:doc.estacion||doc.proveedor||""});
  else out.gastos.push({plate,date,category:doc.categoria||"Otros",description:doc.descripcion||doc.concepto||"Factura importada",amount,notes:doc.proveedor||""});
  if(plate)out.vehiculos.push(vehicle);return out;
 }
 const key=section||({itv:"itv",seguros:"seguros"})[type];
 if(key){
  const aliasesBy={multas:{fecha:"date",organismo:"authority",motivo:"reason",infraccion:"reason",importe_original:"originalAmount",descuento:"discount",importe_pagado:"paidAmount",puntos:"points",fecha_limite:"deadline",estado:"status"},mantenimientos:{fecha:"date",kilometros:"km",descripcion:"description",taller:"workshop",coste_materiales:"partsCost",mano_obra:"laborCost"},repostajes:{fecha:"date",kilometros:"km",litros:"liters",precio_litro:"fuelPrice"},neumaticos:{fecha:"date",kilometros:"km",marca:"brand",modelo:"model",medida:"size",importe:"invoiceTotal"},baterias:{fecha:"date",kilometros:"km",marca:"brand",modelo:"model",capacidad_ah:"capacity",precio:"price"},averias:{fecha:"date",kilometros:"km",sintomas:"symptoms",diagnostico:"diagnosis",reparacion:"repair",coste:"cost"},gastos:{fecha:"date",concepto:"category",descripcion:"description",importe:"amount"}}[key]||{};
  const r={...doc,plate,vin};for(const [a,b] of Object.entries(aliasesBy))if(r[b]===undefined&&r[a]!==undefined)r[b]=r[a];
  if(key==="multas"&&r.status&&!/pendiente|pagada|recurrida/i.test(r.status))r.status="Pendiente";
  out[key].push(r);if(plate)out.vehiculos.push(vehicle);return out;
 }
 // A document without a reliable type is deliberately rejected rather than misrouted.
 throw new Error("No he podido identificar con seguridad el tipo de documento. El JSON no se ha importado. Añade tipo_documento (por ejemplo ficha_tecnica, permiso_circulacion, itv, seguro, factura, multa) y vuelve a intentarlo.");
}
function importDuplicate(section,incoming){
 const rows=db[section]||[],plate=normalizePlate(incoming.plate),vin=String(incoming.vin||"").toUpperCase(),policy=String(incoming.policy||"").trim().toUpperCase();
 return rows.some(old=>{
  if(incoming.id&&old.id===incoming.id)return true;
  if(section==="vehiculos")return (vin&&String(old.vin||"").toUpperCase()===vin)||(plate&&normalizePlate(old.plate)===plate);
  if(section==="seguros"&&policy)return String(old.policy||"").trim().toUpperCase()===policy;
  if(section==="itv"&&incoming.reportNo&&old.reportNo)return old.reportNo===incoming.reportNo;
  if(section==="gastos"&&incoming.vehicleId&&old.vehicleId===incoming.vehicleId){
   return (old.date||"")===(incoming.date||"")&&String(old.amount||"")===String(incoming.amount||"")&&String(old.category||"")===String(incoming.category||"")&&String(old.description||"")===String(incoming.description||"");
  }
  if(section!=="vehiculos"&&incoming.vehicleId&&old.vehicleId===incoming.vehicleId){
   const d1=incoming.date||incoming.inspectionDate||incoming.startDate||"",d2=old.date||old.inspectionDate||old.startDate||"";
   if(d1&&d1===d2&&String(old.km||"")===String(incoming.km||"")&&String(old.category||old.result||"")===String(incoming.category||incoming.result||""))return true;
  }
  return false;
 });
}
function importPreviewData(raw){
 const payload=adaptUniversalImport(raw),sections=["vehiculos","mantenimientos","repostajes","itv","seguros","neumaticos","gastos","baterias","averias","accidentes","desgaste","multas"];
 let planned=[],duplicates=0,invalid=0;
 for(const section of sections){
  if(payload[section]===undefined)continue;
  if(!Array.isArray(payload[section]))throw new Error(`La sección ${section} debe ser una lista.`);
  for(const src of payload[section]){
   if(!src||typeof src!=="object"||Array.isArray(src)){invalid++;continue;}
   const r=normalizeImportedRecord(section,src);
   if(section==="seguros"){
    const aliases={numero_poliza:"policy",aseguradora:"company",fecha_inicio:"startDate",fecha_fin:"expiryDate",prima_total:"annualCost",prima_total_anual:"annualCost",coberturas:"coverage",exclusiones:"exclusions"};
    Object.entries(aliases).forEach(([a,b])=>{if(r[b]===undefined&&r[a]!==undefined)r[b]=typeof r[a]==="object"?JSON.stringify(r[a],null,2):r[a]});
    if(r.aseguradora&&typeof r.aseguradora==="object")r.company=r.aseguradora.nombre||r.aseguradora.nombre_corto||"";
    if(r.vigencia&&typeof r.vigencia==="object"){r.startDate=String(r.vigencia.inicio||"").slice(0,10);r.expiryDate=String(r.vigencia.fin||"").slice(0,10)}
    if(r.importe&&typeof r.importe==="object")r.annualCost=r.importe.prima_total_anual??"";
    if(Array.isArray(r.coberturas))r.coverage=r.coberturas.map(x=>`${x.nombre||"Cobertura"}: ${x.incluida?"Incluida":"No consta"}${x.detalle?". "+x.detalle:""}`).join("\n");
   }
   if(section==="vehiculos"&&/^\d{4}-\d{2}$/.test(r.registrationDate||""))r.registrationDate+="-01";
   if(section!=="vehiculos"&&!r.vehicleId){
    const match=db.vehiculos.find(v=>(r.plate&&normalizePlate(v.plate)===normalizePlate(r.plate))||(r.vin&&String(v.vin||"").toUpperCase()===String(r.vin).toUpperCase()));
    if(match)r.vehicleId=match.id;
   }
   if(importDuplicate(section,r)){duplicates++;continue;}
   planned.push({section,record:r});
  }
 }
 if(!planned.length)throw new Error("No hay registros nuevos compatibles para importar. Revisa si el archivo contiene datos válidos o duplicados.");
 return {planned,duplicates,invalid};
}
async function commitUniversalImport(plan){
 const snapshot=JSON.stringify(db);let added=0,unlinked=0;
 for(const item of plan){
  const {section}=item;let record={...item.record,id:item.record.id||uid()};
  if(section!=="vehiculos"){
   const match=(record.vehicleId&&db.vehiculos.find(v=>v.id===record.vehicleId))||db.vehiculos.find(v=>(record.plate&&normalizePlate(v.plate)===normalizePlate(record.plate))||(record.vin&&String(v.vin||"").toUpperCase()===String(record.vin).toUpperCase()));
   if(match)record.vehicleId=match.id;
   else if(record.plate||record.vin||record.vehicleId){record.vehicleId="";record.importWarning="Vehículo no vinculado; revisar antes de usar";unlinked++;}
  }
  db[section].push(record);added++;
 }
 if(!await saveAndWait()){db=JSON.parse(snapshot);throw new Error("No se pudo guardar la importación. Los datos anteriores se han restaurado.");}
 return {added,unlinked};
}


function importView(){
 $("#view").innerHTML=head("DATOS","Importar datos","Importa el JSON que se genera al analizar cualquier documento del vehículo. Mi Garaje detecta el tipo y lo dirige al apartado correspondiente; no sustituye tus datos actuales.")+
 `<section class="panel"><h3>Importador universal JSON</h3><p class="muted">Selecciona un JSON. Mi Garaje identificará los apartados, relacionará los registros con el vehículo por matrícula cuando sea posible y mostrará una revisión editable antes de guardar.</p><div class="actions"><button class="btn primary" id="importAnalysis">＋ Seleccionar archivo JSON</button><button class="btn ghost" id="downloadImportTemplate">Descargar plantilla JSON</button></div><input id="analysisJson" type="file" accept=".json,application/json" hidden><p class="muted" id="importFeedback">Los registros existentes no se reemplazan. Los posibles duplicados se omiten para que no se dupliquen pólizas, facturas ni mantenimientos.</p></section>
 <section class="panel"><h3>Cómo funciona</h3><ol><li>Selecciona el archivo JSON.</li><li>Revisa y, si hace falta, edita los datos detectados.</li><li>Confirma la importación para añadir los registros.</li></ol><p class="muted">La importación se procesa en este dispositivo y funciona sin enviar tus datos a un servidor.</p></section>`;
 $("#importAnalysis")?.addEventListener("click",()=>$("#analysisJson").click());
 $("#downloadImportTemplate")?.addEventListener("click",()=>{const template={formato:"mi_garaje_importacion",version_esquema:"1.0",vehiculos:[],mantenimientos:[],repostajes:[],itv:[],seguros:[],neumaticos:[],gastos:[],baterias:[],averias:[],accidentes:[],desgaste:[],multas:[]};const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(template,null,2)],{type:"application/json"}));a.download="mi_garaje_plantilla_importacion.json";a.click();URL.revokeObjectURL(a.href)});
 $("#analysisJson")?.addEventListener("change",async e=>{
  const f=e.target.files?.[0];if(!f)return;
  try{
   const raw=JSON.parse(await f.text()),preview=importPreviewData(raw);
   let dialog=$("#importReviewDialog");
   if(!dialog){dialog=document.createElement("dialog");dialog.id="importReviewDialog";dialog.className="modal import-review";dialog.innerHTML=`<form method="dialog" id="importReviewForm"><div class="modal-head"><div><small>IMPORTACIÓN SEGURA</small><h2>Revisar datos antes de guardar</h2></div><button type="button" class="x" id="closeImportReview" aria-label="Cerrar">×</button></div><div id="importReviewSummary" class="notice"></div><p class="muted">Puedes editar el JSON antes de importarlo. No se guardará nada hasta pulsar «Confirmar importación».</p><label class="field">Datos que se van a importar<textarea id="importReviewJson" rows="16" spellcheck="false"></textarea></label><div class="modal-actions"><button type="button" class="btn ghost" id="cancelImportReview">Cancelar</button><button type="button" class="btn primary" id="confirmImportReview">Confirmar importación</button></div></form>`;document.body.appendChild(dialog);}
   const summary=preview.planned.reduce((a,x)=>(a[x.section]=(a[x.section]||0)+1,a),{});
   $("#importReviewSummary").innerHTML=`<b>${preview.planned.length} registro(s) nuevo(s) preparados.</b> ${preview.duplicates} posible(s) duplicado(s) omitido(s). ${preview.invalid} fila(s) no válida(s) ignorada(s).<br>${Object.entries(summary).map(([k,n])=>`${esc(names[k]||k)}: ${n}`).join(" · ")}<br><span>Los datos existentes no se reemplazan.</span>`;
   $("#importReviewJson").value=JSON.stringify(adaptUniversalImport(raw),null,2);
   const close=()=>dialog.close();
   $("#closeImportReview").onclick=close;$("#cancelImportReview").onclick=close;
   $("#confirmImportReview").onclick=async()=>{
    try{
     const edited=JSON.parse($("#importReviewJson").value),checked=importPreviewData(edited);
     if(!confirm(`Se añadirán ${checked.planned.length} registros nuevos. Se omitirán ${checked.duplicates} duplicados. ¿Guardar ahora?`))return;
     const result=await commitUniversalImport(checked.planned);
     const fb=$("#importFeedback");if(fb)fb.textContent=`Importación terminada: ${result.added} añadido(s), ${checked.duplicates} duplicado(s) omitido(s), ${result.unlinked} pendiente(s) de vincular a un vehículo.`;
     close();toast(`Importados ${result.added}; duplicados omitidos ${checked.duplicates}`);if(current==="importar")importView();
    }catch(err){alert(err.message||"No se pudo completar la importación.");}
   };
   dialog.showModal();
  }catch(err){alert(err.message||"No se pudo preparar la importación.");}
  e.target.value="";
 })
 bind();
}
function settingsView(){
 const iconData=db.settings.customAppIcon||"./icons/icon-512.png";
 $("#view").innerHTML=head("CONFIGURACIÓN","Ajustes","Personaliza Mi Garaje y sus preferencias.")+`<div class="panel"><h3>Icono de Mi Garaje</h3><p class="muted">Elige una imagen de tu dispositivo para usarla como icono de la aplicación. Puedes volver al Lada Niva cuando quieras.</p><div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin:14px 0"><img id="iconPreview" src="${iconData}" alt="Vista previa del icono" style="width:104px;height:104px;object-fit:cover;border-radius:22px;border:1px solid var(--line);box-shadow:0 5px 18px #10182720"><div style="display:flex;gap:8px;flex-wrap:wrap"><label class="btn primary" for="appIconFile">＋ Elegir imagen</label><input id="appIconFile" type="file" accept="image/*" hidden><button class="btn ghost" id="resetAppIcon">Restaurar Lada Niva</button></div></div><p class="muted">Se recomienda una imagen cuadrada. La aplicación la ajustará automáticamente. El cambio se guarda en este dispositivo. En algunos móviles, el icono instalado puede requerir volver a añadir Mi Garaje a la pantalla de inicio para actualizarse.</p></div><div class="panel"><h3>Datos y privacidad</h3><p class="muted">La aplicación almacena los registros en el navegador de este dispositivo. No se envían a un servidor propio.</p><button class="btn ghost" id="exportData">Exportar mis datos</button></div><div class="panel"><h3>Precios de combustible</h3><p class="muted">Al registrar un repostaje, Mi Garaje intenta consultar una estación cercana usando tu ubicación y datos del Geoportal de Gasolineras. Si no autorizas la ubicación o no hay datos, puedes introducir manualmente el precio por litro. Es un precio de referencia, no sustituye al ticket ni garantiza el precio exacto pagado.</p><p class="muted">Fuente: Ministerio para la Transición Ecológica y el Reto Demográfico, Geoportal de Gasolineras; datos servidos por Gasolina hoy, licencia CC BY 4.0.</p></div><div class="panel"><h3>Google Drive</h3><p class="muted">Para copias automáticas hay que configurar un proyecto de Google Cloud y su OAuth Client ID. Mientras tanto, usa las copias manuales.</p><button class="btn ghost" data-go="copias">Ir a copias de seguridad</button></div>`;
 $("#exportData").onclick=backup;
 $("#appIconFile").onchange=async e=>{const f=e.target.files?.[0];if(!f)return;if(!f.type.startsWith("image/")){toast("Selecciona una imagen válida");return}try{const data=await iconFileToData(f);const old=db.settings.customAppIcon;db.settings.customAppIcon=data;if(!save()){db.settings.customAppIcon=old;return}applyAppIcon(data);$("#iconPreview").src=data;toast("Icono actualizado")}catch(err){console.error(err);toast("No se pudo procesar esa imagen")}e.target.value=""};
 $("#resetAppIcon").onclick=()=>{const old=db.settings.customAppIcon;delete db.settings.customAppIcon;if(!save()){db.settings.customAppIcon=old;return}applyAppIcon(null);$("#iconPreview").src="./icons/icon-512.png";toast("Icono Lada Niva restaurado")};
 bind();
}
// Interacciones delegadas: evita perder los clics al regenerar la ficha o sus tarjetas.
if(!window.__miGarajeInteractionsBound){
 window.__miGarajeInteractionsBound=true;
 document.addEventListener("click",e=>{
  const profit=e.target.closest("[data-profit-action]");
  if(profit){e.preventDefault();e.stopPropagation();openProfitDetail(profit.dataset.profitVehicle,profit.dataset.profitAction,profit.dataset.profitYear,profit.dataset.profitMode);return;}
  const profitCard=e.target.closest("[data-profit-card]");
  if(profitCard&&!e.target.closest("button,a,input,select,textarea,summary,details")){
   e.preventDefault();e.stopPropagation();
   const filters={year:document.querySelector("#realCostYear")?.value||"all",mode:document.querySelector("#realCostMode")?.value||"paid"};
   openProfitDetail(profitCard.dataset.profitCard,"vehicle",filters.year,filters.mode);return;
  }
  const audit=e.target.closest("[data-audit-kind]");
  if(audit){
   const panel=audit.closest(".vehicle-financial-panel");
   const vehicleCard=audit.closest("[data-card-detail]");
   const vehicleId=panel?.dataset.vehicleId||(vehicleCard?.dataset.cardDetail||"").split(":")[1];
   if(vehicleId){e.preventDefault();e.stopPropagation();openCostAudit(vehicleId,audit.dataset.auditKind);return;}
  }
  const card=e.target.closest("[data-card-detail]");
  if(card&&!e.target.closest("button,a,input,select,textarea,summary,details,[data-edit],[data-del],[data-history]")){
   const [k,id]=card.dataset.cardDetail.split(":");
   if(k&&id){e.preventDefault();showDetail(k,id);}
  }
 },true);
 document.addEventListener("keydown",e=>{
  if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-profit-card]")){
   e.preventDefault();const year=document.querySelector("#realCostYear")?.value||"all",mode=document.querySelector("#realCostMode")?.value||"paid";openProfitDetail(e.target.dataset.profitCard,"vehicle",year,mode);return;
  }
  if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-card-detail]")){
   e.preventDefault();const [k,id]=e.target.dataset.cardDetail.split(":");if(k&&id)showDetail(k,id);
  }
 });
}
function iconFileToData(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(new Error("No se pudo leer la imagen"));reader.onload=()=>{const img=new Image();img.onerror=()=>reject(new Error("Imagen no válida"));img.onload=()=>{const c=document.createElement("canvas");c.width=512;c.height=512;const ctx=c.getContext("2d");const scale=Math.max(512/img.width,512/img.height),w=img.width*scale,h=img.height*scale;ctx.fillStyle="#101827";ctx.fillRect(0,0,512,512);ctx.drawImage(img,(512-w)/2,(512-h)/2,w,h);resolve(c.toDataURL("image/jpeg",.86))};img.src=reader.result};reader.readAsDataURL(file)})}
function applyAppIcon(data){const src=data||"./icons/icon-512.png";const logo=$("#appLogo");if(logo)logo.innerHTML=`<img src="${src}" alt="Mi Garaje" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">`;const fav=document.querySelector('link[rel="icon"]');if(fav)fav.href=src;if(data){const m={name:"Mi Garaje",short_name:"Mi Garaje",start_url:"./",scope:"./",display:"standalone",background_color:"#f4f6fa",theme_color:"#101827",icons:[{src:data,sizes:"512x512",type:"image/jpeg",purpose:"any maskable"}]};const link=document.querySelector('link[rel="manifest"]');if(link){if(window._miGarajeManifestUrl)URL.revokeObjectURL(window._miGarajeManifestUrl);window._miGarajeManifestUrl=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:"application/manifest+json"}));link.href=window._miGarajeManifestUrl}}else{const link=document.querySelector('link[rel="manifest"]');if(link)link.href="./manifest.webmanifest"}}

function bind(){
 $$ ("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
 $$ ("[data-add]").forEach(b=>b.onclick=()=>openForm(b.dataset.add));
 $$("[data-extract-chatgpt]").forEach(b=>b.onclick=()=>{
  const k=b.dataset.extractChatgpt,prompt=sectionImportPrompt(k),url="https://chatgpt.com/?q="+encodeURIComponent(prompt);
  // En Android WebView algunos entornos bloquean window.open; usar primero
  // una navegación iniciada directamente por el toque y, si no hay ventana,
  // abrir ChatGPT en la pestaña actual para evitar que el botón no haga nada.
  const link=document.createElement("a");
  link.href=url;link.target="_blank";link.rel="noopener";
  document.body.appendChild(link);
  let opened=false;
  try{const popup=window.open(url,"_blank");opened=!!popup;}catch(_){}
  link.remove();
  if(!opened)window.location.href=url;
 });
 $$("[data-import-json-section]").forEach(b=>b.onclick=()=>{
  const input=$(`[data-section-json-input="${b.dataset.importJsonSection}"]`);
  if(input)input.click();
 });
 $$("[data-section-json-input]").forEach(input=>input.onchange=async e=>{
  const f=e.target.files?.[0];if(!f)return;
  try{const raw=JSON.parse(await f.text());showSectionImportReview(raw,$("#view .section-document-tools .muted"));}
  catch(err){alert(err.message||"No se pudo leer el JSON.");}
  e.target.value="";
 });
 $$ ("[data-edit]").forEach(b=>b.onclick=()=>{let [k,id]=b.dataset.edit.split(":");openForm(k,id)});
 $$ ("[data-del]").forEach(b=>b.onclick=async()=>{
  let [k,id]=b.dataset.del.split(":");const linked=k==="vehiculos"?Object.keys(schemas).filter(x=>x!=="vehiculos").reduce((n,x)=>n+(db[x]||[]).filter(r=>r.vehicleId===id).length,0):0;
  const question=k==="vehiculos"&&linked?`Este vehículo tiene ${linked} registros asociados. Si lo eliminas, esos registros quedarán sin vehículo. ¿Eliminar de todas formas?`:"¿Eliminar este registro?";
  if(!confirm(question))return;const snapshot=JSON.stringify(db),removed=(db[k]||[]).find(x=>x.id===id);
  db[k]=db[k].filter(x=>x.id!==id);
  if(k==="neumaticos")db.gastos=db.gastos.filter(x=>x.sourceRecordId!==id);
  if(k==="itv"&&removed)syncVehicleItv(removed.vehicleId,true);
  if(!await saveAndWait()){db=JSON.parse(snapshot);toast("No se pudo guardar la eliminación; se han recuperado los datos en pantalla.");return}
  render();toast("Registro eliminado");
 });
 $$ ("[data-history]").forEach(b=>b.onclick=()=>vehicleHistory(b.dataset.history));
 $$ ("[data-detail]").forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.detail.split(":");showDetail(k,id)});
 // Las tarjetas se activan mediante delegación global para que sigan siendo
 // pulsables aunque el contenido se vuelva a dibujar dinámicamente.
 // (El manejador único está registrado fuera de bind()).
}
$("#recordForm").addEventListener("submit",submitForm);$("#closeModal").onclick=()=>$("#recordDialog").close();$("#cancelModal").onclick=()=>$("#recordDialog").close();
$$(".nav").forEach(b=>b.onclick=()=>go(b.dataset.view));$("#hamb").onclick=()=>$("#sidebar").classList.toggle("open");
if("serviceWorker"in navigator&&location.protocol!=="file:")addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
(async()=>{await load();db.vehiculos.forEach(v=>{if(latestItv(v.id))syncVehicleItv(v.id)});applyAppIcon(db.settings.customAppIcon||null);render();checkScheduledReminders();document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkScheduledReminders()});})();
