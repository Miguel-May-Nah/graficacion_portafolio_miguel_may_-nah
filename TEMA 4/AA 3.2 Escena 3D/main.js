
import * as THREE from 'three';

// ======================================
// 1. OBTENER EL CANVAS
// ======================================

const canvas = document.querySelector('#mi-canvas');

if (!canvas) {
    throw new Error('No se encontró el canvas mi-canvas');
}

// ======================================
// 2. CREAR LA ESCENA
// ======================================

const scene = new THREE.Scene();

scene.background = new THREE.Color(0xcce5ff);

// ======================================
// 3. CREAR LA CÁMARA
// ======================================

const camera = new THREE.PerspectiveCamera(
    75,
    1,
    0.1,
    1000
);

camera.position.set(0, 0, 5);
camera.lookAt(0, 0, 0);

// ======================================
// 4. CREAR EL RENDERIZADOR
// ======================================

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

// ======================================
// 5. CREAR LA GEOMETRÍA
// ======================================

const geometry = new THREE.BoxGeometry(2, 2, 2);

// ======================================
// 6. CREAR EL MATERIAL
// ======================================

const material = new THREE.MeshBasicMaterial({
    color: 0x0066ff
});

// ======================================
// 7. CREAR EL CUBO
// ======================================

const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

// ======================================
// 8. AGREGAR BORDES
// ======================================

const edgesGeometry = new THREE.EdgesGeometry(geometry);

const edgesMaterial = new THREE.LineBasicMaterial({
    color: 0xffffff
});

const edges = new THREE.LineSegments(
    edgesGeometry,
    edgesMaterial
);

cube.add(edges);

// ======================================
// 9. AJUSTAR EL TAMAÑO
// ======================================

const contenedor = canvas.parentElement;

function ajustarPantalla() {

    const width = contenedor.clientWidth;
    const height = contenedor.clientHeight;

    if (width === 0 || height === 0) return;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);
}

ajustarPantalla();

window.addEventListener('resize', ajustarPantalla);

// ======================================
// 10. ANIMACIÓN
// ======================================

function animate() {

    requestAnimationFrame(animate);

    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    renderer.render(scene, camera);
}

// Iniciar animación
animate();
