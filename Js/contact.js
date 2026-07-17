// Select the contact form
const contactForm = document.getElementById("contactform");

// Run when the form is submitted
contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || phone === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // phone number (digits only)
    const phonePattern = /^[0-9]+$/;

    if (!phonePattern.test(phone)) {
        alert("Phone number should contain only digits.");
        return;
    }

    alert("Message sent successfully!");

    // Clear the form
    contactForm.reset();

});