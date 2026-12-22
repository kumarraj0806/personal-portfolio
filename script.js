// PAGE NAVIGATION

const pages = document.querySelectorAll(".page");
const navigationButtons = document.querySelectorAll("[data-page]");

const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const menuIcon = menuToggle.querySelector("i");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openSidebar() {
    navLinks.classList.add("open");
    sidebarOverlay.classList.add("active");

    menuIcon.className = "fa-solid fa-xmark";
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

    document.body.classList.add("sidebar-open");
}

function closeSidebar() {
    navLinks.classList.remove("open");
    sidebarOverlay.classList.remove("active");

    menuIcon.className = "fa-solid fa-bars";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    document.body.classList.remove("sidebar-open");
}

function showPage(pageName, updateHistory = true) {

    const selectedPage = document.getElementById(pageName);

    if (!selectedPage || !selectedPage.classList.contains("page")) {
        return;
    }

    pages.forEach(page => {
        page.classList.remove("active-page");
    });

    selectedPage.classList.add("active-page");

    document.querySelectorAll(".nav-link").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );

    });

    closeSidebar();

    if (updateHistory) {
        history.pushState({ page: pageName }, "", "#" + pageName);
    }

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


// NAVIGATION EVENTS

navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        showPage(button.dataset.page);

    });

});


// MOBILE SIDEBAR

menuToggle.addEventListener("click", () => {

    if (navLinks.classList.contains("open")) {
        closeSidebar();
    } else {
        openSidebar();
    }

});

sidebarOverlay.addEventListener("click", closeSidebar);

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeSidebar();
    }

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 750) {
        closeSidebar();
    }

});


// INITIAL PAGE

const initialPage = window.location.hash.substring(1);

if (
    initialPage &&
    document.getElementById(initialPage)?.classList.contains("page")
) {

    showPage(initialPage, false);

} else {

    showPage("home", false);

}


// BROWSER BACK AND FORWARD

window.addEventListener("popstate", () => {

    const pageName = window.location.hash.substring(1) || "home";

    showPage(pageName, false);

});


// TYPING ANIMATION

const typingText = document.getElementById("typing-text");

const words = [
    "AI & ML Student",
    "Aspiring AI Engineer",
    "Software Developer",
    "Tech Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1500;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {

        alert("Please fill in all fields.");

        return;

    }

    const subject = encodeURIComponent(
        "Portfolio Contact from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    window.location.href =
        "mailto:kraj7371249@gmail.com?subject=" + subject + "&body=" + body;

});
