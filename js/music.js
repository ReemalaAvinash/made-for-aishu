const music = document.getElementById("bgMusic");
const playBtn = document.getElementById("playMusicBtn");

// Set initial volume
music.volume = 0.5;

// Auto play after page loads
window.addEventListener("load", () => {

    music.play().then(() => {
        playBtn.innerHTML = "⏸ Pause Music";
    }).catch(() => {
        // Browser blocked autoplay
        playBtn.innerHTML = "🎵 Play Music";
    });

});

// Play / Pause Button
playBtn.addEventListener("click", () => {

    if (music.paused) {
        music.play();
        playBtn.innerHTML = "⏸ Pause Music";
    } else {
        music.pause();
        playBtn.innerHTML = "🎵 Play Music";
    }

});