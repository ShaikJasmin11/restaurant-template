/* ===========================================================
   Modern Restaurant Website
   Main JavaScript
   Author: Jasmin Shaik
===========================================================*/

"use strict";

/* ===========================================================
   DOM ELEMENTS
===========================================================*/

const loader = document.getElementById("loader");

const navbar = document.querySelector(".navbar");

const hamburger = document.querySelector(".hamburger");

const navLinks = document.querySelector(".nav-links");

const navItems = document.querySelectorAll(".nav-links a");

const scrollTopBtn = document.querySelector(".scroll-top");

const themeToggle = document.querySelector(".theme-toggle");

const body = document.body;


/* ===========================================================
   LOADER
===========================================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

        loader.style.pointerEvents = "none";

    }, 1000);

});


/* ===========================================================
   STICKY NAVBAR
===========================================================*/

function navbarScroll(){

    if(window.scrollY > 60){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", navbarScroll);


/* ===========================================================
   MOBILE MENU
===========================================================*/

hamburger.addEventListener("click", ()=>{

    hamburger.classList.toggle("active");

    navLinks.classList.toggle("show");

});


/* ===========================================================
   CLOSE MENU WHEN LINK IS CLICKED
===========================================================*/

navItems.forEach(item=>{

    item.addEventListener("click",()=>{

        hamburger.classList.remove("active");

        navLinks.classList.remove("show");

    });

});


/* ===========================================================
   SMOOTH SCROLL
===========================================================*/

navItems.forEach(link=>{

    link.addEventListener("click",(e)=>{

        const href=link.getAttribute("href");

        if(href.startsWith("#")){

            e.preventDefault();

            const section=document.querySelector(href);

            if(section){

                section.scrollIntoView({

                    behavior:"smooth",

                    block:"start"

                });

            }

        }

    });

});


/* ===========================================================
   SCROLL DOWN BUTTON
===========================================================*/

const scrollDown=document.querySelector(".scroll-down");

if(scrollDown){

scrollDown.addEventListener("click",(e)=>{

e.preventDefault();

const about=document.querySelector("#about");

about.scrollIntoView({

behavior:"smooth"

});

});

}

/* ===========================================================
   FAQ ACCORDION
===========================================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");
    const icon = question.querySelector("span");

    question.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if (faq !== item) {

                faq.classList.remove("active");

                faq.querySelector(".faq-question span").textContent = "+";

            }

        });

        item.classList.toggle("active");

        icon.textContent = item.classList.contains("active")
            ? "−"
            : "+";

    });

});


/* ===========================================================
   COUNTER ANIMATION
===========================================================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = Number(counter.dataset.target);

        let current = 0;

        const increment = Math.ceil(target / 120);

        function updateCounter() {

            current += increment;

            if (current < target) {

                counter.textContent = current.toLocaleString();

                requestAnimationFrame(updateCounter);

            }

            else {

                counter.textContent = target.toLocaleString();

            }

        }

        updateCounter();

        counterObserver.unobserve(counter);

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


/* ===========================================================
   SCROLL REVEAL
===========================================================*/

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

}, {

    threshold: 0.15

});

revealElements.forEach(section => {

    revealObserver.observe(section);

});


/* ===========================================================
   SCROLL TO TOP
===========================================================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopBtn.classList.add("show");

    }

    else {

        scrollTopBtn.classList.remove("show");

    }

});


scrollTopBtn.addEventListener("click", (e) => {

    e.preventDefault();

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ===========================================================
   ACTIVE NAVIGATION
===========================================================*/

const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {

    const scrollPosition = window.scrollY + 150;

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            navItems.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${sectionId}`) {

                    link.classList.add("active");

                }

            });

        }

    });

}

window.addEventListener("scroll", updateActiveNav);


/* ===========================================================
   DARK / LIGHT MODE
===========================================================*/

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    body.classList.add("light-mode");

    if (themeToggle) {

        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';

    }

}

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        body.classList.toggle("light-mode");

        const isLight = body.classList.contains("light-mode");

        themeToggle.innerHTML = isLight
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';

        localStorage.setItem(

            "theme",

            isLight ? "light" : "dark"

        );

    });

}


/* ===========================================================
   INITIALIZE WEBSITE
===========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    navbarScroll();

    updateActiveNav();

});