document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });
    }

    const year = document.getElementById("currentYear");
    if (year) year.textContent = new Date().getFullYear();

    const search = document.getElementById("courseSearch");
    const cards = document.querySelectorAll(".searchable-course");
    const resultsCount = document.getElementById("resultsCount");

    if (search) {
        search.addEventListener("input", () => {
            const query = search.value.trim().toLowerCase();
            let visible = 0;
            cards.forEach(card => {
                const matches = card.textContent.toLowerCase().includes(query);
                card.hidden = !matches;
                if (matches) visible++;
            });
            if (resultsCount) resultsCount.textContent = `${visible} course${visible === 1 ? "" : "s"} shown`;
        });
    }

    // Frontend-only placeholders. Real authentication will be implemented in Spring Boot.
    ["loginForm", "registerForm"].forEach(formId => {
        const form = document.getElementById(formId);
        if (!form) return;
        form.addEventListener("submit", event => {
            event.preventDefault();
            const message = document.getElementById("formMessage");
            if (message) {
                message.textContent = "This is a UI preview. Secure account functionality will be connected during backend development.";
            }
        });
    });
});
