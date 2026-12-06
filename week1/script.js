
// ==========================================
// FEATURE 1: DARK / LIGHT MODE
// ==========================================

// Select the theme button
const themeToggle = document.getElementById("themeToggle");

// Add click event to the button
themeToggle.addEventListener("click", function () {

    // Toggle dark mode class
    document.body.classList.toggle("dark-mode");

    // Change button text
    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

});



// ==========================================
// FEATURE 2: CONTACT FORM VALIDATION
// ==========================================

// Select contact form elements
const contactForm = document.getElementById("contactForm");

const emailInput = document.getElementById("email");

const formMessage = document.getElementById("formMessage");


// Listen for form submission
contactForm.addEventListener("submit", function (event) {

    // Prevent default form submission
    event.preventDefault();

    // Get email value
    const email = emailInput.value.trim();

    // Email validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Check whether email is empty
    if (email === "") {

        formMessage.textContent =
            "Error: Please enter your email address.";

        formMessage.style.color = "red";

    }

    // Check whether email is valid
    else if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Error: Please enter a valid email address.";

        formMessage.style.color = "red";

    }

    // Email is valid
    else {

        formMessage.textContent =
            "Success! Your email is valid and your message is ready.";

        formMessage.style.color = "green";

        // Reset form fields
        contactForm.reset();

    }

});



// ==========================================
// FEATURE 3: BACK TO TOP BUTTON
// ==========================================

// Create Back to Top button
const backToTop = document.createElement("button");

backToTop.id = "backToTop";

backToTop.innerHTML = "↑";

backToTop.title = "Back to Top";

backToTop.setAttribute("aria-label", "Back to top");

// Add button to webpage
document.body.appendChild(backToTop);


// Detect scrolling
window.addEventListener("scroll", function () {

    // Show button after scrolling 300 pixels
    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


// Scroll to top when button is clicked
backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
