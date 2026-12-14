

import * as THREE from 'three';

const canvas = document.querySelector('#mi-canvas');

// Crear escena
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcce5ff);

// Crear cámara
const camera = new THREE.PerspectiveCamera(
    75,
    1,
    0.1,
    1000
);

camera.position.z = 5;

// Crear renderizador
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
});

renderer.setPixelRatio(window.devicePixelRatio);

// Crear cubo
const geometry = new THREE.BoxGeometry(2, 2, 2);

const material = new THREE.MeshBasicMaterial({
    color: 0xff0000
});

const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

// Ajustar pantalla
function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) return;

    renderer.setSize(width, height, false);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
}

resize();
window.addEventListener('resize', resize);

// Animación
function animate() {
    requestAnimationFrame(animate);

    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    renderer.render(scene, camera);
}

animate();
