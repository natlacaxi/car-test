import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const canvas = document.querySelector('#scene');
const loading = document.querySelector('#loading');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb9c9df);
scene.fog = new THREE.Fog(0xb9c9df, 65, 180);

const camera = new THREE.PerspectiveCamera(43, 1, 0.1, 300);
camera.position.set(24, 17, 29);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 2.2, 1);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.maxPolarAngle = Math.PI * 0.48;
controls.minDistance = 12;
controls.maxDistance = 75;

scene.add(new THREE.HemisphereLight(0xddeeff, 0x77705e, 2.0));
const sun = new THREE.DirectionalLight(0xffdfbd, 3.2);
sun.position.set(-25, 38, 22);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -35;
sun.shadow.camera.right = 35;
sun.shadow.camera.top = 35;
sun.shadow.camera.bottom = -35;
sun.shadow.bias = -0.00015;
scene.add(sun);

const mat = (color, options = {}) => new THREE.MeshStandardMaterial({
  color, roughness: 0.78, ...options
});

const materials = {
  grass: mat(0x536d48),
  concrete: mat(0x85898b),
  wall: mat(0xe4e0d8),
  white: mat(0xf1eee8),
  charcoal: mat(0x272d35),
  roof: mat(0x252b33),
  trim: mat(0x343b44),
  glass: mat(0x477b91, { roughness: 0.16, metalness: 0.35 }),
  blackPaint: mat(0x10151d, { roughness: 0.23, metalness: 0.72 }),
  tire: mat(0x111214, { roughness: 0.94 }),
  alloy: mat(0x9ca8b5, { roughness: 0.28, metalness: 0.88 }),
  light: new THREE.MeshStandardMaterial({ color: 0xffe6b3, emissive: 0xffbd66, emissiveIntensity: 2.2 }),
  redLight: new THREE.MeshStandardMaterial({ color: 0xff3434, emissive: 0xff1111, emissiveIntensity: 1.6 })
};

function addBox(parent, material, size, position, castShadow = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeHouse() {
  const house = new THREE.Group();
  // Slab and main building volume
  addBox(house, materials.concrete, [18, 0.35, 15], [0, 0.18, 0]);
  addBox(house, materials.wall, [15.5, 5.2, 12.5], [0, 2.9, 0]);
  // Dark architectural frame and flat roof
  addBox(house, materials.charcoal, [16.4, 0.45, 13.4], [0, 5.55, 0]);
  addBox(house, materials.roof, [17.2, 0.35, 14.2], [0, 5.92, 0]);
  // Front is toward negative Z
  addBox(house, materials.glass, [6.1, 3.45, 0.12], [2.4, 3.0, -6.31], false);
  addBox(house, materials.trim, [6.35, 0.16, 0.22], [2.4, 4.78, -6.39]);
  addBox(house, materials.trim, [0.16, 3.6, 0.22], [-0.78, 3.0, -6.39]);
  addBox(house, materials.trim, [0.16, 3.6, 0.22], [5.58, 3.0, -6.39]);
  // Door and garage
  addBox(house, materials.charcoal, [1.65, 3.45, 0.18], [-4.7, 2.75, -6.38]);
  addBox(house, materials.alloy, [0.08, 0.12, 0.08], [-4.15, 2.55, -6.5], false);
  addBox(house, materials.charcoal, [4.5, 3.25, 0.2], [-4.4, 2.55, 6.34]);
  addBox(house, materials.trim, [4.9, 0.18, 0.35], [-4.4, 4.3, 6.42]);
  // Side window
  addBox(house, materials.glass, [0.12, 2.0, 3.4], [7.82, 3.1, 1.7], false);
  // Warm wall lamps
  addBox(house, materials.light, [0.7, 0.12, 0.08], [-4.7, 4.55, -6.5], false);
  addBox(house, materials.light, [0.7, 0.12, 0.08], [5.2, 4.55, -6.5], false);
  // Front steps
  addBox(house, materials.concrete, [3.4, 0.22, 1.0], [-4.0, 0.35, -7.0]);
  house.position.set(-3, 0, -1);
  scene.add(house);
}

function makeCar() {
  const car = new THREE.Group();
  // Low body, hood and cabin
  addBox(car, materials.blackPaint, [2.55, 0.72, 5.0], [0, 1.0, 0]);
  addBox(car, materials.blackPaint, [2.12, 0.62, 2.55], [0, 1.62, -0.15]);
  addBox(car, materials.glass, [1.95, 0.48, 0.08], [0, 1.72, -1.47], false);
  addBox(car, materials.glass, [1.95, 0.48, 0.08], [0, 1.72, 1.17], false);
  // Wheels with alloy hubs
  for (const x of [-1.28, 1.28]) {
    for (const z of [-1.62, 1.62]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.28, 32), materials.tire);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, 0.58, z);
      wheel.castShadow = true;
      car.add(wheel);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.3, 24), materials.alloy);
      hub.rotation.z = Math.PI / 2;
      hub.position.set(x * 1.005, 0.58, z);
      car.add(hub);
    }
  }
  // Front lights and rear lights
  addBox(car, materials.light, [0.62, 0.16, 0.08], [-0.78, 1.12, -2.54], false);
  addBox(car, materials.light, [0.62, 0.16, 0.08], [0.78, 1.12, -2.54], false);
  addBox(car, materials.redLight, [0.62, 0.15, 0.08], [-0.78, 1.15, 2.54], false);
  addBox(car, materials.redLight, [0.62, 0.15, 0.08], [0.78, 1.15, 2.54], false);
  car.position.set(10, 0, 7);
  scene.add(car);
}

function makeTree(x, z, scale = 1) {
  const tree = new THREE.Group();
  const trunkMat = mat(0x6a4934);
  const leafMat = mat(0x315d3b, { roughness: 1 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.27, 3.0, 8), trunkMat);
  trunk.position.y = 1.5;
  trunk.castShadow = true;
  tree.add(trunk);
  for (const [y, r] of [[2.6, 1.45], [3.5, 1.1], [4.2, 0.72]]) {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), leafMat);
    crown.position.y = y;
    crown.scale.set(1, 0.85, 1);
    crown.castShadow = true;
    tree.add(crown);
  }
  tree.scale.setScalar(scale);
  tree.position.set(x, 0, z);
  scene.add(tree);
}

function makeEnvironment() {
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), materials.grass);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const roadMat = mat(0x34383e, { roughness: 0.96 });
  addBox(scene, roadMat, [180, 0.08, 9], [0, 0.06, 19], false);
  const lineMat = mat(0xf4d36d, { emissive: 0x49320a, emissiveIntensity: 0.25 });
  for (let x = -75; x <= 75; x += 9) addBox(scene, lineMat, [4.2, 0.025, 0.13], [x, 0.12, 19], false);

  // Driveway
  addBox(scene, materials.concrete, [8, 0.12, 12], [7, 0.1, 11]);
  // Low boundary wall
  addBox(scene, materials.white, [30, 0.8, 0.35], [0, 0.4, -11]);
  // Trees and shrubs
  makeTree(-17, -8, 1.2);
  makeTree(18, -8, 1.0);
  makeTree(-17, 10, 0.85);
  makeTree(19, 13, 1.15);
  const shrubMat = mat(0x294b32);
  for (let i = 0; i < 7; i++) {
    const shrub = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 8), shrubMat);
    shrub.position.set(-12 + i * 1.1, 0.65, -8.7);
    shrub.scale.set(1.15, 0.8, 0.8);
    shrub.castShadow = true;
    scene.add(shrub);
  }
}

makeEnvironment();
makeHouse();
makeCar();

const resize = () => {
  const { clientWidth, clientHeight } = canvas.parentElement;
  camera.aspect = clientWidth / clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(clientWidth, clientHeight, false);
};
window.addEventListener('resize', resize);
resize();
loading.remove();

renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);
});
