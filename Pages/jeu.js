const canvas = document.getElementById("gameCanvas");

const ctx = canvas.getContext("2d");

const scoreElement =
    document.getElementById("score");

const livesElement =
    document.getElementById("lives");

const restartButton =
    document.getElementById("restart");

const pauseButton =
    document.getElementById("pauseButton");


// ==================================================
// ÉTAT DU JEU
// ==================================================

let score = 0;

let lives = 3;

let gameStarted = false;

let gameOver = false;

let paused = false;

let gameMessage = "";


// ==================================================
// RAQUETTE
// ==================================================

const paddle = {

    width: 120,

    height: 15,

    x: canvas.width / 2 - 60,

    y: canvas.height - 30,

    speed: 8,

    dx: 0

};


// ==================================================
// BALLE
// ==================================================

const ball = {

    x: canvas.width / 2,

    y: canvas.height - 50,

    radius: 10,

    dx: 4,

    dy: -4

};


// ==================================================
// BRIQUES
// ==================================================

const brickRowCount = 5;

const brickColumnCount = 8;

const brickWidth = 85;

const brickHeight = 25;

const brickPadding = 10;

const brickOffsetTop = 50;

const brickOffsetLeft = 25;

const bricks = [];


function createBricks() {

    bricks.length = 0;

    for (
        let c = 0;
        c < brickColumnCount;
        c++
    ) {

        bricks[c] = [];

        for (
            let r = 0;
            r < brickRowCount;
            r++
        ) {

            bricks[c][r] = {

                x: 0,

                y: 0,

                status: 1

            };

        }

    }

}


createBricks();


// ==================================================
// CLAVIER
// ==================================================

document.addEventListener(
    "keydown",
    keyDown
);


document.addEventListener(
    "keyup",
    keyUp
);


function keyDown(e) {

    if (
        !gameStarted ||
        gameOver ||
        paused
    ) {
        return;
    }


    if (e.key === "ArrowRight") {

        paddle.dx =
            paddle.speed;

    }


    if (e.key === "ArrowLeft") {

        paddle.dx =
            -paddle.speed;

    }

}


function keyUp(e) {

    if (
        e.key === "ArrowRight" ||
        e.key === "ArrowLeft"
    ) {

        paddle.dx = 0;

    }

}


// ==================================================
// SOURIS
// ==================================================

canvas.addEventListener(
    "mousemove",
    moveMouse
);


function moveMouse(e) {

    if (
        !gameStarted ||
        gameOver ||
        paused
    ) {
        return;
    }


    const rect =
        canvas.getBoundingClientRect();


    const mouseX =
        e.clientX - rect.left;


    paddle.x =
        mouseX - paddle.width / 2;


    if (paddle.x < 0) {

        paddle.x = 0;

    }


    if (
        paddle.x +
        paddle.width >
        canvas.width
    ) {

        paddle.x =
            canvas.width -
            paddle.width;

    }

}


// ==================================================
// DESSIN RAQUETTE
// ==================================================

function drawPaddle() {

    ctx.beginPath();


    ctx.rect(

        paddle.x,

        paddle.y,

        paddle.width,

        paddle.height

    );


    ctx.fillStyle =
        "#526978";


    ctx.fill();


    ctx.closePath();

}


// ==================================================
// DESSIN BALLE
// ==================================================

function drawBall() {

    ctx.beginPath();


    ctx.arc(

        ball.x,

        ball.y,

        ball.radius,

        0,

        Math.PI * 2

    );


    ctx.fillStyle =
        "#E1E8ED";


    ctx.fill();


    ctx.closePath();

}


// ==================================================
// DESSIN BRIQUES
// ==================================================

function drawBricks() {

    for (
        let c = 0;
        c < brickColumnCount;
        c++
    ) {

        for (
            let r = 0;
            r < brickRowCount;
            r++
        ) {

            if (
                bricks[c][r].status === 1
            ) {

                const brickX =
                    c *
                    (brickWidth +
                    brickPadding)
                    +
                    brickOffsetLeft;


                const brickY =
                    r *
                    (brickHeight +
                    brickPadding)
                    +
                    brickOffsetTop;


                bricks[c][r].x =
                    brickX;


                bricks[c][r].y =
                    brickY;


                ctx.beginPath();


                ctx.rect(

                    brickX,

                    brickY,

                    brickWidth,

                    brickHeight

                );


                ctx.fillStyle =
                    "#8296A6";


                ctx.fill();


                ctx.strokeStyle =
                    "#C7D5DE";


                ctx.stroke();


                ctx.closePath();

            }

        }

    }

}


// ==================================================
// ÉCRAN START
// ==================================================

function drawStartScreen() {

    ctx.fillStyle =
        "rgba(7, 21, 37, 0.90)";


    ctx.fillRect(

        0,

        0,

        canvas.width,

        canvas.height

    );


    ctx.textAlign =
        "center";


    ctx.font =
        "600 40px 'Playfair Display', serif";


    ctx.fillStyle =
        "#E1E8ED";


    ctx.fillText(

        "CASSE-BRIQUES",

        canvas.width / 2,

        canvas.height / 2 - 55

    );


    // Bouton START

    ctx.fillStyle =
        "#172b3e";


    ctx.strokeStyle =
        "#8296A6";


    ctx.lineWidth = 2;


    ctx.fillRect(

        canvas.width / 2 - 90,

        canvas.height / 2 - 15,

        180,

        55

    );


    ctx.strokeRect(

        canvas.width / 2 - 90,

        canvas.height / 2 - 15,

        180,

        55

    );


    ctx.font =
        "18px 'Lora', serif";


    ctx.fillStyle =
        "#E1E8ED";


    ctx.fillText(

        "START",

        canvas.width / 2,

        canvas.height / 2 + 20

    );


    ctx.font =
        "13px 'Lora', serif";


    ctx.fillStyle =
        "#8296A6";


    ctx.fillText(

        "Clique pour commencer",

        canvas.width / 2,

        canvas.height / 2 + 85

    );

}


// ==================================================
// ÉCRAN PAUSE
// ==================================================

function drawPauseScreen() {

    ctx.fillStyle =
        "rgba(7, 21, 37, 0.88)";


    ctx.fillRect(

        0,

        0,

        canvas.width,

        canvas.height

    );


    ctx.textAlign =
        "center";


    ctx.font =
        "600 40px 'Playfair Display', serif";


    ctx.fillStyle =
        "#E1E8ED";


    ctx.fillText(

        "PAUSE",

        canvas.width / 2,

        canvas.height / 2 - 25

    );


    ctx.font =
        "15px 'Lora', serif";


    ctx.fillStyle =
        "#8296A6";


    ctx.fillText(

        "Clique sur Reprendre pour continuer",

        canvas.width / 2,

        canvas.height / 2 + 25

    );

}


// ==================================================
// ÉCRAN FIN
// ==================================================

function drawGameMessage() {

    ctx.fillStyle =
        "rgba(7, 21, 37, 0.90)";


    ctx.fillRect(

        0,

        0,

        canvas.width,

        canvas.height

    );


    ctx.textAlign =
        "center";


    ctx.font =
        "600 40px 'Playfair Display', serif";


    ctx.fillStyle =
        "#E1E8ED";


    ctx.fillText(

        gameMessage,

        canvas.width / 2,

        canvas.height / 2 - 20

    );


    ctx.font =
        "18px 'Lora', serif";


    ctx.fillStyle =
        "#C7D5DE";


    ctx.fillText(

        "Score : " + score,

        canvas.width / 2,

        canvas.height / 2 + 25

    );


    ctx.font =
        "13px 'Lora', serif";


    ctx.fillStyle =
        "#8296A6";


    ctx.fillText(

        "Clique sur REJOUER pour recommencer",

        canvas.width / 2,

        canvas.height / 2 + 65

    );

}


// ==================================================
// COLLISIONS
// ==================================================

function collisionDetection() {

    for (
        let c = 0;
        c < brickColumnCount;
        c++
    ) {

        for (
            let r = 0;
            r < brickRowCount;
            r++
        ) {

            const b =
                bricks[c][r];


            if (
                b.status === 1
            ) {

                if (

                    ball.x > b.x &&

                    ball.x <
                    b.x + brickWidth &&

                    ball.y > b.y &&

                    ball.y <
                    b.y + brickHeight

                ) {

                    ball.dy =
                        -ball.dy;


                    b.status = 0;


                    score++;


                    scoreElement.textContent =
                        score;


                    // VICTOIRE

                    if (

                        score ===
                        brickRowCount *
                        brickColumnCount

                    ) {

                        gameOver =
                            true;


                        gameStarted =
                            false;


                        paused =
                            false;


                        gameMessage =
                            "FÉLICITATIONS !";


                        pauseButton.style.display =
                            "none";


                        restartButton.style.display =
                            "inline-block";

                    }

                }

            }

        }

    }

}


// ==================================================
// DÉPLACEMENT RAQUETTE
// ==================================================

function movePaddle() {

    paddle.x +=
        paddle.dx;


    if (
        paddle.x < 0
    ) {

        paddle.x = 0;

    }


    if (
        paddle.x +
        paddle.width >
        canvas.width
    ) {

        paddle.x =
            canvas.width -
            paddle.width;

    }

}


// ==================================================
// MISE À JOUR DU JEU
// ==================================================

function update() {

    if (
        !gameStarted ||
        gameOver ||
        paused
    ) {

        return;

    }


    movePaddle();

    collisionDetection();


    // Déplacement balle

    ball.x +=
        ball.dx;

    ball.y +=
        ball.dy;


    // Mur gauche / droite

    if (

        ball.x +
        ball.radius >
        canvas.width ||

        ball.x -
        ball.radius <
        0

    ) {

        ball.dx =
            -ball.dx;

    }


    // Mur du haut

    if (
        ball.y -
        ball.radius <
        0
    ) {

        ball.dy =
            -ball.dy;

    }


    // Raquette

    if (

        ball.y +
        ball.radius >=
        paddle.y &&

        ball.x >=
        paddle.x &&

        ball.x <=
        paddle.x +
        paddle.width

    ) {

        ball.dy =
            -ball.dy;

    }


    // Balle perdue

    if (

        ball.y +
        ball.radius >
        canvas.height

    ) {

        lives--;


        livesElement.textContent =
            lives;


        if (
            lives === 0
        ) {

            gameOver =
                true;


            gameStarted =
                false;


            gameMessage =
                "GAME OVER";


            pauseButton.style.display =
                "none";


            restartButton.style.display =
                "inline-block";


        } else {

            ball.x =
                canvas.width / 2;


            ball.y =
                canvas.height - 50;


            ball.dx = 4;

            ball.dy = -4;


            paddle.x =
                canvas.width / 2 -
                paddle.width / 2;

        }

    }

}


// ==================================================
// DESSIN GLOBAL
// ==================================================

function draw() {

    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );


    drawBricks();

    drawPaddle();

    drawBall();


    // START

    if (
        !gameStarted &&
        !gameOver &&
        !paused
    ) {

        drawStartScreen();

    }


    // PAUSE

    if (
        paused &&
        gameStarted
    ) {

        drawPauseScreen();

    }


    // FIN

    if (
        gameOver
    ) {

        drawGameMessage();

    }

}


// ==================================================
// START
// ==================================================

canvas.addEventListener(
    "click",
    function(e) {

        if (
            gameStarted ||
            gameOver
        ) {

            return;

        }


        const rect =
            canvas.getBoundingClientRect();


        const mouseX =
            e.clientX -
            rect.left;


        const mouseY =
            e.clientY -
            rect.top;


        if (

            mouseX >=
            canvas.width / 2 - 90 &&

            mouseX <=
            canvas.width / 2 + 90 &&

            mouseY >=
            canvas.height / 2 - 15 &&

            mouseY <=
            canvas.height / 2 + 40

        ) {

            gameStarted =
                true;


            paused =
                false;


            pauseButton.style.display =
                "inline-block";


            pauseButton.textContent =
                "Pause";


            restartButton.style.display =
                "none";


            draw();

        }

    }
);


// ==================================================
// PAUSE / REPRENDRE
// ==================================================

pauseButton.addEventListener(
    "click",
    function() {

        if (
            !gameStarted ||
            gameOver
        ) {

            return;

        }


        paused =
            !paused;


        if (paused) {

            pauseButton.textContent =
                "Reprendre";

        } else {

            pauseButton.textContent =
                "Pause";

        }


        draw();

    }
);


// ==================================================
// REJOUER
// ==================================================

restartButton.addEventListener(
    "click",
    restartGame
);


function restartGame() {

    score = 0;

    lives = 3;


    scoreElement.textContent =
        score;


    livesElement.textContent =
        lives;


    ball.x =
        canvas.width / 2;


    ball.y =
        canvas.height - 50;


    ball.dx = 4;

    ball.dy = -4;


    paddle.x =
        canvas.width / 2 -
        paddle.width / 2;


    paddle.dx = 0;


    createBricks();


    gameOver =
        false;


    gameStarted =
        true;


    paused =
        false;


    gameMessage =
        "";


    pauseButton.style.display =
        "inline-block";


    pauseButton.textContent =
        "Pause";


    restartButton.style.display =
        "none";


    draw();

}


// ==================================================
// BOUCLE PRINCIPALE
// ==================================================

function gameLoop() {

    update();

    draw();

    requestAnimationFrame(
        gameLoop
    );

}


// ==================================================
// DÉMARRAGE
// ==================================================

draw();

gameLoop();