
// PORTFOLIO CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioCards = document.querySelectorAll(".portfolio-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Get selected category
        const selectedCategory = button.getAttribute("data-filter");

        // Show or hide portfolio cards
        portfolioCards.forEach(card => {
            const cardCategory = card.getAttribute("data-category");

            if (selectedCategory === "all" ||
                selectedCategory === cardCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

    });
});

// BLOG SEARCH AND CATEGORY FILTER

const blogSearch = document.getElementById("blogSearch");
const blogFilters = document.querySelectorAll(".blog-filter");
const blogCards = document.querySelectorAll(".blog-card");

let selectedBlogCategory = "all";

// Category filter
blogFilters.forEach(button => {
    button.addEventListener("click", () => {

        blogFilters.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedBlogCategory = button.getAttribute("data-category");

        filterBlogs();
    });
});

// Search filter
if (blogSearch) {
    blogSearch.addEventListener("input", filterBlogs);
}

// Display matching blogs
function filterBlogs() {

    const searchText = blogSearch
        ? blogSearch.value.toLowerCase().trim()
        : "";

    blogCards.forEach(card => {

        const category = card.getAttribute("data-category");
        const cardText = card.textContent.toLowerCase();

        const matchesCategory =
            selectedBlogCategory === "all" ||
            category === selectedBlogCategory;

        const matchesSearch = cardText.includes(searchText);

        if (matchesCategory && matchesSearch) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("formMessage").textContent =
            "Thank you, " + name + "! Your message has been received.";

        contactForm.reset();
    });
}

// DARK MODE TOGGLE

const darkModeToggle = document.getElementById("darkModeToggle");

if (darkModeToggle) {
    darkModeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            darkModeToggle.textContent = "☀️ Light Mode";
        } else {
            darkModeToggle.textContent = "🌙 Dark Mode";
        }
    });
}

/* TESTIMONIALS CAROUSEL */

const testimonials = document.querySelectorAll(".testimonial");
const nextTestimonial = document.getElementById("nextTestimonial");
const prevTestimonial = document.getElementById("prevTestimonial");

let currentTestimonial = 0;

function showTestimonial(index) {
    testimonials.forEach(item => {
        item.classList.remove("active");
    });

    testimonials[index].classList.add("active");
}

if (testimonials.length > 0 && nextTestimonial && prevTestimonial) {

    nextTestimonial.addEventListener("click", function() {
        currentTestimonial =
            (currentTestimonial + 1) % testimonials.length;

        showTestimonial(currentTestimonial);
    });

    prevTestimonial.addEventListener("click", function() {
        currentTestimonial =
            (currentTestimonial - 1 + testimonials.length) % testimonials.length;

        showTestimonial(currentTestimonial);
    });
}

// NEWSLETTER SIGNUP

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("newsletterEmail").value;

        document.getElementById("newsletterMessage").textContent =
            "Thank you for subscribing!";

        newsletterForm.reset();
    });
}
