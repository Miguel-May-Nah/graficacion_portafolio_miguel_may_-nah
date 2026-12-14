

import * as THREE from 'three';

// ======================================
// 1. IMPORTAR Y CREAR LA ESCENA
// ======================================

const canvas = document.querySelector('#mi-canvas');

const scene = new THREE.Scene();

scene.background = new THREE.Color(0xcce5ff);

// ======================================
// 2. CREAR LA CÁMARA
// ======================================

const camera = new THREE.PerspectiveCamera(
    75,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000
);

camera.position.z = 5;

// ======================================
// 3. CREAR EL RENDERIZADOR
// ======================================

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
});

renderer.setSize(
    canvas.clientWidth,
    canvas.clientHeight,
    false
);

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// ======================================
// 4. CREAR LA GEOMETRÍA DEL CUBO
// ======================================

const geometry = new THREE.BoxGeometry(2, 2, 2);

// ======================================
// 5. CREAR EL MATERIAL
// ======================================

const material = new THREE.MeshStandardMaterial({
    color: 0x3399ff,
    roughness: 0.5,
    metalness: 0.2
});

// ======================================
// 6. CREAR EL OBJETO 3D
// ======================================

const cube = new THREE.Mesh(geometry, material);

// Agregar el cubo a la escena
scene.add(cube);

// ======================================
// 7. AGREGAR ILUMINACIÓN
// ======================================

const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);

scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);

directionalLight.position.set(3, 4, 5);

scene.add(directionalLight);

// ======================================
// 8. FUNCIÓN DE ANIMACIÓN
// ======================================

function animate() {

    // Solicitar el siguiente cuadro de animación
    requestAnimationFrame(animate);

    // Rotar el cubo sobre los ejes X e Y
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    // Renderizar la escena
    renderer.render(scene, camera);
}

// Iniciar animación
animate();

// ======================================
// 9. AJUSTAR LA ESCENA AL REDIMENSIONAR
// ======================================

window.addEventListener('resize', () => {

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);

});
