const surpriseBtn = document.getElementById("surpriseBtn");

const cinemaScreen = document.getElementById("cinemaScreen");

const birthdayVideo = document.getElementById("birthdayVideo");

const closeCinema = document.getElementById("closeCinema");

const bgMusic = document.getElementById("bgMusic");

const main = document.querySelector("main");



/* ===========================
   OPEN CINEMA
=========================== */

surpriseBtn.addEventListener("click", () => {

    // Blur website

    main.style.filter = "blur(12px)";

    main.style.transition = "0.8s";



    // Fade music

    fadeOutMusic();



    // Show cinema

    cinemaScreen.style.display = "flex";



    setTimeout(() => {

        birthdayVideo.play();

    },400);

});



/* ===========================
   CLOSE CINEMA
=========================== */

closeCinema.addEventListener("click", () => {

    birthdayVideo.pause();

    birthdayVideo.currentTime = 0;



    cinemaScreen.style.display = "none";



    main.style.filter = "blur(0px)";



    fadeInMusic();

});



/* ===========================
   MUSIC FADE OUT
=========================== */

function fadeOutMusic(){

    let fade = setInterval(() => {

        if(bgMusic.volume > 0.05){

            bgMusic.volume -= 0.05;

        }else{

            bgMusic.pause();

            clearInterval(fade);

        }

    },120);

}



/* ===========================
   MUSIC FADE IN
=========================== */

function fadeInMusic(){

    bgMusic.volume = 0;

    bgMusic.play();

    let fade = setInterval(() => {

        if(bgMusic.volume < 0.5){

            bgMusic.volume += 0.05;

        }else{

            clearInterval(fade);

        }

    },120);

}
/* ==========================================
   CLOSE VIDEO WHEN FINISHED
========================================== */

birthdayVideo.addEventListener("ended", () => {

    // Hide the video screen
    cinemaScreen.style.display = "none";

    // Remove blur from website
    main.style.filter = "blur(0px)";

    // Reset video
    birthdayVideo.currentTime = 0;

    // Resume background music
    fadeInMusic();

});