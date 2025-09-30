// Typewriter Effect for subtitle
document.addEventListener("DOMContentLoaded", function () {
const text = "Aspiring DevOps Engineer | Web Developer | AI & ML Enthusiast";
let i = 0;
const speed = 80;
function typeWriter() {
if (i < text.length) {
document.getElementById("subtitle").innerHTML += text.charAt(i);
i++;
setTimeout(typeWriter, speed);
}
}
typeWriter();
});

// Scroll reveal animations
const revealElements = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
for (let i = 0; i < revealElements.length; i++) {
let windowHeight = window.innerHeight;
let elementTop = revealElements[i].getBoundingClientRect().top;
let elementVisible = 100;

if (elementTop < windowHeight - elementVisible) {
  revealElements[i].classList.add("active");
} else {
  revealElements[i].classList.remove("active");
}

}
});

// Tilt effect on profile image
const profile = document.querySelector(".profile-pic");
if (profile) {
profile.addEventListener("mousemove", (e) => {
const { offsetWidth: width, offsetHeight: height } = profile;
let { offsetX: x, offsetY: y } = e;


let rotateX = ((y / height - 0.5) * 20).toFixed(2);
let rotateY = ((x / width - 0.5) * -20).toFixed(2);

profile.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;


});

profile.addEventListener("mouseleave", () => {
profile.style.transform = "rotateX(0) rotateY(0)";
});
}

// Smooth scrolling for nav links
document.querySelectorAll("a[href^='#']").forEach((anchor) => {
anchor.addEventListener("click", function (e) {
e.preventDefault();
document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior: "smooth",
});
});
});

// Project card hover animation
document.querySelectorAll(".project-card").forEach((card) => {
card.addEventListener("mousemove", (e) => {
const { offsetWidth: width, offsetHeight: height } = card;
let { offsetX: x, offsetY: y } = e;


let moveX = (x / width - 0.5) * 20;
let moveY = (y / height - 0.5) * 20;

card.style.transform = `translate(${moveX}px, ${moveY}px)`;


});

card.addEventListener("mouseleave", () => {
card.style.transform = "translate(0,0)";
});
});
