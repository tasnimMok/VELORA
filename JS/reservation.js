
/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {

    navigation.classList.toggle("show");

});


/* CLOSE NAVIGATION AFTER CLICKING A LINK */

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("show");

    });

});


/* RESERVATION FORM */

const reservationForm = document.getElementById("reservation-form-details");

const reservationDate = document.getElementById("reservation-date");

const reservationLayout = document.querySelector(".reservation-layout");

const confirmationSection = document.getElementById("confirmation-section");


/* PREVENT PAST DATES */

const today = new Date();

const year = today.getFullYear();

const month = String(today.getMonth() + 1).padStart(2, "0");

const day = String(today.getDate()).padStart(2, "0");

const minimumDate = year + "-" + month + "-" + day;

reservationDate.min = minimumDate;


/* INPUT VERIFICATION */

var guestNameField = document.getElementById("guest-name");
var guestEmailField = document.getElementById("guest-email");
var guestPhoneField = document.getElementById("guest-phone");
var guestCountField = document.getElementById("guest-count");
var reservationTimeField = document.getElementById("reservation-time");
var specialRequestsField = document.getElementById("special-requests");

var guestNameError = document.getElementById("guest-name-error");
var guestEmailError = document.getElementById("guest-email-error");
var guestPhoneError = document.getElementById("guest-phone-error");
var guestCountError = document.getElementById("guest-count-error");
var reservationDateError = document.getElementById("reservation-date-error");
var reservationTimeError = document.getElementById("reservation-time-error");
var specialRequestsError = document.getElementById("special-requests-error");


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

function checkPhone(value) {

    if (value == "") {
        return "Please enter your phone number.";
    }

    var digitCount = 0;

    for (var i = 0; i < value.length; i++) {

        var character = value.charAt(i);

        if (character >= "0" && character <= "9") {
            digitCount++;
        }
        else if (character != " " && character != "+" && character != "-" &&
                 character != "(" && character != ")") {
            return "Use only digits, spaces, + ( ) and - in the phone number.";
        }

    }

    if (digitCount < 7 || digitCount > 15) {
        return "The phone number must have between 7 and 15 digits.";
    }

    return "";

}

function checkGuests(value) {

    if (value == "") {
        return "Please select the number of guests.";
    }

    return "";

}

function checkDate(value) {

    if (value == "") {
        return "Please choose a reservation date.";
    }

    // dates written like 2026-11-28 can be compared with <
    if (value < minimumDate) {
        return "Please choose today's date or a future date.";
    }

    return "";

}

function checkTime(value) {

    if (value == "") {
        return "Please select a reservation time.";
    }

    return "";

}

function checkRequests(value) {

    if (value.length > 300) {
        return "Special requests must be 300 characters or less.";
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
    return showResult(guestNameField, guestNameError, checkName(guestNameField.value.trim()));
}

function validateEmail() {
    return showResult(guestEmailField, guestEmailError, checkEmail(guestEmailField.value.trim()));
}

function validatePhone() {
    return showResult(guestPhoneField, guestPhoneError, checkPhone(guestPhoneField.value.trim()));
}

function validateGuests() {
    return showResult(guestCountField, guestCountError, checkGuests(guestCountField.value));
}

function validateDate() {
    return showResult(reservationDate, reservationDateError, checkDate(reservationDate.value));
}

function validateTime() {
    return showResult(reservationTimeField, reservationTimeError, checkTime(reservationTimeField.value));
}

function validateRequests() {
    return showResult(specialRequestsField, specialRequestsError, checkRequests(specialRequestsField.value.trim()));
}


// Check the whole form when the user presses the submit button

function validateReservationForm() {

    var allValid = true;

    var firstInvalidField = null;

    if (validateName() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = guestNameField;
        }
    }

    if (validateEmail() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = guestEmailField;
        }
    }

    if (validatePhone() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = guestPhoneField;
        }
    }

    if (validateGuests() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = guestCountField;
        }
    }

    if (validateDate() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = reservationDate;
        }
    }

    if (validateTime() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = reservationTimeField;
        }
    }

    if (validateRequests() == false) {
        allValid = false;
        if (firstInvalidField == null) {
            firstInvalidField = specialRequestsField;
        }
    }

    // put the cursor in the first wrong field
    if (firstInvalidField != null) {
        firstInvalidField.focus();
    }

    return allValid;

}


// Remove all the red messages (used after the form is reset)

function clearAllErrors() {

    clearError(guestNameField, guestNameError);
    clearError(guestEmailField, guestEmailError);
    clearError(guestPhoneField, guestPhoneError);
    clearError(guestCountField, guestCountError);
    clearError(reservationDate, reservationDateError);
    clearError(reservationTimeField, reservationTimeError);
    clearError(specialRequestsField, specialRequestsError);

}


// Check each field when the user leaves it (the blur event)

guestNameField.addEventListener("blur", validateName);
guestEmailField.addEventListener("blur", validateEmail);
guestPhoneField.addEventListener("blur", validatePhone);
guestCountField.addEventListener("blur", validateGuests);
reservationDate.addEventListener("blur", validateDate);
reservationTimeField.addEventListener("blur", validateTime);
specialRequestsField.addEventListener("blur", validateRequests);


/* DISPLAY RESERVATION CONFIRMATION */

reservationForm.addEventListener("submit", function (event) {

    event.preventDefault();


    /* CHECK THE INPUT BEFORE CONTINUING */

    if (validateReservationForm() == false) {

        return;

    }


    /* GET FORM VALUES */

    const guestName = document.getElementById("guest-name").value.trim();

    const guestCount = document.getElementById("guest-count").value;

    const selectedDate = reservationDate.value;

    const selectedTime = document.getElementById("reservation-time").value;

    const occasion = document.getElementById("occasion").value;


    /* FORMAT RESERVATION DATE */

    const dateParts = selectedDate.split("-");

    const formattedDate = new Date(
        Number(dateParts[0]),
        Number(dateParts[1]) - 1,
        Number(dateParts[2])
    ).toLocaleDateString("en-GB", {

        day: "numeric",
        month: "long",
        year: "numeric"

    });


    /* DISPLAY GUEST INFORMATION */

    document.getElementById("confirmation-name").textContent = guestName;

    document.getElementById("confirmation-guests").textContent =
        guestCount + (guestCount === "1" ? " Guest" : " Guests");

    document.getElementById("confirmation-date").textContent = formattedDate;

    document.getElementById("confirmation-time").textContent = selectedTime;

    document.getElementById("confirmation-occasion").textContent = occasion;


    /* SHOW CONFIRMATION SECTION */

    reservationLayout.classList.add("hidden");

    confirmationSection.classList.remove("hidden");


    /* MOVE TO CONFIRMATION SECTION */

    confirmationSection.scrollIntoView({

        behavior: "smooth",
        block: "start"

    });

});


/* MAKE ANOTHER RESERVATION */

const newReservationButton = document.getElementById("new-reservation");

newReservationButton.addEventListener("click", function () {

    reservationForm.reset();

    clearAllErrors();

    reservationDate.min = minimumDate;

    confirmationSection.classList.add("hidden");

    reservationLayout.classList.remove("hidden");

    document.getElementById("reservation-form").scrollIntoView({

        behavior: "smooth",
        block: "start"

    });

});
