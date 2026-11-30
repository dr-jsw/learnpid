// =======================================
// Stars
// =======================================

function drawStars() {

    ctx.fillStyle = "white";

    for (const star of stars) {

        ctx.fillRect(
            star.x,
            star.y,
            star.size,
            star.size
        );
    }
}

function updateStars() {

    const visualScroll =
        velocity *
        6 *
        CONFIG.dt;

    for (const star of stars) {

        star.y -= visualScroll;

        if (star.y < 0) {

            star.y = canvas.height;

            star.x =
                Math.random() *
                canvas.width;
        }

        if (star.y > canvas.height) {

            star.y = 0;

            star.x =
                Math.random() *
                canvas.width;
        }
    }
}


// =======================================
// Moon Surface
// =======================================

function drawMoonSurface() {

    const landerY =
        canvas.height * 0.7;

    const surfaceY =
        canvas.height *0.7 + 50 + (altitude * 15);

    ctx.fillStyle =
        "#666666";

    ctx.fillRect(
        0,
        surfaceY,
        canvas.width,
        canvas.height - surfaceY
    );
}

// =======================================
// Fuel Gauge
// =======================================

function drawFuelBar() {

    ctx.strokeStyle =
        "#ffffff";

    ctx.strokeRect(
        20,
        20,
        200,
        20
    );

    ctx.fillStyle =
        fuel > 20
            ? "limegreen"
            : "red";

    ctx.fillRect(
        20,
        20,
        fuel * 2,
        20
    );

    ctx.fillStyle =
        "#ffffff";

    ctx.fillText(
        "Fuel",
        230,
        35
    );
}

// =======================================
// Lander
// =======================================

function drawLander() {

    const x =
        canvas.width / 2;

    const y =
        canvas.height * 0.7;

    // Main body

    ctx.fillStyle = "#c0c0c0";

    ctx.beginPath();

    ctx.moveTo(x - 18, y + 10);
    ctx.lineTo(x - 12, y + 35);
    ctx.lineTo(x + 12, y + 35);
    ctx.lineTo(x + 18, y + 10);

    ctx.closePath();

    ctx.fill();

    // Top cabin

    ctx.fillStyle = "#e5e5e5";

    ctx.fillRect(
        x - 8,
        y,
        16,
        12
    );

    // Window

    ctx.fillStyle = "#66ccff";

    ctx.beginPath();

    ctx.arc(
        x,
        y + 6,
        4,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Legs

    ctx.strokeStyle = "#ddd";

    ctx.lineWidth = 2;

    ctx.beginPath();

    ctx.moveTo(x - 10, y + 35);
    ctx.lineTo(x - 25, y + 55);

    ctx.moveTo(x + 10, y + 35);
    ctx.lineTo(x + 25, y + 55);

    ctx.moveTo(x - 30, y + 55);
    ctx.lineTo(x - 20, y + 55);

    ctx.moveTo(x + 20, y + 55);
    ctx.lineTo(x + 30, y + 55);

    ctx.stroke();

    // Engine Flame

    if (
        currentThrust > 0.1 &&
        fuel > 0 &&
        running
    ) {

        const flameLength =
            5 +
            Math.random() +
            currentThrust * 2;

        ctx.fillStyle =
            "orange";

        ctx.beginPath();

        ctx.moveTo(x - 8, y + 35);

        ctx.lineTo(
            x,
            y + 35 +
            flameLength
        );

        ctx.lineTo(x + 8, y + 35);

        ctx.closePath();

        ctx.fillStyle = "orange";

        ctx.fill();

        ctx.beginPath();

        ctx.moveTo(x - 4, y + 35);

        ctx.lineTo(
            x,
            y + 25 +
            flameLength
        );

        ctx.lineTo(x + 4, y + 35);

        ctx.closePath();

        ctx.fillStyle = "yellow";

        ctx.fill();
    }
}

// Make Explosion Particles

function createExplosion() {

    explosionParticles = [];

    explosionRadius = 10;

    explosionFrame = 0;

    screenShake = 20;

    const x = canvas.width / 2;
    const y = canvas.height * 0.7 + 20;

    for (let i = 0; i < 60; i++) {

        explosionParticles.push({

            x: x,
            y: y,

            vx:
                (Math.random() - 0.5) * 12,

            vy:
                (Math.random() - 0.5) * 12,

            radius:
                Math.random() * 6 + 2,

            life:
                60 + Math.random() * 30

        });

    }
}

// Explosion

function drawExplosion() {

    const x =
        canvas.width / 2;

    const y =
        canvas.height * 0.7 + 20;

    explosionFrame++;

    explosionRadius += 4;

    // Flash

    if (explosionFrame < 5) {

        ctx.fillStyle =
            "rgba(255,255,255,0.4)";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );
    }

    // Fireball

    ctx.fillStyle =
        "rgba(255,120,0,0.8)";

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        explosionRadius,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Hot core

    ctx.fillStyle =
        "rgba(255,255,0,0.9)";

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        explosionRadius * 0.5,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Particles

    explosionParticles.forEach(
        particle => {

            particle.x +=
                particle.vx;

            particle.y +=
                particle.vy;

            particle.vy +=
                0.05;

            particle.life--;

            const alpha =
                Math.max(
                    0,
                    particle.life / 90
                );

            ctx.fillStyle =
                `rgba(255,170,0,${alpha})`;

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fill();

        }
    );

    explosionParticles =
        explosionParticles.filter(
            p => p.life > 0
        );

    if (
        explosionParticles.length === 0 &&
        explosionFrame > 30
    ) {
        
        ctx.fillStyle =
        "#8B0000";

        ctx.font = "40px Times New Roman";

        ctx.textAlign = 'center'; 

        ctx.fillText(
            "YOU DIED",
            (canvas.width/2),
            canvas.height*2/3
        );
        //exploded = false;
    }
}

// =======================================
// Main Render
// =======================================

function render() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.save();

    drawStars();

    drawMoonSurface();

    drawFuelBar();

    if(exploded) {

        drawExplosion();

    } else {

        drawLander();

    }

    ctx.restore();
}