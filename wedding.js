
/* =========================================
   MUHAMMAD AHMAD SULHRY
   WEDDING INVITATION JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. OPEN WEDDING INVITATION
    // =====================================

    const openSeal = document.getElementById("openSeal");
    const frontScreen = document.querySelector(".front-screen");
    const secondScreen = document.getElementById("secondScreen");

    if (openSeal) {
        openSeal.addEventListener("click", function () {

            if (frontScreen) {
                frontScreen.style.display = "none";
            }

            if (secondScreen) {
                secondScreen.style.display = "block";
                secondScreen.style.opacity = "1";
            }

            // Start wedding music after user interaction
            playWeddingMusic();

        });
    }


    // =====================================
    // 2. WEDDING MUSIC ON / OFF
    // =====================================

    const weddingSong = document.getElementById("weddingSong");
    const musicToggle = document.getElementById("musicToggle");

    let musicPlaying = false;

    function playWeddingMusic() {

        if (!weddingSong) return;

        weddingSong.play()
            .then(function () {
                musicPlaying = true;
                updateMusicButton();
            })
            .catch(function () {
                musicPlaying = false;
                updateMusicButton();
            });
    }

    function updateMusicButton() {

        if (!musicToggle) return;

        musicToggle.setAttribute(
            "aria-label",
            musicPlaying ? "Turn music off" : "Turn music on"
        );

        musicToggle.style.opacity = musicPlaying ? "1" : "0.7";
    }

    if (musicToggle && weddingSong) {

        musicToggle.addEventListener("click", function () {

            if (musicPlaying) {

                weddingSong.pause();
                musicPlaying = false;

            } else {

                weddingSong.play()
                    .then(function () {
                        musicPlaying = true;
                        updateMusicButton();
                    })
                    .catch(function () {
                        musicPlaying = false;
                        updateMusicButton();
                    });

            }

            updateMusicButton();

        });
    }


    // =====================================
    // 3. LIVE WEDDING COUNTDOWN
    // Mehndi: 01 January 2027
    // Pakistan Time: UTC +05:00
    // =====================================

    const targetDate = new Date(
        "2027-01-01T00:00:00+05:00"
    ).getTime();

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    function updateCountdown() {

        const now = Date.now();
        let difference = targetDate - now;

        if (difference < 0) {
            difference = 0;
        }

        const totalSeconds = Math.floor(difference / 1000);

        const days = Math.floor(totalSeconds / 86400);

        const hours = Math.floor(
            (totalSeconds % 86400) / 3600
        );

        const minutes = Math.floor(
            (totalSeconds % 3600) / 60
        );

        const seconds = totalSeconds % 60;

        if (daysElement) {
            daysElement.textContent = String(days).padStart(2, "0");
        }

        if (hoursElement) {
            hoursElement.textContent = String(hours).padStart(2, "0");
        }

        if (minutesElement) {
            minutesElement.textContent = String(minutes).padStart(2, "0");
        }

        if (secondsElement) {
            secondsElement.textContent = String(seconds).padStart(2, "0");
        }
    }

    updateCountdown();

    setInterval(updateCountdown, 1000);


    // =====================================
    // 4. SCRATCH TO REVEAL EVENT CARDS
    // Mehndi, Barat & Walima
    // =====================================

    const scratchCards = document.querySelectorAll(".scratch-layer");

    scratchCards.forEach(function (canvas) {

        const context = canvas.getContext("2d");

        let isScratching = false;
        let lastX = 0;
        let lastY = 0;

        // Canvas size according to event card
        function setupCanvas() {

            const rect = canvas.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            const pixelRatio = window.devicePixelRatio || 1;

            canvas.width = rect.width * pixelRatio;
            canvas.height = rect.height * pixelRatio;

            context.setTransform(
                pixelRatio, 0, 0,
                pixelRatio, 0, 0
            );

            // Elegant golden scratch cover
            const gradient = context.createLinearGradient(
                0, 0, rect.width, rect.height
            );

            gradient.addColorStop(0, "#d8bd7b");
            gradient.addColorStop(0.5, "#f2e1ad");
            gradient.addColorStop(1, "#b58b43");

            context.globalCompositeOperation = "source-over";
            context.fillStyle = gradient;

            context.fillRect(
                0, 0,
                rect.width,
                rect.height
            );

            // Scratch instruction
            context.fillStyle = "#173c32";
            context.textAlign = "center";
            context.textBaseline = "middle";
            context.font = "600 13px Arial";

            context.fillText(
                "✦  SCRATCH HERE  ✦",
                rect.width / 2,
                rect.height / 2
            );

        }

        setupCanvas();

        // Get pointer position
        function getPosition(event) {

            const rect = canvas.getBoundingClientRect();

            return {
                x: event.clientX - rect.left,
                y: event.clientY - rect.top
            };
        }

        // Start scratching
        function startScratch(event) {

            isScratching = true;

            const position = getPosition(event);

            lastX = position.x;
            lastY = position.y;

            canvas.setPointerCapture(event.pointerId);

            scratch(event);
        }

        // Scratch movement
        function scratch(event) {

            if (!isScratching) return;

            event.preventDefault();

            const position = getPosition(event);

            context.globalCompositeOperation = "destination-out";

            context.lineWidth = 38;
            context.lineCap = "round";
            context.lineJoin = "round";

            context.beginPath();

            context.moveTo(lastX, lastY);

            context.lineTo(
                position.x,
                position.y
            );

            context.stroke();

            lastX = position.x;
            lastY = position.y;

        }

        function stopScratch() {
            isScratching = false;
        }

        canvas.addEventListener(
            "pointerdown",
            startScratch
        );

        canvas.addEventListener(
            "pointermove",
            scratch
        );

        canvas.addEventListener(
            "pointerup",
            stopScratch
        );

        canvas.addEventListener(
            "pointercancel",
            stopScratch
        );

        canvas.addEventListener(
            "lostpointercapture",
            stopScratch
        );

        // Prevent browser scrolling while scratching
        canvas.style.touchAction = "none";

    });


    // =====================================
    // 5. SMOOTH SCROLLING
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 6. INITIAL SETUP
    // =====================================

    updateMusicButton();

    console.log(
        "Muhammad Ahmad Sulhry Wedding Invitation Loaded Successfully!"
    );

});
