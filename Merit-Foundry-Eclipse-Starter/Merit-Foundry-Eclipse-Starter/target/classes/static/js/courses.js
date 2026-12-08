
let selectedCategory = "all";
let selectedCourseName = "";
let selectedDuration = 0;

// SEARCH AND FILTER COURSES
function filterCourses() {

    const searchValue = document
        .getElementById("courseSearch")
        .value.toLowerCase().trim();

    const cards = document.querySelectorAll(".course-card");

    let visibleCount = 0;

    cards.forEach(card => {

        const category = card.dataset.category;
        const searchData = card.dataset.search.toLowerCase();
        const title = card.querySelector("h3").innerText.toLowerCase();

        const categoryMatch =
            selectedCategory === "all" ||
            category === selectedCategory;

        const searchMatch =
            searchData.includes(searchValue) ||
            title.includes(searchValue);

        if (categoryMatch && searchMatch) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("courseCount").innerText =
        visibleCount + (visibleCount === 1 ? " Course" : " Courses");

    document.getElementById("noResults").style.display =
        visibleCount === 0 ? "block" : "none";
}

// CATEGORY SELECTION
function selectCategory(category, button) {

    selectedCategory = category;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    filterCourses();
}

// RESET FILTERS
function resetFilters() {

    document.getElementById("courseSearch").value = "";

    selectedCategory = "all";

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.querySelector('[data-category="all"]')
        .classList.add("active");

    filterCourses();
}

// OPEN ENROLLMENT PLAN
function openPlan(courseName) {

    selectedCourseName = courseName;
    selectedDuration = 0;

    document.getElementById("selectedCourse").innerText =
        courseName;

    document.querySelectorAll(".duration-options button")
        .forEach(button => {
            button.classList.remove("selected");
        });

    document.getElementById("planModal").classList.add("show");

    document.body.style.overflow = "hidden";
}

// SELECT COURSE DURATION
function selectDuration(months, button) {

    selectedDuration = months;

    document.querySelectorAll(".duration-options button")
        .forEach(btn => {
            btn.classList.remove("selected");
        });

    button.classList.add("selected");
}

// CLOSE MODAL
function closePlan() {

    document.getElementById("planModal")
        .classList.remove("show");

    document.body.style.overflow = "auto";
}

// CONTINUE ENROLLMENT
function continueEnrollment() {

    if (selectedDuration === 0) {
        alert("Please select a course duration.");
        return;
    }

    alert(
        "Your selected course: " + selectedCourseName +
        "\nDuration: " + selectedDuration + " months" +
        "\n\nEnrollment and payment will be enabled after backend integration."
    );

    closePlan();
}

// MOBILE NAVIGATION
function toggleMenu() {

    document.getElementById("navLinks")
        .classList.toggle("show");
}

// CLOSE MODAL WHEN CLICKING OUTSIDE
document.getElementById("planModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closePlan();
        }
    });

// INITIALIZE
filterCourses();
