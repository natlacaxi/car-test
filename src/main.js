import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $ = s => document.querySelector(s);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9db8c8);
scene.fog = new THREE.Fog(0x9db8c8, 85, 260);

const camera = new THREE.PerspectiveCamera(48, innerWidth/innerHeight, .1, 500);
camera.position.set(28,18,34);
const renderer = new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setSize(innerWidth,innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
$('#scene').appendChild(renderer.domElement);

const controls = new OrbitControls(camera,renderer.domElement);
controls.target.set(0,2,0); controls.enableDamping=true; controls.dampingFactor=.055;
controls.maxPolarAngle=Math.PI*.48; controls.minDistance=7; controls.maxDistance=125;

scene.add(new THREE.HemisphereLight(0xdcecff,0x59604a,1.65));
const sun = new THREE.DirectionalLight(0xffe2bf,3.0);
sun.position.set(-45,65,35); sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-85,right:85,top:85,bottom:-85,near:.5,far:180});
sun.shadow.bias=-.00015; scene.add(sun);

const mat=(color,roughness=.85,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
function add(geo,material,x,y,z,cast=false,receive=true){
 const o=new THREE.Mesh(geo,material);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=receive;scene.add(o);return o;
}
function box(w,h,d,x,y,z,m){return add(new THREE.BoxGeometry(w,h,d),m,x,y,z);}
function makeTexture(base,spots,repeat=8){
 const c=document.createElement('canvas');c.width=512;c.height=512;const ctx=c.getContext('2d');
 ctx.fillStyle=base;ctx.fillRect(0,0,512,512);
 for(let i=0;i<14000;i++){ctx.globalAlpha=Math.random()*.16;ctx.fillStyle=spots[Math.floor(Math.random()*spots.length)];const s=Math.random()*3+.4;ctx.fillRect(Math.random()*512,Math.random()*512,s,s);}
 ctx.globalAlpha=1;
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeat,repeat);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const grassTex=makeTexture('#536d45',['#71835a','#354d36','#87936a'],20);
const roadTex=makeTexture('#34383a',['#55595a','#202527','#77736b'],18);
const concreteTex=makeTexture('#aaa79d',['#d0ccc0','#85847d','#77766f'],12);
const grass=new THREE.MeshStandardMaterial({map:grassTex,roughness:1});
const asphalt=new THREE.MeshStandardMaterial({map:roadTex,roughness:.96});
const concrete=new THREE.MeshStandardMaterial({map:concreteTex,roughness:.92});
box(260,.5,260,0,-.35,0,grass);
box(260,.14,13,0,-.02,12,asphalt);
box(260,.13,1.5,0,.03,4.75,concrete);box(260,.13,1.5,0,.03,19.25,concrete);
const line=mat(0xe5e1d4);
for(let x=-125;x<130;x+=13)box(5,.025,.13,x,.07,12,line);
for(let x=-125;x<130;x+=5){box(.16,.18,.16,x,.11,5.45,mat(0x777a76));box(.16,.18,.16,x,.11,18.55,mat(0x777a76));}
box(15,.16,13,0,.04,-1,concrete);

// Street markings, crossings and driveway details
for(let i=-3;i<=3;i++)box(.65,.025,3.2,i*1.05,.075,12,mat(0xece9df));
const loader=new GLTFLoader();
const HOUSE_URL='https://cdn.mint.gg/owned-artifacts/05b0e4a6592a82a5a224eeb6b5b90fedd472483c7d316b5e7f5820cb823233da';
const CAR_URL='https://cdn.mint.gg/owned-artifacts/a60a5a2cef62fb81063937cdadca51d8dce06bd6f2336c466f22bbfd9282a922';
const status=$('#loading');
let loaded=0, failed=0;
function prepModel(root){root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material){o.material.envMapIntensity=1.0;}}});}
function loadGLB(url,label,onReady){
 loader.load(url,gltf=>{const model=gltf.scene;prepModel(model);onReady(model);loaded++;status.innerHTML=`<span></span> Modèles chargés : ${loaded}/2`;if(loaded+failed===2)status.remove();},undefined,err=>{console.error(label,err);failed++;$('#error').hidden=false;$('#error').textContent=`Modèle ${label} impossible à charger. Vérifie la connexion. Le quartier reste visible sans cet asset.`;if(loaded+failed===2)status.remove();});
}
function placeHouse(template,x,z,scale=5.0,rot=0){
 const h=template.clone(true);h.position.set(x,0,z);h.scale.setScalar(scale);h.rotation.y=rot;scene.add(h);
}
loadGLB(HOUSE_URL,'maison',model=>{
 // Delivered model uses normalized dimensions; scaling uniformly preserves its proportions.
 placeHouse(model,-17,-8,5.1,0);
 placeHouse(model,17,-8,5.1,Math.PI);
 placeHouse(model,-17,-37,5.1,0);
 placeHouse(model,17,-37,5.1,Math.PI);
 placeHouse(model,-42,-8,5.1,0);
 placeHouse(model,42,-8,5.1,Math.PI);
});
loadGLB(CAR_URL,'voiture',model=>{
 // This model's longest axis is Z; turn it to face along the street.
 model.scale.setScalar(2.35);
 model.rotation.y=Math.PI/2;
 model.position.set(-2,0.12,8.7);
 scene.add(model);
 const parked=model.clone(true);parked.position.set(8,0.12,15.2);parked.rotation.y=-Math.PI/2;scene.add(parked);
});

// Trees use varied foliage clusters and instanced trunks for a lightweight neighborhood backdrop.
const trunkMat=mat(0x60452f), leafMats=[mat(0x294e37),mat(0x3e6844),mat(0x58794b)];
function tree(x,z,s=1){
 const trunk=add(new THREE.CylinderGeometry(.17*s,.25*s,2.4*s,10),trunkMat,x,1.2*s,z,true);
 for(let i=0;i<5;i++){const crown=add(new THREE.IcosahedronGeometry((.7+Math.random()*.25)*s,2),leafMats[i%3],x+(Math.random()-.5)*.8*s,2.5*s+i*.22*s,z+(Math.random()-.5)*.7*s,true);crown.scale.y=1.15;}
}
for(const [x,z,s] of [[-29,3,1.2],[-29,-22,1.4],[29,3,1.3],[29,-22,1.2],[-52,-25,1.6],[52,-25,1.5],[-58,17,1.3],[58,17,1.4],[-5,-52,1.4],[8,-52,1.3]])tree(x,z,s);
function shrub(x,z){for(let i=0;i<4;i++)add(new THREE.SphereGeometry(.38,12,10),leafMats[i%3],x+(i-1.5)*.35,.38,z,true);}
for(let x=-22;x<=22;x+=2.5){shrub(x,2.1);shrub(x,-15);}
const fence=mat(0xe2dfd4);
for(const side of [-1,1]){for(let x=-23;x<24;x+=1.2){box(.08,.75,.08,x,.4,side*7.2,fence);}}
for(let z=-13;z<0;z+=1.2){box(.08,.75,.08,-23,.4,z,fence);box(.08,.75,.08,23,.4,z,fence);}
for(const x of [-23,23]){box(.08,.08,13,x,.78,-6.5,fence);}
const lampMat=mat(0x333a3e,.4,.7), bulb=mat(0xffe5b7,.25);
for(const x of [-34,34])for(const z of [-32,-5,22]){add(new THREE.CylinderGeometry(.07,.12,7,12),lampMat,x,3.5,z,true);box(1.1,.09,.1,x+.45,6.8,z,lampMat);add(new THREE.SphereGeometry(.16,12,10),bulb,x+.95,6.65,z);}

// Background buildings create a distant town silhouette, not foreground placeholders.
const buildingMats=[mat(0xa9aaa3),mat(0x929f9f),mat(0xc0b8a8)];
for(let i=0;i<16;i++){const x=-90+i*12,w=7+(i%3)*2,h=12+(i%5)*4,z=-82-(i%2)*9;box(w,h,8,x,h/2,z,buildingMats[i%3]);for(let y=2;y<h-1;y+=2.8)for(let xx=-w/2+1;xx<w/2-1;xx+=1.8)box(.65,1.1,.035,x+xx,y,z+4.03,mat(0x526d78));}

// Sky dome gradient using a large sphere and soft distant haze
const skyGeo=new THREE.SphereGeometry(400,32,16);
const skyMat=new THREE.MeshBasicMaterial({color:0x9db8c8,side:THREE.BackSide});
const sky=new THREE.Mesh(skyGeo,skyMat);scene.add(sky);

$('#reset').onclick=()=>{camera.position.set(28,18,34);controls.target.set(0,2,0);controls.update();};
$('#rotate').onclick=()=>{controls.autoRotate=!controls.autoRotate;controls.autoRotateSpeed=.35;$('#rotate').textContent=controls.autoRotate?'Pause rotation':'Rotation auto';};
let high=true;
$('#quality').onclick=()=>{high=!high;renderer.setPixelRatio(Math.min(devicePixelRatio,high?1.5:1));sun.shadow.mapSize.set(high?2048:1024,high?2048:1024);sun.shadow.needsUpdate=true;$('#quality').textContent='Qualité : '+(high?'Élevée':'Économie');};
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,high?1.5:1));});
function animate(){requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);}animate();
                                                                                                                                                                                                              
