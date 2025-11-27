let sp = [];
let meteoritos = [];

function setup() {
    angleMode(DEGREES);
    createCanvas(windowWidth, windowHeight);

    // Crear meteoritos de fondo
    for (let i = 0; i < 25; i++) {
        meteoritos.push({
            x: random(width),
            y: random(-height, 0),
            velX: random(-1, -3),   // velocidad horizontal
            velY: random(2, 6),    // velocidad vertical
            size: random(4, 8),
            glow: random(150, 255)
        });
    }
}

function draw() {
    background(0);

    // ---------------------------
    // 🌠 FONDO – METEORITOS
    // ---------------------------
    noStroke();

    for (let m of meteoritos) {

        // brillo del meteorito
        fill(200, 80, 255, 150);
        ellipse(m.x, m.y, m.size * 3, m.size); // estela

        fill(255, 200, 255);
        circle(m.x, m.y, m.size); // núcleo brillante

        // movimiento
        m.x += m.velX;
        m.y += m.velY;

        // si sale de pantalla → reaparecer arriba
        if (m.y > height + 20 || m.x < -20) {
            m.x = random(width);
            m.y = random(-200, -20);
            m.velX = random(-1, -3);
            m.velY = random(2, 6);
        }
    }


    // ---------------------------
    // 🟣 LÍNEAS NEÓN ENTRE BURBUJAS
    // ---------------------------
    stroke(200, 80, 255);
    strokeWeight(3);
    noFill();

    for (let i = 0; i < sp.length - 1; i++) {
        line(sp[i].pos.x, sp[i].pos.y, sp[i + 1].pos.x, sp[i + 1].pos.y);
    }

    // ---------------------------
    // 🫧 ACTUALIZAR BURBUJAS
    // ---------------------------
    for (let i = sp.length - 1; i >= 0; i--) {
        let particula = sp[i];

        particula.update();
        particula.display();

        if (particula.estaMuerta) {
            sp.splice(i, 1);
        }
    }

    // crear burbuja siguiendo el mouse
    let np = new particula(mouseX, mouseY);
    sp.push(np);
}

function mouseClicked() {
    // agrandar todas las burbujas
    for (let p of sp) {
        p.crecer();
    }
}
