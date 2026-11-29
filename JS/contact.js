
/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {
    navigation.classList.toggle("show");
});


/* CLOSE MENU AFTER SELECTING A LINK */

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("show");
    });
});


/* CONTACT FORM */

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    /* CHECK THE INPUT BEFORE CONTINUING */

    if (validateContactForm() == false) {

        formMessage.style.display = "none";

        return;

    }

    formMessage.style.display = "block";

    formMessage.textContent =
        "Thank you for contacting VELORA! Your form has been completed successfully. This demonstration website is not connected to a message service yet.";

    contactForm.reset();

});


/* INPUT VERIFICATION */

var contactNameField = document.getElementById("full-name");
var contactEmailField = document.getElementById("email");
var contactSubjectField = document.getElementById("subject");
var contactMessageField = document.getElementById("message");

var contactNameError = document.getElementById("contact-name-error");
var contactEmailError = document.getElementById("contact-email-error");
var contactSubjectError = document.getElementById("contact-subject-error");
var contactMessageError = document.getElementById("contact-message-error");


// Each check function returns an error message, or "" if the value is fine

function checkName(value) {

    if (value == "") {
        return "Please enter your full name.";
    }

    if (value.length < 2) {
        return "Your name must be at least 2 characters.";
    }

    for (var i = 0; i < value.length; i++) {

        var letter = value.charAt(i);

        if (letter >= "0" && letter <= "9") {
            return "Your name cannot contain numbers.";
        }

    }

    return "";

}

function checkEmail(value) {

    if (value == "") {
        return "Please enter your email address.";
    }

    var atPosition = value.indexOf("@");
    var dotPosition = value.indexOf(".", atPosition);

    if (value.indexOf(" ") != -1 || atPosition < 1 || dotPosition == -1 ||
        dotPosition < atPosition + 2 || dotPosition > value.length - 3) {
        return "Please enter a valid email, like name@example.com.";
    }

    return "";

}

function checkSubject(value) {

    if (value == "") {
        return "Please choose a subject.";
    }

    return "";

}

function checkMessage(value) {

    if (value.length < 10) {
        return "Please write at least 10 characters.";
    }

    if (value.length > 500) {
        return "Your message must be 500 characters or less.";
    }

    return "";

}


// Show or hide the red message under a field

function showError(field, errorBox, message) {

    errorBox.textContent = message;

    field.style.borderColor = "#9B2C2C";

}

function clearError(field, errorBox) {

    errorBox.textContent = "";

    field.style.borderColor = "";

}

// Shows the message (or clears it). Returns true if the field is fine

function showResult(field, errorBox, message) {

    if (message == "") {

        clearError(field, errorBox);

        return true;

    }

    showError(field, errorBox, message);

    return false;

}


// One validate function for each field

function validateName() {
    return showResult(contactNameField, contactNameError, checkName(contactNameField.value.trim()));
}

function validateEmail() {
    return showResult(contactEmailField, contactEmailError, checkEmail(contactEmailField.value.trim()));
}

function validateSubject() {
    return showResult(contactSubjectField, contactSubjectError, checkSubject(contactSubjectField.value));
}

function validateMessage() {
    return showResult(contactMessageField, contactMessageError, checkMessage(contactMessageField.value.trim()));
}


// Check the whole form when the user presses the send button

function validateContactForm() {

    var allValid = true;

    var firstInvalidField = null;

    if (validateName() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = contactNameField;
        }
    }

    if (validateEmail() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = contactEmailField;
        }
    }

    if (validateSubject() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = contactSubjectField;
        }
    }

    if (validateMessage() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = contactMessageField;
        }
    }

    // put the cursor in the first wrong field
    if (firstInvalidField != null) {
        firstInvalidField.focus();
    }

    return allValid;

}


// Check each field when the user leaves it (the blur event)

contactNameField.addEventListener("blur", validateName);
contactEmailField.addEventListener("blur", validateEmail);
contactSubjectField.addEventListener("blur", validateSubject);
contactMessageField.addEventListener("blur", validateMessage);
