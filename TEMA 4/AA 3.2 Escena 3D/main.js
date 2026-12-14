
import * as THREE from 'three';

// =====================================
// 1. CREAR ESCENA
// =====================================

const canvas = document.querySelector('#mi-canvas');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcce5ff);

// =====================================
// 2. CREAR CÁMARA
// =====================================

const camera = new THREE.PerspectiveCamera(
    60,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000
);

camera.position.set(0, 2.6, 9);
camera.lookAt(0, 0, 0);

// =====================================
// 3. CREAR RENDERIZADOR
// =====================================

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
renderer.shadowMap.enabled = true;

// =====================================
// 4. ILUMINACIÓN
// =====================================

const luzAmbiente = new THREE.AmbientLight(0xffffff, 1.7);
scene.add(luzAmbiente);

const luzDireccional = new THREE.DirectionalLight(0xffffff, 2.2);
luzDireccional.position.set(4, 7, 6);
scene.add(luzDireccional);

// =====================================
// 5. SUELO
// =====================================

const sueloGeometry = new THREE.PlaneGeometry(20, 20);

const sueloMaterial = new THREE.MeshStandardMaterial({
    color: 0x8ca6b8
});

const suelo = new THREE.Mesh(sueloGeometry, sueloMaterial);
suelo.rotation.x = -Math.PI / 2;
suelo.position.y = -2.15;
scene.add(suelo);

// =====================================
// 6. CREAR SEMÁFORO 3D
// =====================================

const semaforo = new THREE.Group();
semaforo.position.x = -2.35;
scene.add(semaforo);

// Base
const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.65, 0.18, 32),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
);

base.position.y = -2.04;
semaforo.add(base);

// Poste
const poste = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 2.5, 24),
    new THREE.MeshStandardMaterial({ color: 0x555555 })
);

poste.position.y = -0.72;
semaforo.add(poste);

// Grupo de la caja
const cajaGrupo = new THREE.Group();
cajaGrupo.position.y = 1.05;
semaforo.add(cajaGrupo);

// Caja principal
const caja = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 2.35, 0.72),
    new THREE.MeshStandardMaterial({ color: 0x202020 })
);

cajaGrupo.add(caja);

// Materiales de las luces
const materialesLuces = [
    new THREE.MeshStandardMaterial({
        color: 0xff0000,
        emissive: 0xff0000,
        emissiveIntensity: 0.1
    }),

    new THREE.MeshStandardMaterial({
        color: 0xffff00,
        emissive: 0xffff00,
        emissiveIntensity: 0.1
    }),

    new THREE.MeshStandardMaterial({
        color: 0x00ff00,
        emissive: 0x00ff00,
        emissiveIntensity: 0.1
    })
];

// Crear focos
const focos = [];

for (let i = 0; i < 3; i++) {

    const foco = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 32, 32),
        materialesLuces[i]
    );

    foco.position.set(0, 0.72 - i * 0.72, 0.39);

    cajaGrupo.add(foco);
    focos.push(foco);

    // Aro exterior
    const aro = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.045, 12, 40),
        new THREE.MeshStandardMaterial({ color: 0x777777 })
    );

    aro.position.copy(foco.position);
    cajaGrupo.add(aro);
}

// =====================================
// 7. CREAR CUBO 3D
// =====================================

const geometriaCubo = new THREE.BoxGeometry(1.8, 1.8, 1.8);

const materialesCubo = [
    new THREE.MeshStandardMaterial({ color: 0xff3333 }),
    new THREE.MeshStandardMaterial({ color: 0x33ff66 }),
    new THREE.MeshStandardMaterial({ color: 0x3366ff }),
    new THREE.MeshStandardMaterial({ color: 0xffff33 }),
    new THREE.MeshStandardMaterial({ color: 0xff33ff }),
    new THREE.MeshStandardMaterial({ color: 0x33ffff })
];

const cubo = new THREE.Mesh(geometriaCubo, materialesCubo);

cubo.position.set(2.15, 0.05, 0);
scene.add(cubo);

// Bordes del cubo
const bordes = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometriaCubo),
    new THREE.LineBasicMaterial({ color: 0xffffff })
);

cubo.add(bordes);

// =====================================
// 8. ANIMACIÓN DEL SEMÁFORO
// =====================================

let tiempoSemaforo = 0;
let luzActual = 0;

function actualizarSemaforo(deltaTime) {

    tiempoSemaforo += deltaTime;

    // Cambiar luz cada 2.5 segundos
    if (tiempoSemaforo >= 2.5) {
        tiempoSemaforo = 0;

        luzActual = (luzActual + 1) % 3;
    }

    focos.forEach((foco, indice) => {

        const material = materialesLuces[indice];

        if (indice === luzActual) {
            material.emissiveIntensity = 2.5;
        } else {
            material.emissiveIntensity = 0.1;
        }

    });

}

// =====================================
// 9. ANIMACIÓN GENERAL
// =====================================

const reloj = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const deltaTime = reloj.getDelta();

    // Girar semáforo sobre su propio eje
    semaforo.rotation.y += deltaTime * 0.7;

    // Girar cubo en tres ejes
    cubo.rotation.x += deltaTime * 0.8;
    cubo.rotation.y += deltaTime * 1.0;
    cubo.rotation.z += deltaTime * 0.5;

    // Actualizar luces del semáforo
    actualizarSemaforo(deltaTime);

    renderer.render(scene, camera);
}

animate();

// =====================================
// 10. AJUSTAR TAMAÑO DE PANTALLA
// =====================================

window.addEventListener('resize', () => {

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);

});
