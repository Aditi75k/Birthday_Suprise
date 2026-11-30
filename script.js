/* =========================================
   DARSHAN'S BIRTHDAY WEBSITE ❤️
   Made with love by Aditi
========================================= */


/* =========================================
   SCREEN NAVIGATION
========================================= */

let currentScreen = 1;


/* =========================================
   MUSIC
========================================= */

const music = document.getElementById("bgMusic");

let musicPlaying = false;


/*
   This function starts when Darshan clicks
   "Open your surprise ❤️"
*/

function startMusic() {

    if (!music) {
        console.log("Music file not found.");
        return;
    }

    if (!musicPlaying) {

        music.play()
            .then(() => {

                musicPlaying = true;

                const musicText =
                    document.getElementById("musicText");

                if (musicText) {
                    musicText.innerText = "Playing";
                }

            })
            .catch((error) => {

                console.log(
                    "Music could not start:",
                    error
                );

            });

    }
}


/* =========================================
   MOVE TO NEXT SCREEN
========================================= */

function nextScreen() {

    /*
       Start music when Darshan interacts
       with the website for the first time.
    */

    startMusic();


    /*
       Remove current screen
    */

    const current =
        document.getElementById(
            "screen" + currentScreen
        );

    if (current) {
        current.classList.remove("active");
    }


    /*
       Go to next screen
    */

    currentScreen++;


    /*
       Show next screen
    */

    const next =
        document.getElementById(
            "screen" + currentScreen
        );

    if (next) {
        next.classList.add("active");
    }


    /*
       Scroll back to top
    */

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   PLAY / PAUSE MUSIC BUTTON
========================================= */

function toggleMusic() {

    if (!music) {
        alert(
            "Please add music.mp3 to your website folder ❤️"
        );

        return;
    }


    /*
       If music is currently playing,
       pause it.
    */

    if (musicPlaying) {

        music.pause();

        musicPlaying = false;

        const musicText =
            document.getElementById("musicText");

        if (musicText) {
            musicText.innerText = "Music";
        }

        return;
    }


    /*
       Otherwise play music.
    */

    music.play()
        .then(() => {

            musicPlaying = true;

            const musicText =
                document.getElementById("musicText");

            if (musicText) {
                musicText.innerText = "Playing";
            }

        })
        .catch((error) => {

            console.log(
                "Music could not start:",
                error
            );

        });

}


/* =========================================
   QUIZ QUESTIONS
========================================= */

const questions = [

    {
        question:
            "Who liked the other person first? 👀",

        answers: [
            "Aditi 😌",
            "Darshan ❤️"
        ],

        correct: 1,

        wrong:
            "Babe... you already know the answer 😭",

        correctMessage:
            "Obviously you did. You started this whole story. ❤️"
    },


    {
    question:
        "What's Aditi's favourite thing about Darshan? 👀❤️",

    answers: [
        "His smile 😌",
        "His eyes 🥹",
        "His hair 😂"
    ],

    correct: 1,

    wrong:
        "Seriously? You don't know what I love looking at the most? 😭",

    correctMessage:
        "Your eyes, obviously. I could get lost in them forever. ❤️"
},


    {
        question:
            "What's Aditi's perfect date with Darshan? 💗",

        answers: ["Watching a movie together 🎬", 
                  "A cute café date ☕", 
                  "Anywhere, as long as we're together ❤️"
        ],

        correct: 2,

        wrong:
            "It's not really about the place, silly 😭",

        correctMessage:
            "Anywhere with you is my perfect date. ❤️"
    },

     {
        question:
            "What happened on 4th February? 👀",

        answers: [
            "Our first date",
            "Our first kiss ❤️",
            "Nothing 😌"
        ],

        correct: 1,

        wrong:
            "HOW COULD YOU FORGET THIS 😭",

        correctMessage:
            "Our first kiss. ❤️ A date I'll always remember."
    },


    {
        question:
            "Who is more dramatic in this relationship? 🎭😂",

        answers: ["Aditi 😇", 
                  "Darshan 😌", 
                  "Both equally 😂"
        ],

        correct: 0,

        wrong:
            "WRONGGG! You really thought you could get away with that answer? 😤😂",

        correctMessage:
            "WOWWW! So I'm dramatic now??? Fine. Don't talk to me. (I'll text you in 2 minutes.) 😤😂❤️"
    }

];


let questionIndex = 0;


/* =========================================
   LOAD QUIZ QUESTION
========================================= */

function loadQuestion() {

    const q =
        questions[questionIndex];


    /*
       Question number
    */

    const questionNumber =
        document.getElementById(
            "questionNumber"
        );

    if (questionNumber) {

        questionNumber.innerText =
            `Question ${questionIndex + 1} / ${questions.length}`;

    }


    /*
       Question text
    */

    const question =
        document.getElementById("question");

    if (question) {

        question.innerText =
            q.question;

    }


    /*
       Answer buttons
    */

    const answers =
        document.getElementById("answers");

    if (!answers) {
        return;
    }


    /*
       Clear old buttons
    */

    answers.innerHTML = "";


    /*
       Create new answer buttons
    */

    q.answers.forEach(
        (answerText, index) => {

            const button =
                document.createElement("button");

            button.innerText =
                answerText;


            button.onclick = function () {

                answer(
                    index === q.correct
                );

            };


            answers.appendChild(button);

        }
    );


    /*
       Clear previous message
    */

    const message =
        document.getElementById(
            "answerMessage"
        );

    if (message) {
        message.innerText = "";
    }

}


/* =========================================
   QUIZ ANSWER
========================================= */

function answer(correct) {

    const message =
        document.getElementById(
            "answerMessage"
        );

    const q =
        questions[questionIndex];


    /*
       WRONG ANSWER
    */

    if (!correct) {

        if (message) {

            message.innerText =
                q.wrong;

        }


        shakeQuestion();

        return;
    }


    /*
       CORRECT ANSWER
    */

    if (message) {

        message.innerText =
            q.correctMessage;

    }


    /*
       Wait before next question
    */

    setTimeout(() => {

        questionIndex++;


        /*
           More questions?
        */

        if (
            questionIndex <
            questions.length
        ) {

            loadQuestion();

        }

        /*
           Quiz finished
        */

        else {

            nextScreen();

        }

    }, 1800);

}


/* =========================================
   SHAKE QUIZ CARD
========================================= */

function shakeQuestion() {

    const card =
        document.getElementById(
            "questionCard"
        );

    if (!card) {
        return;
    }


    card.animate(

        [

            {
                transform:
                    "translateX(0)"
            },

            {
                transform:
                    "translateX(-10px)"
            },

            {
                transform:
                    "translateX(10px)"
            },

            {
                transform:
                    "translateX(-8px)"
            },

            {
                transform:
                    "translateX(8px)"
            },

            {
                transform:
                    "translateX(0)"
            }

        ],

        {
            duration: 450
        }

    );

}


/* =========================================
   RUNAWAY "NO" BUTTON
========================================= */

function moveNoButton() {

    const button =
        document.getElementById(
            "noButton"
        );

    const area =
        document.querySelector(
            ".yes-area"
        );


    if (!button || !area) {
        return;
    }


    /*
       Calculate safe area
    */

    const maxX =
        area.clientWidth -
        button.offsetWidth;

    const maxY =
        area.clientHeight -
        button.offsetHeight;


    /*
       Random position
    */

    const x =
        Math.random() *
        Math.max(maxX, 0);

    const y =
        Math.random() *
        Math.max(maxY, 0);


    /*
       Move button
    */

    button.style.left =
        x + "px";

    button.style.top =
        y + "px";

}


/* =========================================
   FINAL SURPRISE
========================================= */

function finalSurprise() {

    /*
       Create heart explosion
    */

    createExplosion();


    /*
       Wait for animation
    */

    setTimeout(() => {

        nextScreen();

    }, 700);

}


/* =========================================
   SHOW FINAL SCREEN
========================================= */

function showFinal() {

    /*
       Heart explosion
    */

    createExplosion();


    /*
       Move to final screen
    */

    setTimeout(() => {

        nextScreen();

    }, 600);

}


/* =========================================
   CREATE FLOATING HEART
========================================= */

function createHeart() {

    const heart =
        document.createElement("div");

    heart.className =
        "heart";


    /*
       Heart symbols
    */

    const symbols = [

        "♡",
        "♥",
        "♡",
        "✦",
        "♥"

    ];


    heart.innerText =
        symbols[
            Math.floor(
                Math.random() *
                symbols.length
            )
        ];


    /*
       Random horizontal position
    */

    heart.style.left =
        Math.random() * 100 +
        "vw";


    /*
       Random size
    */

    heart.style.fontSize =
        (
            12 +
            Math.random() * 20
        ) + "px";


    /*
       Random animation speed
    */

    heart.style.animationDuration =
        (
            5 +
            Math.random() * 6
        ) + "s";


    /*
       Add heart
    */

    const container =
        document.getElementById(
            "hearts"
        );

    if (container) {

        container.appendChild(
            heart
        );

    }


    /*
       Remove after animation
    */

    setTimeout(() => {

        heart.remove();

    }, 12000);

}


/* =========================================
   CONTINUOUS FLOATING HEARTS
========================================= */

setInterval(
    createHeart,
    900
);


/* =========================================
   HEART EXPLOSION
========================================= */

function createExplosion() {

    const container =
        document.getElementById(
            "hearts"
        );

    if (!container) {
        return;
    }


    /*
       Create many hearts
    */

    for (
        let i = 0;
        i < 35;
        i++
    ) {

        const heart =
            document.createElement("div");

        heart.className =
            "heart";


        /*
           Random heart
        */

        heart.innerText =
            Math.random() > 0.5
                ? "♥"
                : "♡";


        /*
           Start from center
        */

        heart.style.left =
            "50%";

        heart.style.bottom =
            "45%";


        /*
           Random size
        */

        heart.style.fontSize =
            (
                15 +
                Math.random() * 25
            ) + "px";


        /*
           Random speed
        */

        heart.style.animationDuration =
            (
                2 +
                Math.random() * 2
            ) + "s";


        container.appendChild(
            heart
        );


        /*
           Remove after animation
        */

        setTimeout(() => {

            heart.remove();

        }, 5000);

    }

}


/* =========================================
   START QUIZ
========================================= */

loadQuestion();


/* =========================================
   EXTRA:
   START MUSIC WHEN FIRST SCREEN BUTTON
   IS CLICKED
========================================= */

/*
   We don't force music on page load because
   mobile browsers normally block autoplay.

   Music starts after Darshan clicks
   "Open your surprise ❤️".
*/


console.log(
    "Darshan's birthday website is ready ❤️"
);

/* =================================
   OPEN DARSHAN'S BIRTHDAY GIFT
================================= */

function openGift() {

    const giftBox = document.getElementById("giftBox");
    const giftButton = document.getElementById("giftButton");
    const giftReveal = document.getElementById("giftReveal");

    if (!giftBox || !giftButton || !giftReveal) {
        return;
    }

    giftBox.classList.add("opened");

    giftButton.style.display = "none";

    createExplosion();

    setTimeout(() => {
        giftReveal.classList.add("show");
    }, 2200);

}

/* =================================
   SCRATCH TO REVEAL
================================= */

function initScratchCards() {
    const canvases = document.querySelectorAll(".scratch-cover");

    canvases.forEach((canvas) => {
        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        const ctx = canvas.getContext("2d");
        ctx.scale(dpr, dpr);

        const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
        gradient.addColorStop(0, "#d83b70");
        gradient.addColorStop(1, "#8f1d4b");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, rect.width, rect.height);

        ctx.fillStyle = "#fff1f5";
        ctx.font = "bold 15px DM Sans";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("SCRATCH ME ♡", rect.width / 2, rect.height / 2);

        let scratching = false;
let alreadyRevealed = false;

function scratch(event) {
    if (!scratching || alreadyRevealed) return;

    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 19, 0, Math.PI * 2);
    ctx.fill();

    checkScratchProgress();
}

function checkScratchProgress() {
    if (alreadyRevealed) return;

    const pixels = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    ).data;

    let transparent = 0;
    let total = 0;

    // Check sampled pixels for better performance
    for (let i = 3; i < pixels.length; i += 48) {
        total++;

        if (pixels[i] < 80) {
            transparent++;
        }
    }

    if (total > 0 && transparent / total > 0.35) {
        alreadyRevealed = true;
        showScratchMagic(canvas);
    }
}

canvas.addEventListener("pointerdown", (event) => {
    scratching = true;
    canvas.setPointerCapture(event.pointerId);
    scratch(event);
});

canvas.addEventListener("pointermove", scratch);

canvas.addEventListener("pointerup", () => {
    scratching = false;
});

canvas.addEventListener("pointercancel", () => {
    scratching = false;
});
    });
}

window.addEventListener("load", initScratchCards);


/* =================================
   MYSTERY GIFT BOXES
================================= */

function revealMystery(number) {

    const card = document.getElementById("mysteryCard" + number);
    const message = document.getElementById("mysteryMessage" + number);

    if (!card || !message || card.classList.contains("revealed")) {
        return;
    }

    card.classList.add("opening");

    createExplosion();

    // Little magical sparkle burst
    const rect = card.getBoundingClientRect();

    const stickers = ["✨", "💖", "⭐", "💕", "🌸", "💗", "🎀"];

    for (let i = 0; i < 18; i++) {

        const sparkle = document.createElement("span");

        sparkle.className = "gift-sparkle";

        sparkle.innerText =
            stickers[Math.floor(Math.random() * stickers.length)];

        sparkle.style.left = (rect.left + rect.width / 2) + "px";
        sparkle.style.top = (rect.top + rect.height / 2) + "px";

        sparkle.style.setProperty("--move-x", (Math.random() * 300 - 150) + "px");
        sparkle.style.setProperty("--move-y", (Math.random() * 300 - 150) + "px");

        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 1300);
    }

    setTimeout(() => {

        card.classList.remove("opening");
        card.classList.add("revealed");

        message.hidden = false;

        const button = card.querySelector(".main-btn");

        if (button) {
            button.style.display = "none";
        }

    }, 650);
}

console.log("Scratch cards and mystery gifts are ready ❤️");

/* =================================
   SCRATCH CARD MAGIC EXPLOSION
================================= */

function showScratchMagic(canvas) {

    const card = canvas.closest(".scratch-card");

    if (!card) return;

    card.classList.add("scratch-revealed");

    const particles = [
        "✨", "💖", "⭐", "💕",
        "✦", "🌸", "💗", "🦋", "♡"
    ];

    for (let i = 0; i < 35; i++) {

        const sparkle = document.createElement("span");

        sparkle.className = "scratch-vfx";

        sparkle.innerText =
            particles[Math.floor(Math.random() * particles.length)];

        sparkle.style.setProperty(
            "--x", (Math.random() * 100) + "%"
        );

        sparkle.style.setProperty(
            "--y", (Math.random() * 100) + "%"
        );

        sparkle.style.setProperty(
            "--dx", (Math.random() * 240 - 120) + "px"
        );

        sparkle.style.setProperty(
            "--dy", (Math.random() * 240 - 120) + "px"
        );

        sparkle.style.setProperty(
            "--size", (15 + Math.random() * 20) + "px"
        );

        card.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 1600);
    }

    createExplosion();
}

/* =====================================
   LOVE DASH - DARSHAN'S ARCADE GAME
===================================== */

const dashCanvas = document.getElementById("loveDashCanvas");
const dashCtx = dashCanvas.getContext("2d");

let dashWidth = 600;
let dashHeight = 320;
let dashScore = 0;
let dashTime = 30;
let dashRunning = false;
let dashLastFrame = 0;
let dashSpawnTimer = 0;
let dashItems = [];
let dashDirection = 0;
let dashKeys = {};
let dashPointerX = null;

const dashPlayer = {
    x: 300,
    width: 76,
    speed: 390
};

const dashStars = Array.from({ length: 55 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 2 + 0.5,
    alpha: Math.random() * 0.6 + 0.2
}));

function resizeLoveDashCanvas() {
    const rect = dashCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    dashWidth = rect.width;
    dashHeight = rect.height;

    dashCanvas.width = Math.round(dashWidth * dpr);
    dashCanvas.height = Math.round(dashHeight * dpr);

    dashCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    dashPlayer.x = Math.min(
        Math.max(dashPlayer.x, 40),
        dashWidth - 40
    );

    drawLoveDash();
}

window.addEventListener("resize", resizeLoveDashCanvas);

function setDashDirection(direction) {
    dashDirection = direction;
}

dashCanvas.addEventListener("pointermove", (event) => {
    const rect = dashCanvas.getBoundingClientRect();
    dashPointerX = event.clientX - rect.left;
});

dashCanvas.addEventListener("pointerleave", () => {
    dashPointerX = null;
});

document.addEventListener("keydown", (event) => {
    if (["ArrowLeft", "ArrowRight", "a", "d", "A", "D"].includes(event.key)) {
        if (dashRunning) event.preventDefault();
        dashKeys[event.key.toLowerCase()] = true;
    }
});

document.addEventListener("keyup", (event) => {
    dashKeys[event.key.toLowerCase()] = false;
});

function startLoveDash() {
    dashScore = 0;
    dashTime = 30;
    dashItems = [];
    dashSpawnTimer = 0;
    dashRunning = true;
    dashLastFrame = 0;
    dashDirection = 0;
    dashPointerX = null;
    dashPlayer.x = dashWidth / 2;

    document.getElementById("dashScore").innerText = "00";
    document.getElementById("dashTime").innerText = "30";
    document.getElementById("dashProgress").style.width = "0%";
    document.getElementById("dashOverlay").hidden = true;
    document.getElementById("dashNextBtn").hidden = true;

    requestAnimationFrame(runLoveDash);
}

function spawnDashItem() {
    const bad = Math.random() < 0.22;

    const goodItems = ["💗", "💋", "⭐", "💕"];

    dashItems.push({
        x: 25 + Math.random() * (dashWidth - 50),
        y: -25,
        emoji: bad
            ? "💔"
            : goodItems[Math.floor(Math.random() * goodItems.length)],
        bad: bad,
        speed: 145 + Math.random() * 100,
        size: 25 + Math.random() * 7,
        rotation: (Math.random() - 0.5) * 0.3
    });
}

function runLoveDash(timestamp) {
    if (!dashRunning) return;

    if (!dashLastFrame) dashLastFrame = timestamp;

    const delta = Math.min((timestamp - dashLastFrame) / 1000, 0.04);
    dashLastFrame = timestamp;

    dashTime -= delta;

    if (dashTime <= 0) {
        dashTime = 0;
        updateDashHUD();
        endLoveDash(false);
        return;
    }

    // Move with keyboard or mobile controls
    if (dashKeys["arrowleft"] || dashKeys["a"]) {
        dashPlayer.x -= dashPlayer.speed * delta;
    }

    if (dashKeys["arrowright"] || dashKeys["d"]) {
        dashPlayer.x += dashPlayer.speed * delta;
    }

    dashPlayer.x += dashDirection * dashPlayer.speed * delta;

    if (dashPointerX !== null) {
        dashPlayer.x +=
            (dashPointerX - dashPlayer.x) *
            Math.min(delta * 9, 1);
    }

    dashPlayer.x = Math.max(
        40,
        Math.min(dashWidth - 40, dashPlayer.x)
    );

    // Spawn falling objects
    dashSpawnTimer += delta;

    if (dashSpawnTimer >= 0.62) {
        dashSpawnTimer = 0;
        spawnDashItem();
    }

    const playerY = dashHeight - 43;

    dashItems.forEach((item) => {
        item.y += item.speed * delta;

        // Catch an item
        if (
            item.y >= playerY - 13 &&
            item.y <= playerY + 27 &&
            Math.abs(item.x - dashPlayer.x) < 49 &&
            !item.caught
        ) {
            item.caught = true;

            if (item.bad) {
                dashScore = Math.max(0, dashScore - 2);
            } else {
                dashScore += item.emoji === "💋" ? 2 : 1;
            }

            updateDashHUD();
        }
    });

    dashItems = dashItems.filter(
        item => item.y < dashHeight + 35 && !item.caught
    );

    drawLoveDash();

    if (dashScore >= 15) {
        endLoveDash(true);
        return;
    }

    requestAnimationFrame(runLoveDash);
}

function updateDashHUD() {
    document.getElementById("dashScore").innerText =
        String(dashScore).padStart(2, "0");

    document.getElementById("dashTime").innerText =
        Math.ceil(dashTime);

    document.getElementById("dashProgress").style.width =
        Math.min((dashScore / 15) * 100, 100) + "%";
}

function drawLoveDash() {
    const ctx = dashCtx;
    const w = dashWidth;
    const h = dashHeight;

    // Dreamy arcade background
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#21102e");
    bg.addColorStop(0.5, "#35102f");
    bg.addColorStop(1, "#11172c");

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Glowing background lights
    const glow = ctx.createRadialGradient(
        w * 0.5, h * 0.45, 10,
        w * 0.5, h * 0.45, w * 0.65
    );

    glow.addColorStop(0, "rgba(255, 65, 150, .17)");
    glow.addColorStop(1, "rgba(100, 30, 150, 0)");

    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Tiny stars
    dashStars.forEach((star) => {
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = "#ffd8ee";
        ctx.beginPath();
        ctx.arc(
            star.x * w,
            star.y * h,
            star.size,
            0,
            Math.PI * 2
        );
        ctx.fill();
    });

    ctx.globalAlpha = 1;

    // Falling items
    dashItems.forEach((item) => {
        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rotation);
        ctx.shadowColor = item.bad ? "#ff466c" : "#ff75c8";
        ctx.shadowBlur = 18;
        ctx.font = `${item.size}px Arial`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(item.emoji, 0, 0);
        ctx.restore();
    });

    // Catcher glow
    ctx.save();
    ctx.shadowColor = "#ff65b7";
    ctx.shadowBlur = 25;

    // Basket body
    ctx.fillStyle = "#ff75b5";
    ctx.beginPath();
    ctx.roundRect(
        dashPlayer.x - 35,
        h - 47,
        70,
        32,
        [5, 5, 16, 16]
    );
    ctx.fill();

    // Basket rim
    ctx.strokeStyle = "#ffe0f0";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(dashPlayer.x - 40, h - 49);
    ctx.lineTo(dashPlayer.x + 40, h - 49);
    ctx.stroke();

    // Little heart badge
    ctx.shadowBlur = 0;
    ctx.font = "19px Arial";
    ctx.textAlign = "center";
    ctx.fillText("❤️", dashPlayer.x, h - 25);

    ctx.restore();

    // Floor glow
    const floor = ctx.createLinearGradient(0, h - 10, 0, h);
    floor.addColorStop(0, "rgba(255, 90, 170, .3)");
    floor.addColorStop(1, "rgba(255, 90, 170, 0)");

    ctx.fillStyle = floor;
    ctx.fillRect(0, h - 10, w, 10);
}

function endLoveDash(won) {
    dashRunning = false;

    const overlay = document.getElementById("dashOverlay");
    const title = document.getElementById("dashOverlayTitle");
    const message = document.getElementById("dashOverlayText");
    const playBtn = document.getElementById("dashPlayBtn");
    const nextBtn = document.getElementById("dashNextBtn");

    overlay.hidden = false;

    if (won) {
        title.innerText = "YOU DID IT, DARSHAN! 🏆";
        message.innerText =
            "15 points! You caught all that love... " +
            "but you stole my heart long before this game. ❤️";

        playBtn.hidden = true;
        nextBtn.hidden = false;

        createExplosion();
    } else {
        title.innerText = "TIME'S UP! ⏰";
        message.innerText =
            "Awww, so close! Don't give up, birthday boy. " +
            "Try again and catch my heart! 💗";

        playBtn.innerText = "PLAY AGAIN ↻";
        playBtn.hidden = false;
        nextBtn.hidden = true;
    }
}

// Draw the opening game screen
resizeLoveDashCanvas();

/* =====================================
   THE MIDNIGHT CALL - ADITI ❤️
===================================== */

function answerMidnightCall() {

    const audio = document.getElementById("aditiVoice");
    const answerBtn = document.getElementById("answerCallBtn");
    const status = document.getElementById("callStatus");
    const phone = document.getElementById("phoneCircle");
    const error = document.getElementById("voiceError");

    if (!audio) return;

    // Pause background music so Darshan can hear the voice clearly.
    if (music) {
        music.pause();
        musicPlaying = false;
    }

    answerBtn.disabled = true;
    answerBtn.style.display = "none";

    error.hidden = true;

    status.innerText = "CONNECTING... ❤️";

    phone.style.animation = "none";

    playCallRecording();
}


function playCallRecording() {

    const audio = document.getElementById("aditiVoice");
    const status = document.getElementById("callStatus");
    const error = document.getElementById("voiceError");
    const retryBtn = document.getElementById("retryCallBtn");

    if (!audio) return;

    error.hidden = true;
    retryBtn.hidden = true;

    audio.currentTime = 0;

    status.innerText = "YOU'RE ON THE PHONE WITH ADITI ❤️";

    audio.play()
        .then(() => {
            console.log("Aditi's voice recording is playing ❤️");
        })
        .catch(() => {
            voiceCallError();
        });
}


function voiceCallError() {

    const error = document.getElementById("voiceError");
    const retryBtn = document.getElementById("retryCallBtn");
    const status = document.getElementById("callStatus");

    if (error) error.hidden = false;
    if (retryBtn) retryBtn.hidden = false;

    if (status) {
        status.innerText = "CALL CONNECTION FAILED";
    }
}


function finishMidnightCall() {

    const message = document.getElementById("callMessage");
    const nextBtn = document.getElementById("callNextBtn");
    const status = document.getElementById("callStatus");
    const retryBtn = document.getElementById("retryCallBtn");

    if (message) message.hidden = false;
    if (nextBtn) nextBtn.hidden = false;
    if (retryBtn) retryBtn.hidden = false;

    if (status) {
        status.innerText = "CALL ENDED... BUT MY LOVE IS FOREVER ❤️";
    }

    createExplosion();
}



function goToLoveDash() {

    // Hide Screen 10 - Midnight Call
    const current = document.getElementById("screen10");

    // Show Screen 11 - Love Dash
    const next = document.getElementById("screen11");

    if (!current || !next) return;

    current.classList.remove("active");

    currentScreen = 11;

    next.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // RESUME BACKGROUND MUSIC FROM WHERE IT PAUSED ❤️
    if (music) {
        music.play()
            .then(() => {
                musicPlaying = true;

                const musicText = document.getElementById("musicText");

                if (musicText) {
                    musicText.innerText = "Playing";
                }
            })
            .catch((error) => {
                console.log("Background music could not resume:", error);
            });
    }

    // Resize game canvas after Screen 11 becomes visible
    setTimeout(() => {
        resizeLoveDashCanvas();
    }, 750);
}