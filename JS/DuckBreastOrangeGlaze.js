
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


        /* REMOVE ACTIVE CLASS FROM ALL TABS */

        tabButtons.forEach(function (tab) {

            tab.classList.remove("active");

        });


        /* HIDE ALL INFORMATION PANELS */

        informationPanels.forEach(function (panel) {

            panel.classList.add("hidden");

        });


        /* ACTIVATE THE SELECTED TAB */

        button.classList.add("active");


        /* DISPLAY THE SELECTED INFORMATION PANEL */

        const selectedPanel = document.getElementById(button.dataset.panel);

        selectedPanel.classList.remove("hidden");

    });

});
