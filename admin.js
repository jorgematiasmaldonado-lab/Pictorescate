/* Panel de PictoRescate · © 2026 JMM Gestiones & Tecnología (Maldonado Jorge Matias). Todos los derechos reservados.
   Prohibida su copia, modificación o comercialización sin autorización. Ver LICENSE.md */
const FBV='13.5.0';
const base=`https://www.gstatic.com/firebasejs/${FBV}/`;
const A=await import(base+'firebase-app.js');
const Au=await import(base+'firebase-auth.js');
const F=await import(base+'firebase-firestore.js');
const firebaseConfig = {
  apiKey: "AIzaSyCh74-hE87II0dtOXJZT9494OQberZWnbM",
  authDomain: "pictorescate.firebaseapp.com",
  projectId: "pictorescate",
  storageBucket: "pictorescate.firebasestorage.app",
  messagingSenderId: "316816840565",
  appId: "1:316816840565:web:a9e42f77204715baa0e53c"
};
const app=A.initializeApp(firebaseConfig), auth=Au.getAuth(app), db=F.getFirestore(app);
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const view=v=>['vLogin','vNoAdmin','vPanel'].forEach(id=>$('#'+id).classList.toggle('hide',id!==v));
const TOOLS={preguntar:'Preguntar',paciente:'Habla el paciente',pizarra:'Pizarra',subtitulos:'Subtítulos',secuencia:'Primero → Después',dos:'Pantalla para dos',registro:'Registro',ajustes:'Ajustes',llamar:'Llamadas a familiares'};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const back=n=>{const d=new Date(); d.setDate(d.getDate()-n); return ymd(d);};

$('#login').onclick=async()=>{ $('#lMsg').textContent=''; try{ await Au.signInWithPopup(auth,new Au.GoogleAuthProvider()); }catch(e){ $('#lMsg').textContent='No se pudo entrar: '+(e.code||e.message); } };
$('#logout').onclick=()=>Au.signOut(auth);
$('#retry').onclick=()=>check(); $('#reload').onclick=()=>load();

Au.onAuthStateChanged(auth,u=>{ ['#logout','#reload'].forEach(s=>$(s).classList.toggle('hide',!u)); if(!u){ view('vLogin'); return; } check(); });

async function check(){
  const u=auth.currentUser; if(!u) return;
  let ok=false; try{ ok=(await F.getDoc(F.doc(db,'admins',u.uid))).exists(); }catch(_){}
  if(!ok){ $('#myUid').textContent=u.uid; view('vNoAdmin'); return; }
  view('vPanel'); load();
}

async function load(){
  const d30=back(29), d7=back(6);
  const [cs,as,us]=await Promise.all([
    F.getDocs(F.collection(db,'codigos')),
    F.getDocs(F.collection(db,'activaciones')),
    F.getDocs(F.query(F.collection(db,'uso'),F.where('dia','>=',d30)))
  ]);
  const cods=cs.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(a.cuartel||'').localeCompare(b.cuartel||''));
  const acts=as.docs.map(d=>d.data()); const usos=us.docs.map(d=>d.data());
  const act7=new Set(), per={}, days={}, tools={}, plat={};
  cods.forEach(c=>per[c.id]={u7:new Set(),ap:0});
  usos.forEach(x=>{
    const p=per[x.codigo]||(per[x.codigo]={u7:new Set(),ap:0});
    p.ap+=x.aperturas||0; days[x.dia]=(days[x.dia]||0)+(x.aperturas||0);
    if(x.dia>=d7){ act7.add(x.uid); p.u7.add(x.uid); }
    Object.entries(x.herramientas||{}).forEach(([k,v])=>tools[k]=(tools[k]||0)+(+v||0));
  });
  acts.forEach(a=>plat[a.plataforma||'Otro']=(plat[a.plataforma||'Otro']||0)+1);
  $('#kAct').textContent=acts.length; $('#k7').textContent=act7.size;
  $('#k30').textContent=Object.values(days).reduce((a,b)=>a+b,0); $('#kCod').textContent=cods.filter(c=>c.activo).length;
  $('#tCod').innerHTML = cods.length ? cods.map(c=>`<tr>
    <td>${esc(c.cuartel)}</td><td class="code">${esc(c.id)}</td>
    <td class="n">${c.usados||0}</td>
    <td class="n"><input class="maxin" type="number" min="1" value="${+c.max||0}" data-max="${esc(c.id)}"></td>
    <td class="n">${per[c.id]?per[c.id].u7.size:0}</td><td class="n">${per[c.id]?per[c.id].ap:0}</td>
    <td><span class="tag ${c.activo?'on':'off'}">${c.activo?'Activo':'Desactivado'}</span></td>
    <td><button class="btn soft sm" data-tog="${esc(c.id)}" data-on="${c.activo?1:0}">${c.activo?'Desactivar':'Activar'}</button></td></tr>`).join('')
    : '<tr><td colspan="8" style="color:var(--mute)">Todavía no hay códigos. Creá el primero abajo.</td></tr>';
  // gráfico por día
  const arr=[]; for(let i=29;i>=0;i--){ const k=back(i); arr.push([k,days[k]||0]); }
  const mx=Math.max(1,...arr.map(a=>a[1]));
  $('#gDays').innerHTML=arr.map(([k,v])=>`<div style="height:${Math.max(1.5,v/mx*100)}%" data-t="${k.slice(8)}/${k.slice(5,7)}: ${v}"></div>`).join('');
  $('#aFrom').textContent=d30.slice(8)+'/'+d30.slice(5,7);
  const bars=(obj,names)=>{ const e=Object.entries(obj).sort((a,b)=>b[1]-a[1]); const m=Math.max(1,...e.map(x=>x[1]));
    return e.length ? e.map(([k,v])=>`<div class="bar"><span>${esc(names?names[k]||k:k)}</span><i style="width:${v/m*60}%"></i><b>${v}</b></div>`).join('') : '<div style="color:var(--mute)">Sin datos todavía.</div>'; };
  $('#gTools').innerHTML=bars(tools,TOOLS); $('#gPlat').innerHTML=bars(plat);
}

$('#tCod').addEventListener('click',async e=>{
  const b=e.target.closest('[data-tog]'); if(!b) return; b.disabled=true;
  try{ await F.updateDoc(F.doc(db,'codigos',b.dataset.tog),{activo:b.dataset.on!=='1'}); await load(); }catch(err){ alert('No se pudo cambiar: '+(err.code||err.message)); b.disabled=false; }
});
$('#tCod').addEventListener('change',async e=>{
  const i=e.target.closest('[data-max]'); if(!i) return; const v=Math.max(1,parseInt(i.value)||1);
  try{ await F.updateDoc(F.doc(db,'codigos',i.dataset.max),{max:v}); }catch(err){ alert('No se pudo guardar el límite: '+(err.code||err.message)); }
});
$('#fNew').addEventListener('submit',async e=>{
  e.preventDefault();
  const cuartel=$('#nCuartel').value.trim(); const id=$('#nCodigo').value.toUpperCase().trim().replace(/\s+/g,'-').replace(/[^A-Z0-9-]/g,'');
  const max=Math.max(1,parseInt($('#nMax').value)||40);
  if(id.length<4){ $('#nMsg').textContent='El código tiene que tener al menos 4 letras o números (se permiten guiones).'; return; }
  const ref=F.doc(db,'codigos',id);
  try{
    if((await F.getDoc(ref)).exists()){ $('#nMsg').textContent='Ese código ya existe. Elegí otro.'; return; }
    await F.setDoc(ref,{cuartel,activo:true,max,usados:0,creado:F.serverTimestamp()});
    $('#nMsg').textContent=`Código ${id} creado para ${cuartel}.`; e.target.reset(); $('#nMax').value=40; load();
  }catch(err){ $('#nMsg').textContent='No se pudo crear: '+(err.code||err.message); }
});
