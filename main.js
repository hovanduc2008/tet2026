import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

/* SCENE */
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

/* CAMERA */
const camera = new THREE.PerspectiveCamera(
  70,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 0, 6);

/* RENDERER */
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(devicePixelRatio);
document.body.appendChild(renderer.domElement);

/* BLOOM COMPOSER */
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.5,   // strength
  0.4,   // radius
  0.85   // threshold
);
composer.addPass(bloomPass);

/* LIGHT */
scene.add(new THREE.AmbientLight(0xffffff, 0.3));

const light = new THREE.PointLight(0xffaa00, 2, 50);
light.position.set(5, 5, 5);
scene.add(light);

/* OBJECT (ĐÈN LỒNG GIẢ LẬP) */
const geo = new THREE.SphereGeometry(1.2, 32, 32);
const mat = new THREE.MeshStandardMaterial({
  color: 0xff3333,
  emissive: 0xff2200,
  emissiveIntensity: 1.5
});
const lantern = new THREE.Mesh(geo, mat);
scene.add(lantern);

/* CONTROLS */
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

/* ANIMATE */
function animate() {
  requestAnimationFrame(animate);

  lantern.rotation.y += 0.01;
  lantern.rotation.x += 0.005;

  controls.update();
  composer.render(); // 👈 QUAN TRỌNG: render qua composer
}
animate();

/* RESIZE */
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});
