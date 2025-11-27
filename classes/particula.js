class particula {
	constructor(_x, _y) {
		this.pos = createVector(_x, _y);

		// Movimiento suave tipo burbuja
		this.vel = p5.Vector.random2D().mult(random(0.5, 1.5));

		this.tVida = int(random(120, 260));
        this.tVidaInicial = this.tVida;
		this.estaMuerta = false;

		this.diamInicial = random(40, 80); // burbujas grandes
		this.diam = this.diamInicial;

		this.gravedad = createVector(0, 0.02); // cae muy suave

		this.velAngula = random(-0.3, 0.3);

        // tono inicial (morado)
        this.hue = 270;  
	}

	update() {
		if (!this.estaMuerta) {
			// movimiento líquido
			this.vel.x += random(-0.2, 0.2);
			this.vel.y += random(-0.1, 0.1);

			this.vel.add(this.gravedad);
			this.pos.add(this.vel);

			// giro ligero
			this.vel.rotate(this.velAngula);

			// vida
			this.tVida -= 1;

            // 🔥 DEGRADADO ARCOÍRIS AL ALEJARSE
            // más se acerca a morir → más cambia el color
            let progreso = 1 - (this.tVida / this.tVidaInicial); // 0 → 1
            this.hue = map(progreso, 0, 1, 260, 360); // morado → rosa → rojo → arcoíris
		}

		// morir
		if (this.tVida <= 0 && !this.estaMuerta) {
			this.estaMuerta = true;
		}

		// reducir tamaño suavemente
		this.diam = map(this.tVida, 0, this.tVidaInicial, 0, this.diamInicial);
	}

	crecer() {
		this.diamInicial *= 1.4;
	}

	display() {
		noStroke();

        // usamos HSB para dar mejor color arcoiris
        colorMode(HSB);

		// brillo exterior neón
		fill(this.hue, 90, 100, 0.25);
		circle(this.pos.x, this.pos.y, this.diam + 25);

		// burbuja principal transparente
		fill(this.hue, 60, 100, 0.35);
		circle(this.pos.x, this.pos.y, this.diam);

		// highlight como burbuja real
		fill(0, 0, 100, 0.5);
		circle(this.pos.x - this.diam * 0.2, this.pos.y - this.diam * 0.25, this.diam * 0.3);

        colorMode(RGB);
	}
}
