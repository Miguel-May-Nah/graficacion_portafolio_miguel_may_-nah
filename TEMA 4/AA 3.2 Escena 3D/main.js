

import * as THREE from 'three';

// Crear escena
const scene = new THREE.Scene();

scene.background = new THREE.Color(0x15152e);

// Crear cámara
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 5;

// Obtener canvas
const canvasElement = document.querySelector('#mi-canvas');

// Crear renderizador
const renderer = new THREE.WebGLRenderer({
    canvas: canvasElement,
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

// Crear geometría del cubo
const geometry = new THREE.BoxGeometry(1, 1, 1);

// Crear material morado
const material = new THREE.MeshBasicMaterial({
    color: 0x9933ff
});

// Crear cubo
const cube = new THREE.Mesh(geometry, material);

// Agregar cubo a la escena
scene.add(cube);

// Ajustar pantalla
window.addEventListener('resize', () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

});

// Animación
function animate() {

    requestAnimationFrame(animate);

    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    renderer.render(scene, camera);

}

// Iniciar animación
animate();


animate();
