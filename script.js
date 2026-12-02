const button = document.getElementById("learnMoreBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent =
        "Radiant Frontier Solutions provides consulting in nuclear security, strategic trade controls, border security, and capacity building.";
});

const menuButton =
    document.querySelector(".menu-toggle");

const navMenu =
    document.querySelector(".nav-menu");

if (menuButton && navMenu) {

    menuButton.addEventListener("click", () => {

        navMenu.classList.toggle("active");

    });

}

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();

        if (!name || !email || !message) {

            alert("Please complete all required fields.");

            return;
        }

        const successMessage =
            document.getElementById("success-message");

        successMessage.style.display = "block";

        successMessage.textContent =
            "Thank you. Your inquiry has been submitted successfully.";

        contactForm.reset();

    });

}

<a href="index.html"></a>

const menuButton =
    document.querySelector(".menu-toggle");

const navMenu =
    document.querySelector(".nav-menu");

if (menuButton && navMenu) {

    menuButton.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const expanded =
            menuButton.getAttribute(
                "aria-expanded"
            ) === "true";

        menuButton.setAttribute(
            "aria-expanded",
            !expanded
        );

    });

}

const menuButton =
    document.querySelector(".menu-toggle");

const navMenu =
    document.querySelector(".nav-menu");

if (menuButton && navMenu) {

    menuButton.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const expanded =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute(
            "aria-expanded",
            !expanded
        );
    });
}

const backToTopLink =
    document.querySelector(".back-to-top");

if (backToTopLink) {

    backToTopLink.addEventListener("click", function (event) {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}