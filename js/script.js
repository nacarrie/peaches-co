document.addEventListener("DOMContentLoaded", function () {

    // 1. Mobile navigation toggle
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }

    // 2. Automatic footer year
    const year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // 3. Shopping cart
    let cart = [];

    document.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", function () {
            const name = this.dataset.name;
            const price = Number(this.dataset.price);

            const existing = cart.find(item => item.name === name);

            if (existing) {
                existing.quantity++;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });
            }

            alert(name + " added to cart!");

            console.log("Shopping Cart:", cart);
        });
    });

    // 4. Product category filter
    const filterButtons = document.querySelectorAll(".filter-btn");
    const products = document.querySelectorAll("#productList .product");
    const noResults = document.getElementById("noResults");

    let activeFilter = "all";

    function filterProducts() {
        const search = document.getElementById("search");
        const searchValue = search ? search.value.toLowerCase() : "";
        let visible = 0;

        products.forEach(product => {
            const category = product.dataset.category;
            const name = product.dataset.name;

            const categoryMatch =
                activeFilter === "all" || category === activeFilter;

            const searchMatch = name.includes(searchValue);

            const show = categoryMatch && searchMatch;

            product.style.display = show ? "block" : "none";

            if (show) visible++;
        });

        if (noResults) {
            noResults.hidden = visible !== 0;
        }
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            activeFilter = this.dataset.filter;

            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            filterProducts();
        });
    });

    const searchInput = document.getElementById("search");

    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    // 5. Newsletter form validation
    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = document.getElementById("email");
            const message = document.getElementById("message");

            if (!email.checkValidity()) {
                message.textContent = "Please enter a valid email.";
                return;
            }

            message.textContent = "Thank you for subscribing!";
            newsletterForm.reset();
        });
    }

});