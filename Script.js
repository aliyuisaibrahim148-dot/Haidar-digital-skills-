function showMessage() {
alert("Welcome to Haidar Digital Skills! Your learning journey starts here.");
}// COURSES PAGE FUNCTIONALITY

function toggleCoursesMenu() {

    const nav = document.getElementById("cpNav");

    if (nav) {
        nav.classList.toggle("show");
    }

}


// COURSE SEARCH

function filterCourses() {

    const search = document
    .getElementById("courseSearch")
    .value.toLowerCase();

    const cards = document.querySelectorAll(".cp-card");

    let count = 0;

    cards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if (text.includes(search)) {

            card.style.display = "block";
            count++;

        } else {

            card.style.display = "none";

        }

    });

    document.getElementById("noCourses").hidden =
    count !== 0;

}


// CATEGORY FILTER

function filterCategory(category) {

    const cards = document.querySelectorAll(".cp-card");

    let count = 0;

    cards.forEach(card => {

        const cardCategory = card.dataset.category;

        if (
            category === "all" ||
            cardCategory === category
        ) {

            card.style.display = "block";
            count++;

        } else {

            card.style.display = "none";

        }

    });

    document.getElementById("noCourses").hidden =
    count !== 0;

}


// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("cpYear");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}