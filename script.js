
// OPEN INVITATION

const openButton = document.getElementById("openInvitation");
const mainContent = document.getElementById("mainContent");

openButton.addEventListener("click", function () {

    document.querySelector(".gate-left").classList.add("open-left");
    document.querySelector(".gate-right").classList.add("open-right");

    setTimeout(function () {

        document.getElementById("home").style.display = "none";

        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        // Try to play music
        weddingMusic.play().then(() => {
            musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        }).catch(() => {
            musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
        });

    }, 1800);

});


// WEDDING MUSIC

const weddingMusic = document.getElementById("weddingMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", function () {

    if (weddingMusic.paused) {

        weddingMusic.play();

        musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';

    } else {

        weddingMusic.pause();

        musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';

    }

});


// COUNTDOWN

const weddingDate = new Date("January 26, 2027 10:00:00").getTime();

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

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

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

    document.getElementById("days").innerText = String(days).padStart(2, "0");

    document.getElementById("hours").innerText = String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


// GIVE YOUR BLESSINGS

const blessingBtn = document.getElementById("blessingBtn");

const thankYouOverlay = document.getElementById("thankYouOverlay");

const closeThankYou = document.getElementById("closeThankYou");

const backButton = document.getElementById("backButton");


// OPEN THANK YOU CARD

blessingBtn.addEventListener("click", function () {

    thankYouOverlay.classList.add("show");

    document.body.style.overflow = "hidden";

});


// CLOSE THANK YOU CARD

function closeCard() {

    thankYouOverlay.classList.remove("show");

    document.body.style.overflow = "";

}

closeThankYou.addEventListener("click", closeCard);

backButton.addEventListener("click", closeCard);


// CLOSE WHEN CLICKING OUTSIDE CARD

thankYouOverlay.addEventListener("click", function (event) {

    if (event.target === thankYouOverlay) {

        closeCard();

    }

});


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeCard();

    }

});
