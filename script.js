
// =====================================
// PIXELPOND - ONLINE FISH SHOP
// CORRECTED JAVASCRIPT
// =====================================


// =====================================
// FISH PRODUCTS
// =====================================

const fishProducts = [
    {
        name: "Goldfish",
        price: 100,
        description: "Beautiful orange freshwater aquarium fish.",
        image: "images/Goldfish.jpg"
    },
    {
        name: "Betta Fish",
        price: 250,
        description: "Colorful freshwater fish with beautiful fins.",
        image: "images/Betta.jpg"
    },
    {
        name: "Guppy Fish",
        price: 50,
        description: "Small and colorful tropical freshwater fish.",
        image: "images/Guppy.jpg"
    },
    {
        name: "Clownfish",
        price: 450,
        description: "Bright orange and white marine aquarium fish.",
        image: "images/clownfish.jpg"
    },
    {
        name: "Koi Fish",
        price: 300,
        description: "Decorative fish commonly kept in ponds.",
        image: "images/koi.jpg"
    },
    {
        name: "Angelfish",
        price: 150,
        description: "Elegant freshwater aquarium fish.",
        image: "images/Angel.jpg"
    },
    {
        name: "Zebra Danio",
        price: 25,
        description: "Active freshwater fish with striped patterns.",
        image: "images/Zebradanio.jpg"
    },
    {
        name: "Corydoras",
        price: 100,
        description: "Peaceful bottom-dwelling aquarium fish.",
        image: "images/Corydoras.jpg"
    },
    {
        name: "Discus Fish",
        price: 800,
        description: "Beautiful colorful freshwater aquarium fish.",
        image: "images/Discus.jpg"
    },
    {
        name: "Flowerhorn",
        price: 600,
        description: "Distinctive ornamental freshwater fish.",
        image: "images/Flowerhorn.jpg"
    },
    {
        name: "Oscar Fish",
        price: 350,
        description: "Popular large freshwater aquarium fish.",
        image: "images/Oscar.jpg"
    },
    {
        name: "German Blue Ram",
        price: 250,
        description: "Small colorful freshwater aquarium fish.",
        image: "images/GermanBlueRam.jpg"
    }
];


// =====================================
// FISH MATERIALS
// =====================================

const materialProducts = [
    {
        name: "Aquarium Filter",
        price: 350,
        description: "Helps keep aquarium water clean.",
        image: "images/aquariumfilter.jpg"
    },
    {
        name: "Fish Food",
        price: 100,
        description: "Nutritious food for aquarium fish.",
        image: "images/fishfood.jpg"
    },
    {
        name: "Air Pump",
        price: 300,
        description: "Provides oxygen circulation in aquariums.",
        image: "images/airPump.jpg"
    },
    {
        name: "Aquarium Heater",
        price: 450,
        description: "Helps maintain aquarium water temperature.",
        image: "images/Heater.jpg"
    },
    {
        name: "Aquarium Gravel",
        price: 100,
        description: "Decorative gravel for aquarium floors.",
        image: "images/aquariumgrave.jpg"
    },
    {
        name: "Fish Tank",
        price: 750,
        description: "A home for your beautiful aquarium fish.",
        image: "images/aquariumtank.png"
    }
];


// =====================================
// HELPER FUNCTION
// =====================================

function formatPrice(price) {
    return Number(price).toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}


// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts(products, gridId) {

    const grid = document.getElementById(gridId);

    if (!grid) return;

    grid.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;

        image.addEventListener("error", function() {

            this.onerror = null;

            this.src =
                "https://placehold.co/500x300/e1eef0/073b50?text=Product+Image";

        });

        const info = document.createElement("div");
        info.className = "product-info";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("strong");
        price.className = "product-price";
        price.textContent = "₱" + formatPrice(product.price);

        const addButton = document.createElement("button");

        addButton.className = "add-btn";
        addButton.textContent = "🛒 Add to Cart";

        addButton.addEventListener("click", function() {
            addToCart(product.name, product.price);
        });

        info.appendChild(name);
        info.appendChild(description);
        info.appendChild(price);
        info.appendChild(addButton);

        card.appendChild(image);
        card.appendChild(info);

        grid.appendChild(card);

    });

}


// =====================================
// SHOPPING CART STORAGE
// =====================================

let cart = [];

try {

    const savedCart = JSON.parse(
        localStorage.getItem("pixelPondCart") || "[]"
    );

    if (Array.isArray(savedCart)) {

        cart = savedCart.filter(item =>
            item &&
            typeof item.name === "string" &&
            Number.isFinite(Number(item.price)) &&
            Number(item.price) >= 0 &&
            Number.isInteger(Number(item.quantity)) &&
            Number(item.quantity) > 0
        ).map(item => ({
            name: item.name,
            price: Number(item.price),
            quantity: Number(item.quantity)
        }));

    }

} catch (error) {

    console.error("Could not load shopping cart:", error);

    cart = [];

}


// =====================================
// SAVE CART
// =====================================

function saveCart() {

    try {

        localStorage.setItem(
            "pixelPondCart",
            JSON.stringify(cart)
        );

    } catch (error) {

        console.error("Could not save shopping cart:", error);

    }

}


// =====================================
// ADD TO CART
// =====================================

function addToCart(name, price) {

    price = Number(price);

    if (
        typeof name !== "string" ||
        !Number.isFinite(price) ||
        price < 0
    ) {
        return;
    }

    const existingItem = cart.find(
        item => item.name === name
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    alert(name + " added to your shopping cart!");

}


// =====================================
// UPDATE CART
// =====================================

function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const bottomCount = document.getElementById("bottom-cart-count");
    const totalElement = document.getElementById("total");

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

    });

    if (cartItems) {

        cartItems.innerHTML = "";

        if (cart.length === 0) {

            const emptyMessage = document.createElement("p");

            emptyMessage.className = "empty-cart";
            emptyMessage.textContent =
                "Your shopping cart is empty.";

            cartItems.appendChild(emptyMessage);

        } else {

            cart.forEach((item, index) => {

                const subtotal = item.price * item.quantity;

                const cartItem = document.createElement("div");
                cartItem.className = "cart-item";

                const info = document.createElement("div");
                info.className = "cart-item-info";

                const name = document.createElement("strong");
                name.textContent = item.name;

                const itemPrice = document.createElement("p");
                itemPrice.textContent =
                    "₱" + formatPrice(item.price) + " each";

                const subtotalText = document.createElement("p");
                subtotalText.textContent =
                    "Subtotal: ₱" + formatPrice(subtotal);

                const controls = document.createElement("div");
                controls.className = "quantity-controls";

                const decrease = document.createElement("button");
                decrease.textContent = "−";

                decrease.addEventListener("click", function() {
                    changeQuantity(index, -1);
                });

                const quantity = document.createElement("strong");
                quantity.textContent = item.quantity;

                const increase = document.createElement("button");
                increase.textContent = "+";

                increase.addEventListener("click", function() {
                    changeQuantity(index, 1);
                });

                controls.appendChild(decrease);
                controls.appendChild(quantity);
                controls.appendChild(increase);

                info.appendChild(name);
                info.appendChild(itemPrice);
                info.appendChild(subtotalText);
                info.appendChild(controls);

                const removeButton = document.createElement("button");

                removeButton.className = "remove-btn";
                removeButton.textContent = "Remove";

                removeButton.addEventListener("click", function() {
                    removeItem(index);
                });

                cartItem.appendChild(info);
                cartItem.appendChild(removeButton);

                cartItems.appendChild(cartItem);

            });

        }

    }

    if (cartCount) {
        cartCount.textContent = count;
    }

    if (bottomCount) {
        bottomCount.textContent = count;
    }

    if (totalElement) {

        totalElement.textContent =
            "Total: ₱" + formatPrice(total);

    }

    saveCart();

}


// =====================================
// CHANGE QUANTITY
// =====================================

function changeQuantity(index, amount) {

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}


// =====================================
// REMOVE ITEM
// =====================================

function removeItem(index) {

    if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= cart.length
    ) {
        return;
    }

    cart.splice(index, 1);

    updateCart();

}


// =====================================
// SHOW CART
// =====================================

function showCart() {

    const modal = document.getElementById("cart-modal");

    if (!modal) return;

    modal.style.display = "flex";

    updateCart();

}


// =====================================
// CLOSE CART
// =====================================

function closeCart() {

    const modal = document.getElementById("cart-modal");

    if (modal) {

        modal.style.display = "none";

    }

}


// =====================================
// CHECKOUT
// =====================================

function checkout() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;

    }

    const total = cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    const summary = cart.map(item =>

        item.name +
        " x " +
        item.quantity

    ).join("\n");

    const confirmation = confirm(

        "PIXELPOND ORDER SUMMARY\n\n" +
        summary +
        "\n\nTotal: ₱" +
        formatPrice(total) +
        "\n\nConfirm your order?"

    );

    if (!confirmation) return;

    alert(

        "Thank you for shopping at PixelPond!\n\n" +
        "Your demo order has been confirmed."

    );

    cart = [];

    updateCart();

    closeCart();

}


// =====================================
// SEARCH PRODUCTS
// =====================================

function searchProducts(inputId, gridId) {

    const input = document.getElementById(inputId);
    const grid = document.getElementById(gridId);

    if (!input || !grid) return;

    const searchValue = input.value.toLowerCase().trim();

    // Synchronize Home and Fish Shop search

    if (inputId === "home-search") {

        const fishSearch = document.getElementById("fish-search");

        if (fishSearch) {
            fishSearch.value = input.value;
        }

    }

    if (inputId === "fish-search") {

        const homeSearch = document.getElementById("home-search");

        if (homeSearch) {
            homeSearch.value = input.value;
        }

    }

    const products = grid.querySelectorAll(".product-card");

    const emptyId = gridId === "fish-grid"
        ? "fish-empty"
        : "material-empty";

    const emptyMessage = document.getElementById(emptyId);

    let found = 0;

    products.forEach(product => {

        const name = product.querySelector("h3")
            .textContent.toLowerCase();

        const description = product.querySelector(".product-info p")
            .textContent.toLowerCase();

        const matches =
            name.includes(searchValue) ||
            description.includes(searchValue);

        product.style.display = matches ? "" : "none";

        if (matches) {
            found++;
        }

    });

    if (emptyMessage) {

        emptyMessage.style.display =
            found === 0 ? "block" : "none";

    }

}


// =====================================
// PAGE NAVIGATION
// =====================================

function showPage(pageId, clickedButton = null) {

    const pages = document.querySelectorAll(".page");

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) {

        console.error("Page not found:", pageId);

        return;

    }

    // Hide all pages

    pages.forEach(page => {

        page.classList.remove("active");

    });

    // Show selected page

    selectedPage.classList.add("active");

    // Update navigation buttons

    document.querySelectorAll(
        ".top-navigation button, .bottom-nav-item"
    ).forEach(button => {

        button.classList.remove("active");

        const action = button.getAttribute("onclick") || "";

        if (action.includes("'" + pageId + "'")) {

            button.classList.add("active");

        }

    });

    if (clickedButton) {

        clickedButton.classList.add("active");

    }

    // Load profile information

    if (pageId === "profile") {

        loadProfile();

        loadProfilePhoto();

    }

    // Keep search results when opening Fish Shop

    if (pageId === "fish-shop") {

        const homeSearch = document.getElementById("home-search");
        const fishSearch = document.getElementById("fish-search");

        if (homeSearch && fishSearch && homeSearch.value) {

            fishSearch.value = homeSearch.value;

            searchProducts("fish-search", "fish-grid");

        }

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// PROFILE STORAGE
// =====================================

function loadProfile() {

    const nameInput = document.getElementById("profile-name");
    const emailInput = document.getElementById("profile-email");
    const phoneInput = document.getElementById("profile-phone");
    const addressInput = document.getElementById("profile-address");

    if (
        !nameInput ||
        !emailInput ||
        !phoneInput ||
        !addressInput
    ) {
        return;
    }

    let profile = {};

    try {

        profile = JSON.parse(
            localStorage.getItem("pixelPondProfile") || "{}"
        );

    } catch (error) {

        console.error("Could not load profile:", error);

    }

    nameInput.value = profile.name || "";
    emailInput.value = profile.email || "";
    phoneInput.value = profile.phone || "";
    addressInput.value = profile.address || "";

}


// =====================================
// SAVE PROFILE
// =====================================

function saveProfile(event) {

    event.preventDefault();

    const profile = {

        name: document.getElementById("profile-name").value.trim(),

        email: document.getElementById("profile-email").value.trim(),

        phone: document.getElementById("profile-phone").value.trim(),

        address: document.getElementById("profile-address").value.trim()

    };

    try {

        localStorage.setItem(
            "pixelPondProfile",
            JSON.stringify(profile)
        );

        alert("Your profile has been saved successfully!");

    } catch (error) {

        console.error("Could not save profile:", error);

        alert("Unable to save your profile. Please try again.");

    }

}


// =====================================
// PROFILE PHOTO UPLOAD
// =====================================

function previewProfilePhoto(event) {

    const file = event.currentTarget.files[0];

    if (!file) return;

    // Check image type

    if (!file.type.startsWith("image/")) {

        alert("Please select a valid image.");

        event.currentTarget.value = "";

        return;

    }

    // Limit image size to 1 MB

    if (file.size > 1024 * 1024) {

        alert("Please choose an image smaller than 1 MB.");

        event.currentTarget.value = "";

        return;

    }

    const reader = new FileReader();

    reader.onload = function() {

        const imageData = reader.result;

        try {

            localStorage.setItem(
                "pixelPondProfilePhoto",
                imageData
            );

            const preview = document.getElementById("profilePreview");

            if (preview) {

                preview.src = imageData;

            }

            alert("Profile photo updated successfully!");

        } catch (error) {

            console.error("Could not save profile photo:", error);

            alert(
                "Unable to save photo. Please try a smaller image."
            );

        }

    };

    reader.onerror = function() {

        alert("Could not read the selected image.");

    };

    reader.readAsDataURL(file);

}


// =====================================
// LOAD SAVED PROFILE PHOTO
// =====================================

function loadProfilePhoto() {

    const preview = document.getElementById("profilePreview");

    if (!preview) return;

    try {

        const savedPhoto = localStorage.getItem(
            "pixelPondProfilePhoto"
        );

        preview.src = savedPhoto ||
            "images/default-profile.png";

    } catch (error) {

        console.error("Could not load profile photo:", error);

    }

}


// =====================================
// REMOVE PROFILE PHOTO
// =====================================

function removeProfilePhoto() {

    try {

        localStorage.removeItem("pixelPondProfilePhoto");

        const preview = document.getElementById("profilePreview");

        if (preview) {

            preview.src = "images/default-profile.png";

        }

        const photoInput = document.getElementById("profilePhoto");

        if (photoInput) {

            photoInput.value = "";

        }

        alert("Profile photo removed.");

    } catch (error) {

        console.error("Could not remove profile photo:", error);

    }

}


// =====================================
// INITIALIZE PIXELPOND
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    // Display fish products

    displayProducts(fishProducts, "fish-grid");

    // Display fish materials

    displayProducts(materialProducts, "materials-grid");

    // Load profile information

    loadProfile();

    // Load profile photo

    loadProfilePhoto();

    // Update shopping cart

    updateCart();

    // Close cart when clicking outside

    const cartModal = document.getElementById("cart-modal");

    if (cartModal) {

        cartModal.addEventListener("click", function(event) {

            if (event.target === cartModal) {

                closeCart();

            }

        });

    }

});


// =====================================
// END OF PIXELPOND JAVASCRIPT
// =====================================
