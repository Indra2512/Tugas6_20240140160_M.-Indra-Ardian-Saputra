// Notifikasi saat halaman dibuka
window.addEventListener("load", function () {
    alert("Selamat datang di Website HoloLive ID 🎉");
});

// Ambil elemen
const video = document.querySelector("video");
const audio = document.querySelector("audio");

// Auto pause video kalau tidak terlihat
window.addEventListener("scroll", function () {
    const rect = video.getBoundingClientRect();

    if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
        video.play();
    } else {
        video.pause();
    }
});

// Notifikasi saat audio diputar
audio.addEventListener("play", function () {
    console.log("Audio sedang diputar 🎧");
});

// Klik judul untuk scroll halus
document.querySelectorAll("h2").forEach(function (judul) {
    judul.addEventListener("click", function () {
        window.scrollTo({
            top: judul.offsetTop - 20,
            behavior: "smooth"
        });
    });
});

// Efek hover tambahan pada card
const cards = document.querySelectorAll("li");

cards.forEach(function (card) {
    card.addEventListener("mouseenter", function () {
        card.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
    });

    card.addEventListener("mouseleave", function () {
        card.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
    });
});