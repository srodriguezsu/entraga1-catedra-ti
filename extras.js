/* Tarima · extras.js — Entrega 2 (maqueta educativa, sin servidor). Se carga DESPUÉS del script de index.html. */
(function(){
document.title='Tarima · Maqueta educativa';

/* ---------- Aviso de demo + CSS (app a pantalla completa en celular) ---------- */
const st=document.createElement('style');
st.textContent=`#demo-banner{position:sticky;top:0;z-index:50;background:var(--sun);color:var(--sun-ink);font-size:12.5px;padding:8px 16px;text-align:center}
.tabbar button{font-size:11px;padding-inline:0}
.thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.thumbs div{aspect-ratio:1;border-radius:8px;background-size:cover!important}
.note b,.m b{color:var(--ink)}
@media (max-width:520px){.page{padding:0 0 20px;gap:12px}.stage{width:100%;gap:10px}.phone{max-width:none;border:0;border-radius:0;box-shadow:none;height:calc(100dvh - 140px)}.guide{padding:0 16px}}`;
document.head.appendChild(st);
document.body.insertAdjacentHTML('afterbegin','<div id="demo-banner" role="note"><b>Maqueta educativa</b> de la app móvil Tarima: datos de ejemplo, sin servidor ni cuentas reales. Proyecto académico · Cátedra Industrias TI · Equipo 13.</div>');

/* ---------- Fechas actualizadas (enero–febrero de 2027) ---------- */
DAYS.forEach((d,i)=>d[1]=4+i);
const CI={o1:'22 ene',o2:'29 ene',o4:'25 ene',o5:'5 feb',o6:'1 feb'};
OPP.forEach(o=>{if(CI[o.id])o.cierre=CI[o.id]});
REQS.mateo[0].d='120 asistentes · El Poblado · 12 feb · 45 min';
REQS.valeria[0].d='Laureles · inicio 15 feb · tema: fauna del Aburrá';
REQS.valeria[1].d='3 horas · El Poblado · 12 feb';
REQS.sofia[0].d='20 personas · 2 h · El Poblado · 27 feb';
const R=[['Semana del 3 al 9 de noviembre','Semana del 4 al 10 de enero'],['Vie 7 nov','Vie 8 ene'],['viernes 7','viernes 8'],['Mar 28 oct','Mar 29 dic']];
function fixDates(){const w=document.createTreeWalker(document.getElementById('phone'),NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){let t=n.nodeValue,o=t;R.forEach(([a,b])=>t=t.split(a).join(b));if(t!==o)n.nodeValue=t}}
new MutationObserver(fixDates).observe(document.getElementById('phone'),{childList:true,subtree:true});

/* ---------- Datos nuevos ---------- */
const MUN=['Medellín','Bello','Envigado','Itagüí','Sabaneta','La Estrella','Caldas','Copacabana','Girardota','Barbosa'];
const DISC=['Música','Danza','Artes plásticas'];
const TIPOS=['Presentación en vivo','Obra por encargo','Mural','Taller o clase','Ilustración'];
const SPS=[
 {id:'s1',n:'La Bodega Café-Teatro',m:'Laureles, Medellín',aforo:80,disc:['Música','Danza'],eq:'Sonido básico, tarima 4×3 m, camerino',pago:'$800.000 + 20 % de taquilla',fechas:['Vie 8 ene','Vie 15 ene','Jue 21 ene']},
 {id:'s2',n:'Casa Cultural El Ágora',m:'Bello',aforo:60,disc:['Danza','Música'],eq:'Salón con espejos, parlante',pago:'Uso sin costo a cambio de 1 función',fechas:['Sáb 9 ene','Sáb 16 ene']},
 {id:'s3',n:'Galería Mural Sur',m:'Envigado',aforo:120,disc:['Artes plásticas'],eq:'Paredes de exhibición, iluminación',pago:'Stand sin costo, venta directa',fechas:['Sáb 23 ene','Sáb 30 ene']},
 {id:'s4',n:'Teatro Parque Itagüí',m:'Itagüí',aforo:200,disc:['Música','Danza','Artes plásticas'],eq:'Escenario, luces, camerino',pago:'$350.000 por función',fechas:['Dom 10 ene','Dom 24 ene']}];
const REC=[
 {t:'Checklist de convocatoria',tipo:'Plantilla',d:'Todas',x:'[ ] Leí las bases completas\n[ ] Cumplo los requisitos de participación\n[ ] Portafolio en PDF actualizado\n[ ] Documentos de identidad\n[ ] Propuesta artística (1 página)\n[ ] Presupuesto básico\n[ ] Enviado antes de la fecha de cierre'},
 {t:'Rider técnico básico',tipo:'Plantilla',d:'Música',x:'Artista:\nFormato (solo, dúo, trío):\nDuración del set:\nEntradas de audio necesarias:\nMonitores:\nIluminación deseada:\nPrueba de sonido (hora y duración):\nCamerino y alimentación:'},
 {t:'Guía de fotos de tus obras con el celular',tipo:'Guía',d:'Artes plásticas',x:'1. Luz natural indirecta, sin flash.\n2. Fondo neutro y obra recta, sin ángulos.\n3. Una foto completa y una de detalle.\n4. Incluye medidas, técnica y año.\n5. Exporta en alta resolución para convocatorias.'},
 {t:'Plan de costos de un taller',tipo:'Plantilla',d:'Danza',x:'Horas de preparación x valor hora:\nHoras de clase x valor hora:\nAlquiler del espacio:\nMateriales y música:\nPromoción:\nTOTAL / número de cupos = precio por persona\nMargen de ganancia deseado:'},
 {t:'Modelo de propuesta artística',tipo:'Plantilla',d:'Todas',x:'Título:\nQué voy a presentar (3 frases):\nA quién va dirigido:\nQué necesito del espacio:\nPresupuesto estimado:\nTrayectoria resumida:'},
 {t:'Derechos de autor en pocas palabras',tipo:'Guía',d:'Todas',x:'Tu obra queda protegida desde que la creas.\nRegistra tus obras ante la Dirección Nacional de Derecho de Autor.\nFirma siempre un contrato cuando cedas o licencies una obra.\nIndica por escrito el uso permitido, la duración y el pago.'}];
const SIZE=kb=>kb>1024?(kb/1024).toFixed(1)+' MB':kb+' KB';

/* ---------- Estado ---------- */
ART.nuevo={nombre:'Nuevo artista',ini:'+',disc:'Registro',rol:'',lugar:'',comp:0,falta:'',muestra:'',tags:[],svc:[]};
REQS.nuevo=[];
const _fresh=fresh;
fresh=function(){const s=_fresh();s.goal.nuevo='promocion';s.spf='Para mi disciplina';s.solic={};s.serv={};
 s.form.fecha='2027-02-12';s.reg={step:0,done:false,nombre:'',disc:'Música',lugar:'Medellín',rol:'',fotos:[],video:null,ver:false};return s};
function applyReg(){const r=S.reg,n=(S.serv.nuevo||[]).length;
 Object.assign(ART.nuevo,r.done?{nombre:r.nombre,ini:r.nombre.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase(),disc:r.disc,rol:r.rol||r.disc,lugar:r.lugar,
  comp:40+(r.fotos.length||r.video?20:0)+(r.ver?20:0)+(n?20:0),falta:n?'Agrega más muestras':'Publica tu primer servicio',muestra:'Tu muestra destacada',tags:[r.disc,'Nuevo en Tarima']}:{nombre:'Nuevo artista',ini:'+',disc:'Registro'})}

/* ---------- Registro del artista ---------- */
function regView(){const r=S.reg,st=r.step,opt=(L,v)=>L.map(x=>`<option ${v===x?'selected':''}>${x}</option>`).join('');let b='';
 if(st===0)b=`<div class="field"><label for="rn">Nombre artístico</label><input id="rn" value="${esc(r.nombre)}" placeholder="Ej. Camila Torres"></div>
  <div class="two"><div class="field"><label for="rd">Disciplina</label><select id="rd">${opt(DISC,r.disc)}</select></div><div class="field"><label for="rl">Municipio</label><select id="rl">${opt(MUN,r.lugar)}</select></div></div>
  <div class="field"><label for="rr">¿Qué haces? (una frase)</label><input id="rr" value="${esc(r.rol)}" placeholder="Ej. Cantautora y productora"></div>
  <button class="btn pri" data-a="regnext">Continuar</button>`;
 if(st===1)b=`<div class="field"><label for="ffoto">Fotos de tu trabajo</label><input id="ffoto" type="file" accept="image/*" multiple></div>
  <div class="field"><label for="fvideo">Video o audio corto</label><input id="fvideo" type="file" accept="video/*,audio/*"></div>
  <button class="btn sm" data-a="regdemo">Usar muestras de ejemplo</button>
  ${r.fotos.length?`<div class="thumbs">${r.fotos.map(f=>`<div style="background:${f.g||`center/cover url('${f.url}')`}"></div>`).join('')}</div>`:''}
  ${[...r.fotos,...(r.video?[r.video]:[])].filter(f=>f.kb).map(f=>`<div class="res">${I.check}${esc(f.n)}: ${SIZE(f.kb)} → ${SIZE(Math.round(f.kb*.35))} optimizado</div>`).join('')}
  <div class="note">${ic('bolt')} En la app real los archivos se comprimen en el celular antes de subir, para gastar menos datos. Aquí el ahorro es simulado.</div>
  <div class="btns"><button class="btn" data-a="regback">Atrás</button><button class="btn pri" data-a="regnext">Continuar</button></div>`;
 if(st===2)b=`<div class="card"><div class="row"><span class="ic">${I.shield}</span><div class="grow t">Verificación de identidad</div>${r.ver?'<span class="chip ok">Verificada</span>':''}</div>
  <div class="m">En la app real subirías tu documento y una selfie. Aquí se simula con un botón.</div>${r.ver?'':'<button class="btn dark sm" data-a="regver">Simular verificación</button>'}</div>
  <div class="note">Se aplicará la plantilla de portafolio de <b>${r.disc.toLowerCase()}</b>.</div>
  <div class="btns"><button class="btn" data-a="regback">Atrás</button><button class="btn pri" data-a="regfin">Crear mi perfil</button></div>`;
 return `${title('Vitrina Artística Conecta · registro','Crea tu perfil',`Paso ${st+1} de 3`)}<div class="bar"><i style="width:${(st+1)/3*100}%"></i></div><div class="card">${b}</div>`}

/* ---------- Espacios culturales ---------- */
function espacios(){const a=ART[S.artist],all=S.spf==='Todos',L=SPS.filter(s=>all||s.disc.includes(a.disc));
 return `${title('Circuito Cultural Abierto','Espacios para presentarte','Escenarios del Valle de Aburrá con fechas abiertas a artistas')}
 <div class="chips">${['Para mi disciplina','Todos'].map(t=>`<button class="chip" data-a="spf" data-v="${t}" aria-pressed="${S.spf===t}">${t}</button>`).join('')}</div>
 ${L.map(s=>`<div class="card"><div class="row sb"><div class="t">${s.n}</div><span class="chip ok">${I.shield}Verificado</span></div>
  <div class="m">${s.m} · aforo ${s.aforo}</div><div class="m">${s.eq}</div><div class="num">${s.pago}</div>
  <div class="m">Fechas abiertas. Toca una para solicitarla:</div>
  <div class="chips">${s.fechas.map(f=>{const k=s.id+'|'+f;return S.solic[k]?`<span class="chip ok">${I.check}${f}</span>`:`<button class="chip sun" data-a="solfecha" data-v="${k}">${f}</button>`}).join('')}</div></div>`).join('')
  ||'<div class="card flat empty"><span class="m">No hay espacios para esta disciplina. Prueba con "Todos".</span></div>'}`}

/* ---------- Servicios del artista ---------- */
function misServ(){const L=S.serv[S.artist]||[];
 return `<div class="card"><div class="row sb"><span class="eyebrow">ArteDirecto Conecta</span><button class="btn sm dark" data-a="servform">${ic('plus')}Publicar servicio</button></div>
 <div class="t">Mis servicios publicados</div>
 ${L.length?L.map((x,i)=>`<div class="row sb"><div class="grow"><div class="t" style="font-size:14px">${esc(x.t)}</div><div class="m">${x.tipo} · <span class="num">${cop(x.min)} – ${cop(x.max)}</span></div></div><button class="btn sm" data-a="servdel" data-v="${i}" aria-label="Quitar servicio">${ic('x')}</button></div>`).join('')+'<span class="chip ok">Visible para clientes en Explorar</span>'
 :'<div class="m">Aún no publicas servicios. Ponles un rango de precio para que los clientes te pidan cotización.</div>'}</div>`}

/* ---------- Biblioteca de recursos ---------- */
function biblioteca(){const a=ART[S.artist],L=REC.map((r,i)=>[r,i]).filter(([r])=>r.d==='Todas'||r.d===a.disc);
 return `<div><div class="eyebrow">ImpulsoLab Rutas</div><h3 class="h" style="font-size:20px">Biblioteca de recursos</h3><p class="sub">Guías y plantillas descargables para ${a.disc.toLowerCase()}</p></div>
 ${L.map(([r,i])=>`<div class="card"><div class="row"><div class="grow"><div class="t" style="font-size:14.5px">${r.t}</div><div class="m">${r.tipo} · ${r.d}</div></div><button class="btn sm" data-a="recdl" data-v="${i}">Descargar</button></div></div>`).join('')}`}

/* ---------- Envolturas de pantallas existentes ---------- */
const _perfil=perfil,_sol=solicitudes,_ruta=ruta,_exp=explorar,_muestra=muestra,_screen=screen,_render=render;
perfil=function(){if(S.artist==='nuevo'&&!S.reg.done)return regView();
 const a=ART[S.artist],orig=a.svc,ex=(S.serv[S.artist]||[]).map(x=>[x.t,cop(x.min)+' – '+cop(x.max)]);
 a.svc=(S.artist==='nuevo'?[]:orig).concat(ex);if(!a.svc.length)a.svc=[['Aún sin servicios','Publica uno en Cotizaciones']];
 let h;try{h=_perfil()}finally{a.svc=orig}
 if(S.artist==='nuevo'&&!S.reg.ver)h=h.replace('<span class="chip ok">'+I.shield+'Identidad verificada','<span class="chip warn">'+I.shield+'Sin verificar');return h};
muestra=function(a){const r=S.reg;
 if(S.artist==='nuevo'&&r.done&&(r.fotos.length||r.video))return `<div class="thumbs">${r.fotos.map(f=>`<div style="background:${f.g||`center/cover url('${f.url}')`}"></div>`).join('')}</div><div class="num m">${r.video?'Video: '+esc(r.video.n):r.fotos.length+' fotos'}</div>`;
 return _muestra(a)};
solicitudes=function(){return _sol()+misServ()};
ruta=function(){return _ruta()+biblioteca()};
explorar=function(){let h=_exp();const rows=Object.entries(S.serv).flatMap(([k,L])=>L.map(x=>({k,x})));
 if(rows.length)h+=`<div class="card"><span class="eyebrow">Publicado por artistas</span>${rows.map(({k,x})=>`<div class="row sb"><div class="grow"><div class="t" style="font-size:14px">${esc(x.t)}</div><div class="m">${esc(ART[k].nombre)} · ${x.tipo}</div></div><span class="num">${cop(x.min)}</span></div>`).join('')}</div>`;return h};
screen=function(){const t=S.tab[S.role];
 if(S.role==='artista'&&S.artist==='nuevo'&&!S.reg.done&&t!=='perfil')return `${title('Primero tu perfil','Crea tu perfil para continuar')}<button class="btn pri" data-a="tab" data-v="perfil">Ir al registro</button>`;
 return t==='espacios'?espacios():_screen()};
render=function(k){applyReg();_render(k);
 try{localStorage.setItem('tarima_demo',JSON.stringify({...S,playing:false,reg:{...S.reg,fotos:S.reg.fotos.filter(f=>f.g)}}))}catch(e){}};
TABS.artista[1][1]='Ofertas';TABS.artista.splice(2,0,['espacios','Espacios','cal']);

/* ---------- Acciones ---------- */
const g=id=>document.getElementById(id);
Object.assign(A,{
 regnext:()=>{const r=S.reg;if(r.step===0){const n=g('rn').value.trim();if(!n){toast('Escribe tu nombre artístico');return}r.nombre=n;r.disc=g('rd').value;r.lugar=g('rl').value;r.rol=g('rr').value.trim()}r.step++;render()},
 regback:()=>{S.reg.step--;render()},
 regdemo:()=>{const r=S.reg;['linear-gradient(160deg,#1f5f4a,#9fc58b)','linear-gradient(200deg,#c2461e,#f3c26b)','linear-gradient(140deg,#24345c,#6f8fc9)'].forEach(x=>r.fotos.push({g:x,n:'muestra.jpg',kb:3200}));r.video={n:'muestra_demo.mp4',kb:18400};render(true)},
 regver:()=>{S.reg.ver=true;render(true);toast('Identidad verificada (simulado)')},
 regfin:()=>{S.reg.done=true;render();toast('Perfil creado. Ya puedes explorar espacios y publicar servicios')},
 spf:v=>{S.spf=v;render(true)},
 solfecha:v=>{const[id,f]=v.split('|'),s=SPS.find(x=>x.id===id);
  sheet(`<div class="eyebrow">Solicitud de fecha</div><h3 class="h" style="font-size:22px;margin:0">${s.n} · ${f}</h3><div class="m">${s.m} · ${s.pago}</div>
  <div class="field"><label for="smsg">Mensaje al espacio</label><textarea id="smsg">Hola, me gustaría presentarme en esta fecha. Adjunto mi portafolio de Tarima.</textarea></div>
  <div class="note">${ic('doc')} Se envía con tu portafolio y las muestras de tu perfil.</div>
  <button class="btn pri" data-a="solenv" data-v="${v}">Enviar solicitud</button><button class="btn" data-a="close">Cancelar</button>`)},
 solenv:v=>{S.solic[v]=1;closeSheet();render(true);toast('Solicitud enviada a '+SPS.find(x=>x.id===v.split('|')[0]).n)},
 servform:()=>sheet(`<div class="eyebrow">ArteDirecto Conecta</div><h3 class="h" style="font-size:22px;margin:0">Publicar un servicio</h3>
  <div class="field"><label for="st">Nombre del servicio</label><input id="st" placeholder="Ej. Mural para fachada"></div>
  <div class="field"><label for="sk">Tipo</label><select id="sk">${TIPOS.map(t=>`<option>${t}</option>`).join('')}</select></div>
  <div class="two"><div class="field"><label for="sm1">Precio desde</label><input id="sm1" type="number" step="50000" value="300000"></div><div class="field"><label for="sm2">Hasta</label><input id="sm2" type="number" step="50000" value="800000"></div></div>
  <div class="hint">Un rango de precio te deja cotizar a la medida cuando el cliente cuente los detalles.</div>
  <button class="btn pri" data-a="servpub">Publicar servicio</button>`),
 servpub:()=>{const t=g('st').value.trim(),mn=+g('sm1').value||0,mx=+g('sm2').value||0;
  if(!t){toast('Ponle un nombre al servicio');return}if(mx<mn){toast('El valor "hasta" debe ser mayor o igual a "desde"');return}
  (S.serv[S.artist]||(S.serv[S.artist]=[])).push({t,tipo:g('sk').value,min:mn,max:mx});closeSheet();render(true);toast('Servicio publicado. Ya lo ven los clientes')},
 servdel:v=>{S.serv[S.artist].splice(+v,1);render(true)},
 recdl:v=>{const r=REC[v],u=URL.createObjectURL(new Blob([r.t+'\n\n'+r.x+'\n'],{type:'text/plain;charset=utf-8'})),l=document.createElement('a');
  l.href=u;l.download=r.t.replace(/\s+/g,'_')+'.txt';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),500);toast('Descargado: '+r.t)},
 tech:()=>sheet(`<div class="eyebrow">Valor agregado tecnológico</div><h3 class="h" style="font-size:22px;margin:0">Qué hay detrás de la app</h3>
  <p class="m" style="margin:0">Esta maqueta simula en el navegador lo que el producto real haría con tecnología:</p>
  <div style="display:flex;flex-direction:column;gap:12px">${[
   ['Compresión de archivos','Reduce el peso de fotos, audio y video en el celular antes de subirlos, para ahorrar datos.'],
   ['Verificación de identidad','Valida documento y selfie con un proveedor externo y otorga la insignia de perfil verificado.'],
   ['Sincronización de calendario','Se conecta con el sistema de reservas del espacio y bloquea solas las fechas ocupadas.'],
   ['Recomendaciones por perfil','Cruza disciplina, ubicación y requisitos cumplidos para sugerir convocatorias y espacios.'],
   ['Recordatorios y alertas','Notificaciones push, SMS o correo 48 h antes de un evento y cuando llega una solicitud.'],
   ['Portafolio PDF con código QR','Genera el documento y un enlace al perfil público para adjuntar en convocatorias.'],
   ['Datos y privacidad','Tratamiento de datos personales según la Ley 1581 de 2012 (habeas data).'],
   ['Pagos integrados','Fase 2: pasarela de pagos. Hoy el pago se acuerda directo entre las partes.']
  ].map(r=>`<div><b>${r[0]}</b><div class="m">${r[1]}</div></div>`).join('')}</div>
  <div class="note">En la demo todo son datos de ejemplo. Tu progreso se guarda solo en este navegador.</div>`)});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='ffoto'){[...t.files].forEach(f=>S.reg.fotos.push({url:URL.createObjectURL(f),n:f.name,kb:Math.round(f.size/1024)}));render(true)}
 if(t.id==='fvideo'&&t.files[0]){S.reg.video={n:t.files[0].name,kb:Math.round(t.files[0].size/1024)};render(true)}});

/* ---------- Guía: pasos nuevos y valor tecnológico ---------- */
const tour=document.querySelector('.tour');
[['artista|nuevo|perfil','Regístrate como artista nuevo y sube muestras','Registro'],['artista|mateo|espacios','Explora espacios y solicita una fecha','Mateo'],['artista|valeria|solicitudes','Publica un servicio con rango de precio','Valeria'],['artista|sofia|ruta','Descarga una plantilla de la biblioteca','Sofía']]
 .forEach((s,i)=>tour.insertAdjacentHTML('beforeend',`<li><button data-a="go" data-v="${s[0]}"><span class="n">${7+i}</span><span>${s[1]}</span><span class="who">${s[2]}</span></button></li>`));
document.querySelector('.gfoot').insertAdjacentHTML('beforebegin','<section class="gsec"><h2>Valor agregado tecnológico</h2><p class="m" style="margin:0 0 8px">Compresión de archivos, verificación, calendario, recomendaciones y recordatorios.</p><button class="btn sm" data-a="tech">Qué hay detrás de la app</button></section>');
document.getElementById('phone').insertAdjacentHTML('afterend','<button class="btn sm" data-a="tech">Qué hay detrás de la app</button>');

/* ---------- Estado guardado y primer render ---------- */
try{const v=JSON.parse(localStorage.getItem('tarima_demo')||'null');if(v&&v.reg)S=Object.assign(fresh(),v)}catch(e){}
S=S.reg?S:fresh();render();fixDates();
})();
