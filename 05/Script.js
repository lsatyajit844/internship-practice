$(document).ready(function () {

    // Default Home Page
    loadHome();

    // Home Button
    $("#homeBtn").click(function () {
        loadHome();
    });

    // About Button
    $("#aboutBtn").click(function () {
        $("#content").load("about.html");
    });

});

// Function for Home Page
function loadHome() {
    $("#content").load("home.html");
}