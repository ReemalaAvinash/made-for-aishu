const loader = document.getElementById("loader");

const music = document.getElementById("bgMusic");

const hero = document.getElementById("home");

hero.style.visibility = "hidden";

hero.style.opacity = "0";

loader.addEventListener("click", () => {

    music.play();

    loader.style.opacity = "0";

    loader.style.pointerEvents = "none";

    setTimeout(() => {

        loader.style.display = "none";

        hero.style.visibility = "visible";

        hero.style.opacity = "1";

    },900);

});