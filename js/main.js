const $=q=>document.querySelector(q);
const carga=$('#carga');let p=0;
const t=setInterval(()=>{p=Math.min(100,p+2);$('#pct').textContent=p;carga.style.setProperty('--d',1-p/100);
if(p===100){clearInterval(t);setTimeout(()=>carga.classList.add('fin'),300)}},35);
// El nombre siempre cabe en pantalla
const h1=$('h1');h1.innerHTML='<i>VOLT<span>FIX</span></i>';
function ajustar(){h1.style.fontSize='100px';h1.style.fontSize=100*innerWidth*.9/h1.firstChild.offsetWidth+'px'}
ajustar();document.fonts.ready.then(ajustar);addEventListener('resize',ajustar);

const tipos={Urbano:['Para el día a día por la ciudad.','36 V','350 W','8,5"',0xe8e5df,1,false],
Plegable:['Ligero, para combinar con metro o tren.','36 V','250 W','8"',0x9aa7b5,.85,false],
Todoterreno:['Suspensión y neumático ancho.','48 V','800 W','10"',0x4a5a3c,1.15,true],
'Gran autonomía':['Batería grande para trayectos largos.','48 V','500 W','10"',0x2d5a88,1.05,false],
'Doble motor':['Potencia alta y frenos hidráulicos.','60 V','2 × 1000 W','11"',0xb23a12,1.2,true]};
let ancho=1,susp=false,pintar=()=>{};
function elegir(n){const[txt,v,w,r,color,a,s]=tipos[n];$('#tnombre').textContent=n;$('#ttexto').textContent=txt;
$('#tficha').innerHTML=`<dt>Batería</dt><dd>${v}</dd><dt>Motor</dt><dd>${w}</dd><dt>Rueda</dt><dd>${r}</dd>`;
document.querySelectorAll('#botones button').forEach(b=>b.classList.toggle('on',b.textContent===n));ancho=a;susp=s;pintar(color)}
Object.keys(tipos).forEach(n=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>elegir(n);$('#botones').append(b)});

if(window.THREE){
const T=THREE,lienzo=$('#c3d'),r=new T.WebGLRenderer({canvas:lienzo,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
const escena=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,100),pat=new T.Group(),piezas=[],ruedas=[],llantas=[],extra=[];escena.add(pat,new T.HemisphereLight(0xffffff,0x333344,.9));
const luz=new T.DirectionalLight(0xffffff,.8);luz.position.set(3,5,6);escena.add(luz);
const mat=(c,m=.4)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:.4});
const cuadro=mat(0x3d4a5a),negro=mat(0x17181a,.1),plata=mat(0xc9ced4,.8),naranja=mat(0xe95c18),V=(x,y,z=0)=>new T.Vector3(x,y,z);
let sel=0x3d4a5a;pintar=c=>sel=c;
function pieza(o,dx,dy,dz=0){o.userData={base:o.position.clone(),off:V(dx,dy,dz)};pat.add(o);piezas.push(o);return o}
function tubo(a,b,rad,m,dx=0,dy=0){const d=b.clone().sub(a),o=new T.Mesh(new T.CylinderGeometry(rad,rad,d.length(),24),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1),d.normalize());return pieza(o,dx,dy)}
function caja(w,h,f,x,y,m,dx,dy,dz){const o=new T.Mesh(new T.BoxGeometry(w,h,f),m);o.position.set(x,y,0);return pieza(o,dx,dy,dz)}
for(const[x,dx]of[[-2,-1.1],[2,1.1]]){const g=new T.Group();g.position.x=x;const goma=new T.Mesh(new T.TorusGeometry(.6,.19,20,64),negro);llantas.push(goma);
g.add(goma,new T.Mesh(new T.TorusGeometry(.41,.04,12,48),naranja));
const buje=new T.Mesh(new T.CylinderGeometry(.2,.2,.34,32),plata);buje.rotation.x=Math.PI/2;g.add(buje);
for(let i=0;i<5;i++){const o=new T.Mesh(new T.BoxGeometry(.8,.07,.07),plata);o.rotation.z=i*Math.PI/5;g.add(o)}ruedas.push(g);pieza(g,dx,0)}
const bateria=caja(2.2,.14,.55,-.15,-.06,naranja,0,-1.2);
caja(2.7,.18,.75,-.15,.1,cuadro,0,-.35);
const lija=caja(2.4,.05,.66,-.15,.22,negro,0,.6);
tubo(V(1.2,.1),V(1.65,.75),.11,cuadro,.3,-.1);
for(const z of[-.28,.28]){tubo(V(2,0,z),V(1.7,.85,z),.06,plata,.8,-.1);tubo(V(-2,0,z),V(-1.45,.1,z),.06,cuadro,-.5,-.3)}
const plegado=tubo(V(1.73,.75),V(1.53,1.45),.15,negro,.6,.3);
tubo(V(1.55,1.35),V(1.12,2.85),.1,cuadro,.2,.65);
const manillar=tubo(V(1.12,2.85,-.75),V(1.12,2.85,.75),.065,plata,-.1,1.1);
for(const z of[-.68,.68])tubo(V(1.12,2.85,z-.18),V(1.12,2.85,z+.18),.105,negro,-.1,1.1);
const pantalla=caja(.3,.15,.34,1.12,2.98,negro,-.1,1.45);
const freno=new T.Mesh(new T.CylinderGeometry(.33,.33,.03,40),plata);freno.rotation.x=Math.PI/2;freno.position.set(-2,0,.25);pieza(freno,-1.1,0,1.3);
const guarda=new T.Mesh(new T.TorusGeometry(.9,.07,10,40,Math.PI*.6),cuadro);guarda.position.x=-2;guarda.rotation.z=Math.PI*.2;pieza(guarda,-1,.9);
for(const z of[-.42,.42])extra.push(tubo(V(1.9,.25,z),V(1.65,.95,z),.09,naranja,.8,-.1));
elegir('Urbano');
const etiquetas=[[ruedas[1],'Ruedas','Pinchazos, cubiertas y rodamientos',60,60],[ruedas[0],'Motor','De buje, 250 a 2000 W',-190,70],[bateria,'Batería','36 a 60 V y BMS',-40,70],[freno,'Frenos','Disco, tambor y electrónico',-180,-80],[plegado,'Plegado','Holguras y cierre',90,0],[pantalla,'Pantalla','Códigos de error',90,-10],[manillar,'Manillar','Acelerador y mandos',-200,-20],[lija,'Plataforma','Antideslizante y sellado',-60,-90]].map(([o,n,d,dx,dy])=>{const e=document.createElement('div');e.innerHTML=`<b>${n}</b>${d}`;$('#etiquetas').append(e);return{o,e,dx,dy}});
function medir(){r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',medir);medir();
let giro=0,x0=null;addEventListener('pointerdown',e=>x0=e.clientX);addEventListener('pointerup',()=>x0=null);addEventListener('pointercancel',()=>x0=null);
addEventListener('pointermove',e=>{if(x0!==null){giro+=(e.clientX-x0)*.008;x0=e.clientX}});
// vista: [despiece, giro, distancia, x, y]
const vistas={hero:[0,-.2,12,0,-1],despiece:[1,-.5,17,1.8,-1.1],rapido:[0,.15,7,.3,-.3],tipos:[0,-1,13,0,-1]};
const act=[0,-.2,12,0,-1],secs=[...document.querySelectorAll('[data-v]')];
(function anima(){const s=secs.find(s=>{const b=s.getBoundingClientRect();return b.top<=innerHeight/2&&b.bottom>innerHeight/2}),v=s?s.dataset.v:null;
lienzo.style.opacity=v?1:0;document.body.classList.toggle('oscuro',v==='rapido'||v==='tipos');
if(v){const movil=innerWidth<800;vistas[v].forEach((n,i)=>act[i]+=((movil&&i===3?0:n)-act[i])*.07)}
const[e,rot,dist,x,y]=act;cam.position.z=dist*Math.max(1,1.4/cam.aspect);pat.position.set(x,y,0);pat.rotation.y=rot+giro;
cuadro.color.setHex(v==="tipos"?sel:0x3d4a5a);cuadro.wireframe=negro.wireframe=plata.wireframe=naranja.wireframe=v==='hero';
piezas.forEach(o=>o.position.copy(o.userData.base).addScaledVector(o.userData.off,e));
llantas.forEach(l=>l.scale.z=ancho);extra.forEach(o=>o.visible=susp);ruedas.forEach(g=>g.rotation.z-=.015);
r.render(escena,cam);
let lineas='';const ver=v==='despiece'&&e>.8&&innerWidth>=800;
etiquetas.forEach(({o,e:el,dx,dy})=>{el.style.display=ver?'block':'none';if(!ver)return;const q=o.getWorldPosition(V(0,0)).project(cam),px=(q.x+1)*innerWidth/2,py=(1-q.y)*innerHeight/2;
el.style.left=px+dx+'px';el.style.top=py+dy+'px';lineas+=`<line x1="${px}" y1="${py}" x2="${px+dx+(dx<0?120:0)}" y2="${py+dy+18}"/><circle cx="${px}" cy="${py}" r="3" stroke="none"/>`});
$('#guias').innerHTML=lineas;requestAnimationFrame(anima)})();
}else elegir('Urbano');
