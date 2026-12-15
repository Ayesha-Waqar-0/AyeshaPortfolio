
// 1. Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to Ayesha Waqar's Portfolio!");
});

// 2. Dynamic Copyright Year
document.getElementById("year").textContent =
    new Date().getFullYear();

// 3. Smooth Navigation and Active Link
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Remove active class from all links
        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        // Add active class to clicked link
        this.classList.add("active");

    });

});

// 4. Section Scroll Animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

// Observe every section
sections.forEach(function (section) {
    observer.observe(section);
});
