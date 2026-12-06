

// ==========================================
// MARSHAL MOTOR DRIVING SCHOOL
// Interactive Website JavaScript
// ==========================================


// 1. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 2. MOBILE NAVIGATION

const menuButton = document.getElementById("menu");
const navLinks = document.getElementById("links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuButton.setAttribute("aria-expanded", isOpen);

    });

    // Close menu after selecting a page

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}


// 3. HERO TYPING ANIMATION

const typedText = document.getElementById("typed");

if (typedText) {

    const words = [
        "with confidence.",
        "with skill.",
        "the right way.",
        "with care."
    ];

    let wordIndex = 0;
    let letterIndex = 0;
    let deleting = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {

        typedText.textContent = words[0];

    } else {

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (deleting) {
                letterIndex--;
            } else {
                letterIndex++;
            }

            typedText.textContent = currentWord.substring(
                0,
                letterIndex
            );

            let speed = deleting ? 45 : 90;

            if (!deleting && letterIndex === currentWord.length) {

                deleting = true;
                speed = 1400;

            } else if (deleting && letterIndex === 0) {

                deleting = false;

                wordIndex = (wordIndex + 1) % words.length;

                speed = 350;

            }

            setTimeout(typeEffect, speed);

        }

        typeEffect();

    }

}


// 4. HEADER SCROLL EFFECT

const header = document.querySelector("header");

if (header) {

    window.addEventListener("scroll", function () {

        header.classList.toggle(
            "is-scrolled",
            window.scrollY > 40
        );

    }, { passive: true });

}


// 5. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".theory-content, .intro, .alt, .gallery-item, .review-card, .gallery-section, .reviews-section"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("is-visible");

    });

}


// 6. INTERACTIVE GALLERY LIGHTBOX


/* ==================================================
   6. INTERACTIVE GALLERY LIGHTBOX
================================================== */

const gallery = document.querySelector(".gallery");

if (gallery) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";

    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close" type="button" aria-label="Close image">
                &times;
            </button>
            <img class="lightbox-image" src="" alt="">
            <p class="lightbox-caption"></p>
        </div>
    `;

    document.body.appendChild(lightbox);

    const closeButton = lightbox.querySelector(".lightbox-close");
    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const lightboxCaption = lightbox.querySelector(".lightbox-caption");

    function openLightbox(image, caption) {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = caption;
        lightbox.classList.add("is-visible");
        document.body.classList.add("lightbox-open");
    }

    function closeLightbox() {
        lightbox.classList.remove("is-visible");
        document.body.classList.remove("lightbox-open");
        lightboxImage.src = "";
    }

    gallery.querySelectorAll(".gallery-item").forEach(item => {
        item.addEventListener("click", () => {
            const image = item.querySelector("img");
            const caption = item.querySelector(".gallery-caption");

            if (image) {
                openLightbox(image, caption ? caption.textContent : "");
            }
        });
    });

    closeButton.addEventListener("click", (event) => {
        event.stopPropagation();
        closeLightbox();
    });

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && lightbox.classList.contains("is-visible")) {
            closeLightbox();
        }
    });
}



// 7. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(
    function (link) {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                    block: "start"
                });

            }

        });

    }
);


// 8. WELCOME MESSAGE

console.log(
    "Welcome to Marshal Motor Driving School!"
);
