
// HERO IMAGE SLIDESHOW

const hero = document.getElementById("home");

const images = [
    "../IMAGES/home.png",
    "../IMAGES/home2.jpg",
    "../IMAGES/home3.webp",
    "../IMAGES/home4.jpg",
    "../IMAGES/home5.webp"
];

const dot0 = document.getElementById("dot0");
const dot1 = document.getElementById("dot1");
const dot2 = document.getElementById("dot2");
const dot3 = document.getElementById("dot3");
const dot4 = document.getElementById("dot4");

let currentSlide = 0;
let slideshowTimer;

function showSlide(index) {

    currentSlide = (index + images.length) % images.length;

    hero.style.backgroundImage = `url("${images[currentSlide]}")`;

    dot0.classList.toggle("active", currentSlide === 0);
    dot1.classList.toggle("active", currentSlide === 1);
    dot2.classList.toggle("active", currentSlide === 2);
    dot3.classList.toggle("active", currentSlide === 3);
    dot4.classList.toggle("active", currentSlide === 4);

}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function previousSlide() {
    showSlide(currentSlide - 1);
}

function startSlideshow() {

    clearInterval(slideshowTimer);

    slideshowTimer = setInterval(nextSlide, 5000);

}


// NEXT BUTTON

document.getElementById("nextSlide").addEventListener("click", function() {

    nextSlide();
    startSlideshow();

});


// PREVIOUS BUTTON

document.getElementById("previousSlide").addEventListener("click", function() {

    previousSlide();
    startSlideshow();

});


// SLIDE DOTS

dot0.addEventListener("click", function() {
    showSlide(0);
    startSlideshow();
});

dot1.addEventListener("click", function() {
    showSlide(1);
    startSlideshow();
});

dot2.addEventListener("click", function() {
    showSlide(2);
    startSlideshow();
});

dot3.addEventListener("click", function() {
    showSlide(3);
    startSlideshow();
});

dot4.addEventListener("click", function() {
    showSlide(4);
    startSlideshow();
});


// START SLIDESHOW

showSlide(0);
startSlideshow();


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("show");

    const isOpen = navigation.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MOBILE MENU WHEN A LINK IS CLICKED

const links = navigation.getElementsByTagName("a");

for (let i = 0; i < links.length; i++) {

    links[i].addEventListener("click", function() {

        navigation.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

}
