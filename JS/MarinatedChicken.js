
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


/* DISH INFORMATION TABS */

const tabButtons = document.querySelectorAll(".tab-button");
const informationPanels = document.querySelectorAll(".information-panel");

tabButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove the active style from all buttons

        tabButtons.forEach(function (tab) {

            tab.classList.remove("active");

        });


        // Hide all information panels

        informationPanels.forEach(function (panel) {

            panel.classList.add("hidden");

        });


        // Activate the selected button

        button.classList.add("active");


        // Display the selected information panel

        const selectedPanel = document.getElementById(button.dataset.panel);

        selectedPanel.classList.remove("hidden");

    });

});
