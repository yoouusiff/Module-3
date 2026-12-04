// declaring variables
let studentName = "Yousif";
let title = document.getElementById("heading");
let tableHeader = document.getElementById("table-header");

// DOM manipulation
title.textContent = "Profile of " + studentName;
title.style.color = "blue";

tableHeader.style.backgroundColor = "lightblue";


// Event listener for button click
// when the button is pressed the heading changes to "Welcome to Yousif's Profile"
let changeHeadingButton = document.getElementById("change-heading-button");
changeHeadingButton.addEventListener("click", function() {
    title.textContent = "Welcome to " + studentName + "'s Profile";
});

let input = document.getElementById("heading-input");
let headingFeedback = document.getElementById("heading-feedback");

if (input) {
    input.addEventListener("input", function() {
        if (input.value.trim() === "") {
            headingFeedback.style.color = "red";
            headingFeedback.textContent = "I don't think you entered anything.";
        }
        else if (input.value.trim().toLowerCase() === studentName.toLowerCase()) {
            title.textContent = "Welcome to " + studentName + "'s Profile";
            headingFeedback.style.color = "green";
            headingFeedback.textContent = "Correct!";
        }
        else {
            headingFeedback.style.color = "red";
            headingFeedback.textContent = "I don't think that is my name.";
            title.textContent = "...";
        }
    });
}

let form = document.getElementById("name-form");

