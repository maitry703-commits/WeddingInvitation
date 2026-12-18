
// OPEN INVITATION

const openButton = document.getElementById("openInvitation");

const mainContent = document.getElementById("mainContent");

const hero = document.getElementById("home");

openButton.addEventListener("click", function () {

    hero.style.display = "none";

    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// COUNTDOWN TIMER

// Wedding date: 20 December 2026, 10 AM

const weddingDate = new Date("December 20, 2026 10:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const difference = weddingDate - now;

    if (difference <= 0) {

        document.getElementById("days").innerText = "00";

        document.getElementById("hours").innerText = "00";

        document.getElementById("minutes").innerText = "00";

        document.getElementById("seconds").innerText = "00";

        return;

    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").innerText = days;

    document.getElementById("hours").innerText = hours;

    document.getElementById("minutes").innerText = minutes;

    document.getElementById("seconds").innerText = seconds;

}

updateCountdown();

setInterval(updateCountdown, 1000);


// BACKGROUND MUSIC

const music = document.getElementById("weddingMusic");

const musicButton = document.getElementById("musicBtn");

let musicPlaying = false;

musicButton.addEventListener("click", function () {

    if (musicPlaying) {

        music.pause();

        musicButton.innerHTML =
            '<i class="fa-solid fa-music"></i>';

        musicPlaying = false;

    } else {

        music.play()
            .then(function () {

                musicButton.innerHTML =
                    '<i class="fa-solid fa-pause"></i>';

                musicPlaying = true;

            })
            .catch(function () {

                alert("Please add a valid music.mp3 file.");

            });

    }

});


// GALLERY IMAGE CLICK

const galleryImages = document.querySelectorAll(
    ".gallery-container img"
);

galleryImages.forEach(function (img) {

    img.style.cursor = "pointer";

    img.addEventListener("click", function () {

        window.open(img.src, "_blank");

    });

});
