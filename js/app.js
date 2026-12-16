// Select the first element matching the CSS selector
let title = document.querySelector("#main-title");

// Change the title's color and font size
title.style.color = "blue";
title.style.fontSize = "36px";
// Select all elements with the class comment
let comments = document.querySelectorAll(".comment");

// Loop through all matching elements
for (let i = 0; i < comments.length; i++) {
    comments[i].innerText = "Updated Comment " + (i + 1);
}
// Select the section using its unique ID
let about = document.getElementById("about");

// Insert a new paragraph inside the section
about.insertAdjacentHTML(
    "beforeend",
    "<p>I am learning how to manipulate the DOM!</p>"
);
// Select all elements with the class hobby
let hobbies = document.getElementsByClassName("hobby");

// Loop through all hobby elements
for (let i = 0; i < hobbies.length; i++) {
    hobbies[i].insertAdjacentHTML(
        "beforebegin",
        "<h3>My Favorite Hobby</h3>"
    );
}
// Function that accepts a CSS selector
function checkLength(selector) {

    // Select all matching elements
    let elements = document.querySelectorAll(selector);

    // Loop through each element
    for (let i = 0; i < elements.length; i++) {

        // Check if the HTML length is less than 30
        if (elements[i].innerHTML.length < 30) {
            elements[i].innerHTML = "NOT ENOUGH";
        }
    }
}

// Test the function
checkLength(".NOT ENOUGH");
// Function that accepts an array of CSS selectors
function findHappy(selectors) {

    // Loop through the selectors
    for (let i = 0; i < selectors.length; i++) {

        // Select all matching elements
        let elements = document.querySelectorAll(selectors[i]);
        let hasHappy = false;

        // Check if any element contains happy
        for (let j = 0; j < elements.length; j++) {
            if (elements[j].innerHTML.includes("happy")) {
                hasHappy = true;
            }
        }

        // If any matching element contains happy,
        // insert a paragraph after every matching element
        if (hasHappy) {
            for (let j = 0; j < elements.length; j++) {
                elements[j].insertAdjacentHTML(
                    "afterend",
                    "<p>happy tag above</p>"
                );
            }
        }
    }
}

// Test the function with multiple selectors
findHappy([".mood", ".status"]);
// Create an array of user objects
let users = [
    {
        username: "JoAnn",
        bio: "I love coding, but frick, JavaScript is challenging!",
        profile_image_url: "images/profile1.jpg"
    },
    {
        username: "Alex",
        bio: "Darn, I forgot to save my work!",
        profile_image_url: "images/profile2.jpg"
    },
    {
        username: "Sarah",
        bio: "Golly, web development is fun!",
        profile_image_url: "images/profile3.jpg"
    }
];

// Select the empty profiles container
let profiles = document.getElementById("profiles");

// Loop through each user
for (let i = 0; i < users.length; i++) {

    // Replace all unwanted words with four asterisks
    let cleanBio = users[i].bio.replace(
        /frick|darn|golly/gi,
        "****"
    );

    // Insert the user profile into the webpage
    profiles.insertAdjacentHTML(
        "beforeend",
        `
        <article class="profile">
            <img src="${users[i].profile_image_url}"
                 alt="${users[i].username}">
            <h3>${users[i].username}</h3>
            <p>${cleanBio}</p>
        </article>
        `
    );
}