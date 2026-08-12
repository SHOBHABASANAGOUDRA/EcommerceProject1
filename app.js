let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==============================
// HOME PAGE
// ==============================

function showHome() {

    document.getElementById("app").innerHTML = `
        <section class="hero">
            <h1>Welcome to ShopZone 🛍️</h1>

            <p>
                Discover quality products at affordable prices.
            </p>

            <a href="#products" class="primary-btn">
                Shop Now
            </a>
        </section>
    `;
}


// ==============================
// PRODUCTS PAGE
// ==============================

function showProducts() {

    document.getElementById("app").innerHTML = `
        <section class="products-section">

            <h1>Our Products</h1>

            <div class="controls">

                <input
                    type="text"
                    id="search"
                    placeholder="Search products..."
                >

                <select id="category">

                    <option value="all">
                        All Categories
                    </option>

                    <option value="Electronics">
                        Electronics
                    </option>

                    <option value="Fashion">
                        Fashion
                    </option>

                    <option value="Home">
                        Home
                    </option>

                </select>

            </div>

            <div id="productGrid" class="product-grid"></div>

        </section>
    `;

    displayProducts(products);

    document
        .getElementById("search")
        .addEventListener("input", filterProducts);

    document
        .getElementById("category")
        .addEventListener("change", filterProducts);
}


// ==============================
// DISPLAY PRODUCTS
// ==============================

function displayProducts(list) {

    const grid = document.getElementById("productGrid");

    if (list.length === 0) {

        grid.innerHTML = `
            <div class="page">
                <h2>No products found</h2>
                <p>Try another search.</p>
            </div>
        `;

        return;
    }

    grid.innerHTML = list.map(product => `

        <div class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <div class="product-info">

                <span class="category">
                    ${product.category}
                </span>

                <h2>${product.name}</h2>

                <p>${product.description}</p>

                <h3>₹${product.price}</h3>

                <button
                    onclick="addToCart(${product.id})"
                    class="add-btn"
                >
                    Add to Cart
                </button>

            </div>

        </div>

    `).join("");
}


// ==============================
// SEARCH + FILTER
// ==============================

function filterProducts() {

    const searchText =
        document
            .getElementById("search")
            .value
            .toLowerCase();

    const category =
        document.getElementById("category").value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name
                .toLowerCase()
                .includes(searchText);

        const matchesCategory =
            category === "all" ||
            product.category === category;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}


// ==============================
// ADD TO CART
// ==============================

function addToCart(id) {

    const product =
        products.find(product => product.id === id);

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCart();

    alert(product.name + " added to cart!");
}


// ==============================
// SHOW CART
// ==============================

function showCart() {

    const app = document.getElementById("app");

    if (cart.length === 0) {

        app.innerHTML = `
            <section class="page">

                <h1>Your Cart 🛒</h1>

                <p>Your cart is currently empty.</p>

                <a href="#products" class="primary-btn">
                    Continue Shopping
                </a>

            </section>
        `;

        return;
    }

    let total = 0;

    cart.forEach(product => {
        total += product.price;
    });

    app.innerHTML = `

        <section class="page">

            <h1>Your Shopping Cart</h1>

            ${cart.map(product => `

                <div class="cart-item">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                    <div>
                        <h3>${product.name}</h3>
                        <p>₹${product.price}</p>
                    </div>

                </div>

            `).join("")}

            <h2>
                Total: ₹${total}
            </h2>

            <button
                onclick="clearCart()"
                class="remove-btn"
            >
                Clear Cart
            </button>

        </section>
    `;
}


// ==============================
// CLEAR CART
// ==============================

function clearCart() {

    cart = [];

    localStorage.removeItem("cart");

    updateCart();

    showCart();
}


// ==============================
// UPDATE CART COUNT
// ==============================

function updateCart() {

    document.getElementById("cartCount").textContent =
        cart.length;
}


// ==============================
// ROUTING
// ==============================

function router() {

    const page =
        window.location.hash || "#home";

    if (page === "#home") {

        showHome();

    }

    else if (page === "#products") {

        showProducts();

    }

    else if (page === "#about") {

        document.getElementById("app").innerHTML = `

            <section class="page">

                <h1>About ShopZone</h1>

                <p>
                    ShopZone is a modern e-commerce
                    product catalog created as a
                    full-stack web development project.
                </p>

            </section>
        `;

    }

    else if (page === "#cart") {

        showCart();

    }

    else {

        showHome();

    }
}


// ==============================
// NAVIGATION EVENTS
// ==============================

window.addEventListener("hashchange", router);


document
    .getElementById("cartBtn")
    .addEventListener("click", function () {

        window.location.hash = "#cart";

    });


// ==============================
// START APPLICATION
// ==============================

updateCart();

router();