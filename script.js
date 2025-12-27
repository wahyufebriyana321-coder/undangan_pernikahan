const weddingDate = new Date("April 20, 2026 09:00:00").getTime();
const countdownEl = document.getElementById("countdown");
const music = document.getElementById("music");

function openInvite() {
    document.querySelector(".opening").style.display = "none";
    document.getElementById("main").style.display = "block";
    music.play();
}

function toggleMusic() {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    countdownEl.innerHTML = `${d} Hari ${h} Jam ${m} Menit`;
}, 1000);
