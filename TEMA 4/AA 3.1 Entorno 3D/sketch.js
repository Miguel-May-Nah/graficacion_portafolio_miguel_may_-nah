
let rotacionSemaforo = 0;
let rotacionCuboX = 0;
let rotacionCuboY = 0;
let rotacionCuboZ = 0;

let tiempo = 0;
let luzActual = 0;

function setup() {

    let lienzo = createCanvas(1000, 700, WEBGL);

    lienzo.parent("canvas-container");

}

function draw() {

    background(204, 229, 255);

    // ILUMINACIÓN GENERAL
    ambientLight(120);

    directionalLight(
        255, 255, 255,
        -1, -1, -1
    );

    orbitControl();

    // PISO
    push();

    translate(0, 250, 0);
    rotateX(HALF_PI);

    ambientMaterial(100, 160, 100);
    plane(1200, 1200);

    pop();

    // =================================
    // SEMÁFORO 3D
    // =================================

    // POSTE
    push();

    translate(-250, 30, 0);

    ambientMaterial(90, 90, 100);
    cylinder(18, 350);

    pop();

    // BASE DEL POSTE
    push();

    translate(-250, 225, 0);

    ambientMaterial(60, 60, 70);
    cylinder(55, 25);

    pop();

    // CUERPO DEL SEMÁFORO
    push();

    translate(-250, -160, 0);

    rotateY(rotacionSemaforo);

    // CAJA PRINCIPAL
    push();

    ambientMaterial(35, 35, 40);
    box(130, 300, 90);

    pop();

    // LUZ ROJA
    push();

    translate(0, -85, 47);

    if (luzActual === 0) {
        emissiveMaterial(255, 0, 0);
    } else {
        emissiveMaterial(65, 0, 0);
    }

    sphere(32);

    pop();

    // LUZ AMARILLA
    push();

    translate(0, 0, 47);

    if (luzActual === 1) {
        emissiveMaterial(255, 220, 0);
    } else {
        emissiveMaterial(65, 55, 0);
    }

    sphere(32);

    pop();

    // LUZ VERDE
    push();

    translate(0, 85, 47);

    if (luzActual === 2) {
        emissiveMaterial(0, 255, 0);
    } else {
        emissiveMaterial(0, 65, 0);
    }

    sphere(32);

    pop();

    pop();

    // =================================
    // CUBO 3D
    // =================================

    push();

    translate(250, 0, 0);

    rotateX(rotacionCuboX);
    rotateY(rotacionCuboY);
    rotateZ(rotacionCuboZ);

    // CARA FRONTAL
    push();
    translate(0, 0, 100);
    ambientMaterial(255, 0, 0);
    plane(200, 200);
    pop();

    // CARA TRASERA
    push();
    translate(0, 0, -100);
    rotateY(PI);
    ambientMaterial(0, 100, 255);
    plane(200, 200);
    pop();

    // CARA DERECHA
    push();
    translate(100, 0, 0);
    rotateY(HALF_PI);
    ambientMaterial(0, 200, 100);
    plane(200, 200);
    pop();

    // CARA IZQUIERDA
    push();
    translate(-100, 0, 0);
    rotateY(-HALF_PI);
    ambientMaterial(255, 220, 0);
    plane(200, 200);
    pop();

    // CARA SUPERIOR
    push();
    translate(0, -100, 0);
    rotateX(-HALF_PI);
    ambientMaterial(180, 0, 255);
    plane(200, 200);
    pop();

    // CARA INFERIOR
    push();
    translate(0, 100, 0);
    rotateX(HALF_PI);
    ambientMaterial(255, 120, 0);
    plane(200, 200);
    pop();

    pop();

    // =================================
    // ANIMACIONES
    // =================================

    // ROTACIÓN DEL SEMÁFORO
    rotacionSemaforo += 0.01;

    // ROTACIÓN DEL CUBO
    rotacionCuboX += 0.01;
    rotacionCuboY += 0.015;
    rotacionCuboZ += 0.005;

    // CAMBIO DE LUCES
    tiempo++;

    if (tiempo >= 120) {

        tiempo = 0;

        luzActual = (luzActual + 1) % 3;

    }

}
