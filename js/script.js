
/* =========================================
   LUMIÈRE - NEW YEAR LANDING PAGE
   Main JavaScript
========================================= */


/* 1. PRELOADER */

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.classList.add("hide");
    }, 500);
});


/* 2. HEADER SCROLL EFFECT */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


/* 3. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
    navMenu.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        closeMenu();
    });

});

document.addEventListener("click", event => {

    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }

});


/* 4. NEW YEAR COUNTDOWN */

// Automatically counts down to the next January 1.
// Uses the visitor's local time.

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

let targetDate;

function setNextNewYear() {

    const now = new Date();

    targetDate = new Date(
        now.getFullYear() + 1,
        0,
        1,
        0, 0, 0
    );

}

setNextNewYear();

function updateCountdown() {

    const now = new Date();

    let difference = targetDate - now;

    // Handle the New Year transition.
    if (difference <= 0) {
        setNextNewYear();
        difference = targetDate - now;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* 5. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


/* 6. ACTIVE NAVIGATION */

const sections = document.querySelectorAll(
    "main section[id]"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        ) {
                            link.classList.add("active");
                        }

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

}


/* 7. FAQ ACCORDION */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.setAttribute("aria-expanded", "false");

    question.addEventListener("click", () => {

        const isOpen = item.classList.contains("active");

        // Close all other questions.
        faqItems.forEach(otherItem => {

            otherItem.classList.remove("active");

            otherItem.querySelector(
                ".faq-answer"
            ).style.maxHeight = null;

            otherItem.querySelector(
                ".faq-question"
            ).setAttribute("aria-expanded", "false");

        });

        // Open the selected question.
        if (!isOpen) {

            item.classList.add("active");

            answer.style.maxHeight =
                answer.scrollHeight + "px";

            question.setAttribute("aria-expanded", "true");

        }

    });

});


/* 8. RESERVATION MODAL */

const modal = document.getElementById("reservationModal");
const modalClose = document.getElementById("modalClose");
const ticketButtons = document.querySelectorAll(".ticket-btn");

const ticketType = document.getElementById("ticketType");
const reservationForm = document.getElementById("reservationForm");

const formSuccess = document.getElementById("formSuccess");
const successClose = document.getElementById("successClose");

let previousFocus = null;


function openModal(selectedTicket = "Classic") {

    previousFocus = document.activeElement;

    ticketType.value = selectedTicket;

    reservationForm.style.display = "block";
    formSuccess.classList.remove("show");

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    document.getElementById("fullName").focus();

}


function closeModal() {

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    if (previousFocus) {
        previousFocus.focus();
    }

}


// Open modal from ticket cards.
ticketButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedTicket = button.dataset.ticket;

        openModal(selectedTicket);

    });

});


// Close modal.
modalClose.addEventListener("click", closeModal);

successClose.addEventListener("click", closeModal);


// Close when clicking outside the modal content.
modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeModal();
    }

});


// Close modal using Escape.
document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        modal.classList.contains("active")
    ) {
        closeModal();
    }

});


/* 9. FINAL CTA / RESERVATION LINKS */

document.querySelectorAll(
    'a[href="#tickets"]'
).forEach(link => {

    link.addEventListener("click", () => {
        closeMenu();
    });

});


/* 10. RESERVATION FORM */

reservationForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!reservationForm.reportValidity()) {
        return;
    }

    const formData = new FormData(reservationForm);

    const reservation = {

        name: formData.get("fullName"),

        email: formData.get("email"),

        ticket: formData.get("ticketType"),

        guests: Number(formData.get("guestCount"))

    };

    // Demo output for testing.
    console.log("Reservation Request:", reservation);

    // Hide form and show confirmation.
    reservationForm.style.display = "none";

    formSuccess.classList.add("show");

});


/* 11. FOOTER YEAR */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* 12. INITIALIZE */

console.log("LUMIÈRE website initialized successfully.");
