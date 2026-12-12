
// Mobile Navigation Menu

let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }
});

// Close menu after clicking navigation link

let links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
        menuBtn.innerHTML = "☰";
    });
});


// Event Category Filtering

let filterButtons = document.querySelectorAll(".filter");
let eventCards = document.querySelectorAll(".event-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Add active class to clicked button

        button.classList.add("active");

        let category = button.getAttribute("data-filter");

        eventCards.forEach(function(card) {

            let eventCategory = card.getAttribute("data-category");

            if (category === "all" || category === eventCategory) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});


// Select Event Automatically

let eventLinks = document.querySelectorAll(".event-link");
let eventSelect = document.getElementById("eventName");

eventLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        let selectedEvent = link.getAttribute("data-event");

        eventSelect.value = selectedEvent;

    });

});


// Registration Form

let registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let selectedEvent = eventSelect.value;

    if (!registrationForm.checkValidity()) {
        registrationForm.reportValidity();
        return;
    }

    document.getElementById("registrationMessage").innerHTML =
        "Congratulations " + name +
        "! You have successfully registered for " + selectedEvent + ".";

    registrationForm.reset();

});


// Contact Form

let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    let name = document.getElementById("contactName").value.trim();

    document.getElementById("contactMessage").innerHTML =
        "Thank you " + name + "! Your message has been submitted successfully.";

    contactForm.reset();

});
