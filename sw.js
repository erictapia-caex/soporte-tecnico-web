// SOPORTE TÉCNICO CAT · funciona sin internet y se actualiza sola (primero internet, si no hay usa la copia guardada)
// La copia anterior solo se borra cuando la nueva ya tiene lo necesario para abrir. Las fotos que falten se completan después.
const VER='st-58e06f631db';
const ARCH=["./", "fonts/oswald-latin-500-normal.woff2", "fonts/oswald-latin-700-normal.woff2", "icono-192.png", "icono-512.png", "icono-maskable.png", "img/calibracion.jpg", "img/conv_calces_entrada.jpg", "img/conv_calces_lockup.jpg", "img/conv_calces_salida.jpg", "img/conv_entrada.jpg", "img/conv_grupo.jpg", "img/conv_lu.jpg", "img/conv_rv.jpg", "img/conv_salida.jpg", "img/conv_tapon.jpg", "img/fr_alivio.jpg", "img/fr_alivio_calces.jpg", "img/fr_desgaste.jpg", "img/fr_enf_del.jpg", "img/fr_enf_tra.jpg", "img/fr_estanque.jpg", "img/fr_int_del.jpg", "img/fr_int_tra.jpg", "img/fr_maestro.jpg", "img/fr_parq_aj.jpg", "img/fr_parq_fuga.jpg", "img/fr_parq_m.jpg", "img/fr_purga_del.jpg", "img/fr_purga_tra.jpg", "img/fr_regul.jpg", "img/fr_slack_del.jpg", "img/fr_slack_tapon.jpg", "img/fr_slack_tra.jpg", "img/fr_vastago.jpg", "img/eq773.jpg", "img/eq789.jpg", "img/ic_calib.jpg", "img/ic_pruebas.jpg", "img/ic_repuestos.jpg", "img/ic_torque.jpg", "img/ic_vims.jpg", "img/pruebas.jpg", "img/t/bomba_il1.gif", "img/t/cardan_il1.jpg", "img/t/cardb_il1.gif", "img/t/conv_il1.gif", "img/t/conv_il2.gif", "img/t/conv_il3.gif", "img/t/conv_il4.gif", "img/t/culata_il1.gif", "img/t/dfl_il1.gif", "img/t/dfl_il5.gif", "img/t/dif_il1.gif", "img/t/dif_il14.gif", "img/t/dif_il2.gif", "img/t/dir_il1.gif", "img/t/dir_il2.gif", "img/t/eje_il1.gif", "img/t/eje_il2.gif", "img/t/eje_il3.gif", "img/t/inyec_il1.gif", "img/t/mf_il1.gif", "img/t/minyec_il1.gif", "img/t/mper1.gif", "img/t/mtrans_il1.jpg", "img/t/mvalv_il1.gif", "img/t/mvalv_il2.gif", "img/t/mvalv_il3.gif", "img/t/mvent_il1.gif", "img/t/mvent_il2.gif", "img/t/per1.gif", "img/t/per2.gif", "img/t/per3.gif", "img/t/pitman_il1.jpg", "img/t/rdel_il1.gif", "img/t/rdel_il2.gif", "img/t/rueda_il1.gif", "img/t/rueda_il2.gif", "img/t/sd_il1.gif", "img/t/sd_il2.gif", "img/t/sop_il1.gif", "img/t/sopeje_il1.gif", "img/t/st_il1.gif", "img/t/st_il2.gif", "img/t/st_il3.gif", "img/t/trans_il1.gif", "img/t/transf_il1.gif", "img/torque.jpg", "img/vims_descarga.jpg", "index.html", "lib/OrbitControls.js", "lib/jspdf.plugin.autotable.min.js", "lib/jspdf.umd.min.js", "lib/three.min.js", "manifest.json"];
const BASE=["lib/three.min.js","lib/OrbitControls.js","lib/jspdf.umd.min.js","lib/jspdf.plugin.autotable.min.js","manifest.json"];   // sin esto la app no abre
const EXTRA=ARCH.filter(u=>u!=='./'&&u!=='index.html'&&BASE.indexOf(u)<0);
function baja(u,modo){return fetch(new Request(u,{cache:modo||'no-cache'})).then(r=>{if(!r.ok)throw new Error(u);return r.blob().then(b=>new Response(b,{status:200,headers:r.headers}));});}
function insiste(u,n){return baja(u).catch(e=>{if(n<=1)throw e;return new Promise(k=>setTimeout(k,1200)).then(()=>insiste(u,n-1));});}
function uno(c,u){return insiste(u,3).catch(e=>caches.match(u,{ignoreSearch:true}).then(m=>{if(!m)throw e;return m;})).then(r=>c.put(u,r));}
function guardaPagina(c,r){return c.put('index.html',r.clone()).then(()=>c.put('./',r));}
// completa lo que falte, de a 4 archivos; lo que ya estaba en la copia anterior se aprovecha
let llenando=null;
function completa(){if(llenando)return llenando;const cola=EXTRA.slice();
 llenando=caches.open(VER).then(c=>{const paso=()=>{const u=cola.shift();if(!u)return Promise.resolve();return c.match(u).then(m=>m||uno(c,u)).catch(()=>{}).then(paso);};return Promise.all([paso(),paso(),paso(),paso()]);}).then(()=>{llenando=null;},()=>{llenando=null;});return llenando;}
self.addEventListener('install',e=>{self.skipWaiting();
 e.waitUntil(caches.open(VER).then(c=>insiste('./',3).then(r=>guardaPagina(c,r)).then(()=>Promise.all(BASE.map(u=>uno(c,u))))).then(()=>Promise.race([completa(),new Promise(k=>setTimeout(k,20000))])));});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>{const viejas=ks.filter(k=>k.indexOf('st-')===0&&k!==VER);
 return caches.open(VER).then(c=>Promise.all(EXTRA.map(u=>c.match(u).then(m=>m||caches.match(u,{ignoreSearch:true}).then(v=>v&&c.put(u,v)))))).catch(()=>{}).then(()=>Promise.all(viejas.map(k=>caches.delete(k))));}).then(()=>self.clients.claim()));});
function guardada(){return caches.open(VER).then(c=>c.match('./').then(m=>m||c.match('index.html'))).then(m=>m||caches.match('./')).then(m=>m||caches.match('index.html'));}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(u.pathname.endsWith('/sw.js'))return;
 const raiz=new URL('./',location.href).pathname;
 if(r.mode==='navigate'||u.pathname===raiz||u.pathname===raiz+'index.html'){
  const red=baja(u.pathname).then(x=>caches.open(VER).then(c=>guardaPagina(c,x.clone())).catch(()=>{}).then(()=>x));
  e.waitUntil(red.then(()=>completa(),()=>{}));
  // con señal: versión nueva · sin señal, o señal muy lenta (5 s): copia guardada
  e.respondWith(guardada().then(g=>g?Promise.race([red.catch(()=>g),new Promise(k=>setTimeout(()=>k(g),5000))]):red));return;}
 e.respondWith(caches.open(VER).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||caches.match(r,{ignoreSearch:true})).then(m=>m||fetch(r).then(x=>{if(x.ok){const k=x.clone();e.waitUntil(caches.open(VER).then(c=>c.put(r,k)).catch(()=>{}));}return x;})));});