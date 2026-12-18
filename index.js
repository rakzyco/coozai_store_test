// PRODUCT ADD
const product = [
    {
        id: 1,
        like: false,
        sale: 30,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",

        category: "គ្រឿងអេលិចត្រូនិក",
        title: "កាសស្តាប់ត្រចៀក NOVA Pro X",
        rating: 4.9,
        price: 199.00,
        qty: 1,
        recommand: "best"
    },
    {
        id: 2,
        like: false,
        sale: 35,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85",

        category: "សម្លៀកបំពាក់",
        title: "កាសស្តាប់ត្រចៀក NOVA Pro X",
        rating: 4.5,
        price: 199.00,
        qty: 1,
        recommand: "normal"
    },
    {
        id: 3,
        like: false,
        sale: "sale",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",

        title: "កាសស្តាប់ត្រចៀក NOVA Pro X",
        category: "ស្បែកជើង",
        rating: 4.1,
        price: 199.00,
        
        qty: 1,
        variant: {color1: "white", color2:"black", color3: "black&white"},
        recommand: "normal"
    },
    {
        id: 4,
        like: false,
        sale: 10,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",

        category: "គ្រឿងអេលិចត្រូនិក",
        title: "កាសស្តាប់ត្រចៀក NOVA Pro X",
        rating: 3.9,
        price: 199,

        qty: 1,
        recommand: "normal"
    },
    {
        id: 5,
        like: false,
        sale: 35,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85",

        category: "សម្លៀកបំពាក់",
        title: "កាសស្តាប់ត្រចៀក NOVA Pro X",
        rating: 4.5,
        price: 199.00,
        qty: 1,
        recommand: "normal"
    },
    {
        id: 6,
        like: false,
        sale: "sale",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",

        title: "កាសស្តាប់ត្រចៀក NOVA Pro X",
        category: "ស្បែកជើង",
        rating: 2.2,
        price: 199.00,
        qty: 1,
        recommand: "normal"
    }
];

const promoteCODE = {
    COOZAI10: 10,
    COOZAI: 0.85,
    WELCOME: 0.25
};

let wlist = [];
// CARD
const productContent = document.querySelector(".product-grid");
const btnCatego = document.querySelector(".tab-btn");

// Hero
const promoteDesHero = document.querySelector(".promoHero");
const cardHero = document.querySelector(".hero-visual");

const footerCopyright = document.querySelector(".copyright");

const codePromote = Object.keys(promoteCODE)[0];
const promoteVal = Object.values(promoteCODE)[0];

const productRecommand = product.find(item => item.recommand === "best") || product[0];
const priceDiscHero = productRecommand.price - (productRecommand.price * productRecommand.sale / 100);

function addProduct(data) {
    if (!productContent) return;

    promoteDesHero.innerHTML = `${codePromote}`;
    footerCopyright.innerHTML = `© 2026 COOZAI STORE ភ្នំពេញ • រក្សាសិទ្ធិគ្រប់យ៉ាង។ ប្រើកូដ <span>${codePromote}</span> បញ្ចុះតម្លៃ ${promoteVal}%។`;
    
    cardHero.innerHTML = `
        <div class="hero-card-3d card-3d">
            <div class="top-badge">
                <div class="card-meta">
                    <span class="badge-promo">
                        FLAGSHIP • -${productRecommand.sale}%
                    </span>
                    <span class="product-rating">
                        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <g fill="none">
                                <path fill="currentColor" d="M9.33 6.26C10.5 3.97 11.08 2.83 12 2.83s1.5 1.14 2.67 3.43l.23.45c.34.67.51 1 .8 1.22c.3.2.67.27 1.4.38l.5.08c2.55.4 3.82.61 4.1 1.48c.28.88-.62 1.79-2.44 3.6l-.36.37c-.53.53-.8.8-.9 1.13c-.12.34-.06.71.06 1.45l.08.5c.4 2.55.6 3.82-.14 4.36c-.75.54-1.9-.05-4.19-1.21l-.45-.23c-.67-.34-1-.51-1.36-.51s-.7.17-1.36.5l-.45.24c-2.3 1.16-3.44 1.75-4.19 1.2c-.74-.53-.54-1.8-.14-4.34l.08-.5c.12-.75.18-1.12.07-1.46c-.12-.34-.38-.6-.9-1.13l-.37-.36c-1.82-1.82-2.72-2.73-2.44-3.6s1.55-1.08 4.1-1.5l.5-.08c.73-.11 1.1-.17 1.4-.38c.29-.22.46-.55.8-1.22z" />
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m6.73 8.08l-.88.14c-2.54.4-3.8.6-4.09 1.48c-.28.87.62 1.78 2.44 3.6l.63.63c.53.53.79.79.9 1.13s.05.71-.06 1.45l-.14.88c-.4 2.54-.6 3.8.14 4.35s1.9-.05 4.18-1.21l.79-.4c.67-.34 1-.51 1.36-.51s.7.17 1.36.5l.79.4c2.29 1.17 3.44 1.76 4.18 1.22s.54-1.81.14-4.35l-.14-.88c-.11-.74-.17-1.1-.06-1.45s.37-.6.9-1.13l.63-.63c1.81-1.82 2.72-2.73 2.44-3.6s-1.55-1.08-4.1-1.48l-.87-.14c-.73-.12-1.1-.18-1.4-.39c-.29-.2-.46-.54-.8-1.2l-.4-.8C13.5 3.4 12.92 2.26 12 2.26S10.5 3.4 9.33 5.69l-.4.8c-.34.66-.51 1-.8 1.2c-.3.21-.67.27-1.4.39" />
                            </g>
                        </svg>
                        ${productRecommand.rating} (240)
                    </span>
                </div>
            </div>
            
            <div class="spec-divider">
                <img src="${productRecommand.image}" alt="${productRecommand.title}" class="hero-img" width="400">
                
                <div class="product-specs">
                    <span class="spec-tag"><span>ANC</span> បំបាត់សំឡេងរំខាន</span>
                    <span class="spec-tag"><span>48h</span> Battery</span>
                </div>
            </div>
            
            <div class="card-info">
                <p class="card-subt">${productRecommand.category}</p>
                <p class="card-title">${productRecommand.title}</p>
                <p class="price">$${productRecommand.sale > 2 ? (Math.round(priceDiscHero).toFixed(2)) : Number(product[0].price).toFixed(2)} <span class="discount"> ${product[0].sale > 2 ? "$" + Number(product[0].price).toFixed(2) : ""}  </span></p>
            </div>
            <div class="add-to-cart">
                <button class="add-cart btn-add-cart" data-id="${productRecommand.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                </button>
            </div>
        </div>
    `;
    productContent.innerHTML = data.map(card => {
        
        const priceDiscount = card.price - (card.price * card.sale / 100);
        const newORsale = (card.sale > 2 ? card.sale + "%" : card.sale === "new" ? "NEW" : "SALE") ;
        
        
        return `
            <article class="product-card card-3d">
                <div class="card-media">
                    <span class="product-badge ${card.sale > 1 ? "" : "new"}">${newORsale}</span>
                    <button class="product-wishlist btn-add-wl ${ card.like === true ? "active" : ""}" data-id="${card.id}">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart preview-icon"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>
                    </button>
                    <img src="${card.image}" alt="${card.title}" class="product-img">
                    <button class="btn-quick-view">view details</button>
                </div>
                <div class="card-body">
                    <!-- CATEGORY PRODUCT -->
                    <span class="product-category">
                        <!-- CATEGORY Change -->
                        ${card.category}
                    </span>
                    <!-- TITLE PRODUCT -->
                    <h3 class="product-title">
                        <!-- TITLE Change -->
                        ${card.title}
                    </h3>
                    <!-- RATING PRODUCT -->
                    <div class="product-rating">
                        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <g fill="none">
                                <path fill="currentColor" d="M9.33 6.26C10.5 3.97 11.08 2.83 12 2.83s1.5 1.14 2.67 3.43l.23.45c.34.67.51 1 .8 1.22c.3.2.67.27 1.4.38l.5.08c2.55.4 3.82.61 4.1 1.48c.28.88-.62 1.79-2.44 3.6l-.36.37c-.53.53-.8.8-.9 1.13c-.12.34-.06.71.06 1.45l.08.5c.4 2.55.6 3.82-.14 4.36c-.75.54-1.9-.05-4.19-1.21l-.45-.23c-.67-.34-1-.51-1.36-.51s-.7.17-1.36.5l-.45.24c-2.3 1.16-3.44 1.75-4.19 1.2c-.74-.53-.54-1.8-.14-4.34l.08-.5c.12-.75.18-1.12.07-1.46c-.12-.34-.38-.6-.9-1.13l-.37-.36c-1.82-1.82-2.72-2.73-2.44-3.6s1.55-1.08 4.1-1.5l.5-.08c.73-.11 1.1-.17 1.4-.38c.29-.22.46-.55.8-1.22z" />
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m6.73 8.08l-.88.14c-2.54.4-3.8.6-4.09 1.48c-.28.87.62 1.78 2.44 3.6l.63.63c.53.53.79.79.9 1.13s.05.71-.06 1.45l-.14.88c-.4 2.54-.6 3.8.14 4.35s1.9-.05 4.18-1.21l.79-.4c.67-.34 1-.51 1.36-.51s.7.17 1.36.5l.79.4c2.29 1.17 3.44 1.76 4.18 1.22s.54-1.81.14-4.35l-.14-.88c-.11-.74-.17-1.1-.06-1.45s.37-.6.9-1.13l.63-.63c1.81-1.82 2.72-2.73 2.44-3.6s-1.55-1.08-4.1-1.48l-.87-.14c-.73-.12-1.1-.18-1.4-.39c-.29-.2-.46-.54-.8-1.2l-.4-.8C13.5 3.4 12.92 2.26 12 2.26S10.5 3.4 9.33 5.69l-.4.8c-.34.66-.51 1-.8 1.2c-.3.21-.67.27-1.4.39" />
                            </g>
                        </svg>
                        <!-- RATING Change -->
                        ${card.rating}
                        <!-- RATING NUMBER -->
                    </div>
                    <!-- ====[ FOOTER CART ]==== -->
                    <div class="cart-footer">
                        <span class="product-price">
                            <!-- PRICE Change -->
                            $${card.sale > 2 ? (Math.round(priceDiscount).toFixed(2)) : Number(card.price).toFixed(2)} 
                            <span class="discount">
                                <!-- PRICE DISCOUNT Change -->
                                ${card.sale > 2 ? "$" + Number(card.price).toFixed(2) : ""} 
                            </span>
                        </span>
                        <button class="btn-add-cart" data-id="${card.id}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart-plus preview-icon"><path d="M16 5h6"/><path d="M19 2v6"/><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.564 5H12"/><path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.172-1.041"/><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/></svg> 
                            ដាក់ចូលកន្ត្រក
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
    initCart3D()
};

if (!product || product.length === 0){
    productContent.innerHTML = `
        <div class="wait-product">
            <p>wait for product restock.!!</p>
        </div>
        `;
}else if (product.length >= 1){
    addProduct(product);
};

// ////////////////////////////////////////////////////////////////////////////////////////////////////////
// ////////////////////////////////////////////////////////////////////////////////////////////////////////


// ========================================================================================================
// WISHLIST
// ========================================================================================================

const btnWL = document.querySelector(".btn-wishList")
const badgeWL = document.querySelector(".btn-wishList .badge-count")
function updateCount() {
    const countWL = product.filter(card => card.like === true).length;
    if (countWL > 0) {
        badgeWL.classList.add("active");
    } else {
        badgeWL.classList.remove("active");
    }
    badgeWL.textContent = `${countWL}`;
}
productContent?.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-add-wl");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const item = product.find(card => card.id === id);

    if (!item) return;

    item.like = !item.like;
    btn.classList.toggle("active", item.like);

    updateCount();
    if (btnWL.classList.contains("active")) {
        const wlists = product.filter(card => card.like === true);
        addProduct(wlists);
    }
});

function toggleWishlist() {
    const isActive = btnWL.classList.toggle("active");
    if (isActive) {
        const wlists = product.filter(card => card.like === true);
        addProduct(wlists);
    } else {
        addProduct(product);
    }
}
btnWL.addEventListener("click", toggleWishlist);




// ========================================================================================================
// FILTER & SHOT SELECT
// ========================================================================================================



const tabBtn = document.querySelectorAll(".tab-btn");
const sortText = document.querySelector(".sort-item"); 
const sortSelect = document.querySelector(".shot-select");

let currentALL = "all";
let currentSort = "featured";
function getFinalPrice(item) {
    const sale = Number(item.sale) || 0; // ការពារករណីផលិតផលខ្លះគ្មាន sale ឬជា null/undefined
    return item.price - (item.price * sale / 100);
}

function updateView() {
    let result = currentALL === "all" 
        ? [...product] 
        : product.filter(card => card.category === currentALL);

    switch (currentSort) {
        case "price-asc":
            result.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
            break;
        case "price-desc":
            result.sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
            break;
        case "rating-desc":
            result.sort((a, b) => b.rating - a.rating);
            break;
        case "featured":
            default:
        break;
    }
    addProduct(result);
    sortText.innerHTML =`បង្ហាញ ${result.length} ផលិតផល`;
}
sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    updateView();
})


tabBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        if (!btn) return;
        currentALL = btn.dataset.category;

        updateView();
        tabBtn.forEach(item => item.classList.remove("active"));
        btn.classList.add("active");
    });
});

sortText.innerHTML =`បង្ហាញ ${product.length} ផលិតផល`;

// ========================================================================================================
// DRAWER OR ADD OR CART
// =========================================================================================================


// TO CART
const btnCart = document.querySelector(".btn-cart");
const btnAddCart = document.querySelectorAll(".btn-add-cart");

const drawer = document.querySelector(".cart-drawer");
const drawerLeave = document.querySelector(".leave-drawer");
const backDrop = document.querySelector(".overlay-backdrop");

const badgeCount = document.querySelectorAll(".btn-cart .badge-count");
const shippingProgress = document.querySelector(".shipping-progress");
const cartList = document.querySelector(".cart-item-list");

const shippingMss = document.querySelector(".shipping-message");
const progressFill = document.querySelector(".progress-fill");

const promoForm = document.querySelector(".promo-box");
const promoInput = document.querySelector("#promoCode");
const promoBtn = document.querySelector(".promo-box button");

const summaryValue = document.querySelectorAll(".summary-value");
const subTotalEl = summaryValue[0];
const shippingEl = summaryValue[1];
const totalPriceEl = document.querySelector(".total-price");

const checkoutBtn = document.querySelector(".btn-checkout");
const checkoutAlert = document.querySelector(".checkout");
const checkoutIcon = document.querySelector(".checkout div");
const checkoutText = document.querySelector(".checkout p");

// ===[ Set State and Value ]===
let cart = [];
let promoDiscount = 0;

const shippingTarget = 150;
const shipping_FEE = 5;

// FUNCTION DRAWER
function getFinalPrice(item) {
    if (typeof item.sale === "number" && item.sale > 0) {
        return Math.round(item.price - (item.price * item.sale) / 100);
    }
    return Number(item.price);
};
function getVariantText(item) {
    if (!item.variant) return "ស្តងដារ";
    if (typeof item.variant === "object") {
        return Object.values(item.variant)[0];
    }
    return item.variant;
};

// ===[ Add Logic / Change Num / Remove Item ]===
// For Add Button
function handleAddToCart(productId) {
    const found = product.find(p => p.id === productId);
    if (!found) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    }else {
        cart.push({
            ...found,
            finalPrice: getFinalPrice(found),
            selectedVariant: getVariantText(found),
            qty: 1
        });
    }
    renderCart();
};

function updateItemQty(productId, change) {
    const item = cart.find(p => p.id === productId);
    if (!item) return;

    item.qty += change;

    // item -1 or 0 remove item in cart
    if (item.qty <= 0) {
        cart = cart.filter(p => p.id !== productId);
    }
    renderCart();
}

// For Remove Button
function removeItem(productId) {
    cart = cart.filter(p => p.id !== productId);
    renderCart();
};

function renderCart() {
    if (!cartList) return;
    if (cart.length === 0) {
        cartList.innerHTML = `<p class="empty-cart-msg" style="text-align:center; padding: 2rem 0; opacity: 0.7;">មិនទាន់មានទំនិញក្នុងកន្ត្រកទេ</p>`;
    } else {
        cartList.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="card-gp">
                    <div class="cart-img">
                    <img src="${item.image}" alt="${item.title}">
                    </div>
                    <div class="cart-item-info">
                        <p class="cart-item-title">${item.title}</p>
                        <p class="cart-item-variant">${item.selectedVariant}</p>
                        <span class="cart-item-price">$${(item.finalPrice * item.qty).toFixed(2)}</span>
                    </div>
                </div>
                <div class="btn-gp">
                    <!-- REMOVE BUTTON -->
                    <button class="btn-remove-item" data-id="${item.id}" type="button">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                    <!-- QTY BUTTON -->
                    <div class="cart-qty-controls">
                        <button class="btn-qty-dec" data-id="${item.id}" type="button">-</button>
                        <span class="cart-item-qty">${item.qty}</span>
                        <button class="btn-qty-inc" data-id="${item.id}" type="button">+</button>
                    </div>
                </div>
            </div>
        `).join("");
    }
    updateCartSummary();
};

function updateCartSummary() {
    
    // គណនាចំនួនសរុប និងតម្លៃសរុបរង
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.finalPrice * item.qty), 0);
    // Update Badge
    badgeCount.forEach(badge => {
        badge.textContent = totalQty;
    });

    // Update Shipping Progress Bar
    const remaining = Math.max(0, shippingTarget - subtotal);
    const percent = Math.min(100, (subtotal / shippingTarget) * 100);
    if (percent <= 0) {
        shippingProgress.style.display = "none";
        btnCart.classList.remove("add-active");
        checkoutBtn.classList.remove("contnu");
    }else {
        shippingProgress.style.display ="block";
        btnCart.classList.add("add-active");
        checkoutBtn.classList.add("contnu");
    }
    if (progressFill) {
        progressFill.style.width = `${percent}%`;
    }
    if (shippingMss) {
        if (subtotal >= shippingTarget) {
            shippingMss.innerHTML = `អ្នកទទួលបាន Free Shipping ហើយ!`;
            shippingMss.style.color = "var(--accent-true)"
        }else {
            shippingMss.innerHTML = `នៅខ្វះ <span>$${remaining.toFixed(2)}</span> ដើម្បីទទួលបាន Free Shipping`;
            shippingMss.style.color = "var(--logo-span-color)"
        }
    }

    // Delevery and Promo
    const shipping = (subtotal === 0 || subtotal >= shippingTarget) ? 0 : shipping_FEE;
    const discountAmount = (subtotal * promoDiscount) / 100;
    const grandTotal = Math.max(0,  subtotal - discountAmount + shipping);

    // Result in Footer
    if (subTotalEl) subTotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 && subtotal > 0 ? "Free" : `$${shipping.toFixed(2)}`;
    if (totalPriceEl) {
        totalPriceEl.innerHTML = promoDiscount > 0
        ? `$${grandTotal.toFixed(2)} <span style="font-size: 13px; color: var(--logo-span-color);">-${promoDiscount}%</span>`
        : `$${grandTotal.toFixed(2)}`;
    }
};

let msgTime;
function showCheckout(icon, text, isError = true) {
    if (!checkoutText) return;
    
    checkoutText.textContent = text;
    checkoutIcon.innerHTML = icon;
    checkoutAlert.classList.add("check-active");
    checkoutIcon.classList.toggle("false", isError);

    clearTimeout(msgTime);
    msgTime = setTimeout(() => {
        checkoutAlert.classList.remove("check-active");
        checkoutText.textContent = "";
    }, 3000);
}
function handleCheckout() {
    if (cart.length === 0) {
        showCheckout(
            `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
            "សូមដាក់ទំនិញចូលកន្ត្រកសិន!",
            true
        );
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.finalPrice * item.qty), 0);
    const shipping = subtotal >= shippingTarget ? 0 : shipping_FEE;
    const discountAmount = (subtotal * promoDiscount) / 100;
    const grandTotal = Math.max(0, subtotal - discountAmount + shipping);

    const orderData = {
        items: cart,
        subtotal,
        discountPercent: promoDiscount,
        shipping,
        grandTotal
    };

    console.log("data of item", orderData);
    showCheckout(
        `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg>`,
        "ការបញ្ជាទិញជោគជ័យ! អរគុណសម្រាប់ការគាំទ្រ",
        false
    );

    cart = [];
    promoDiscount = 0;
    if (promoInput) {
        promoInput.value = "";
        promoInput.style.borderColor = "",
        promoInput.style.outlineColor = ""
    };

    renderCart();
};

function initCart() {
    const closeDrawer = () => {
        drawer?.classList.remove("open");
        backDrop?.classList.remove("open-cart");
    }
    // OPEN CART
    btnCart?.addEventListener("click", () => {
        drawer?.classList.toggle("open");
        backDrop?.classList.toggle("open-cart");
    });
    drawerLeave?.addEventListener("click", closeDrawer);
    backDrop?.addEventListener("click", closeDrawer);

    // Click For Add Product To Cart
    document.addEventListener("click", (e) => {
        const btn = e.target.closest(".btn-add-cart");
        if (!btn) return;
        const id = Number(btn.dataset.id);
        if (!id) return;
        handleAddToCart(id);
    });

    // Click +, -, Remove in Cart Drawer
    cartList?.addEventListener("click", (e) => {
        const removeBtn = e.target.closest(".btn-remove-item");
        const incBtn = e.target.closest(".btn-qty-inc");
        const decBtn = e.target.closest(".btn-qty-dec");

        if (removeBtn) removeItem(Number(removeBtn.dataset.id));
        if (incBtn) updateItemQty(Number(incBtn.dataset.id), 1);
        if (decBtn) updateItemQty(Number(decBtn.dataset.id), -1);
    });

    // use Promo Code
    const applyPromo = (e) => {
        e.preventDefault();
        const code = promoInput?.value.trim().toUpperCase();
        
        if (promoteCODE[code]) {
            promoDiscount = promoteCODE[code];
            promoInput.style.borderColor = "var(--accent-true)";
            promoInput.style.outlineColor = "var(--accent-true)";
        } else {
            promoDiscount = 0;
            promoInput.style.borderColor = "var(--accent)";
            promoInput.style.outlineColor = "var(--accent)";
        }
        updateCartSummary();
    };

    promoBtn?.addEventListener("click", applyPromo);
    promoForm?.addEventListener("submit", applyPromo);

    

    renderCart()
};

checkoutBtn.addEventListener("click", handleCheckout);
initCart()

// ========================================================================================================
// CARD 3D
// ========================================================================================================

function initCart3D() {

    const cardEvent = document.querySelectorAll(".card-3d");
    
    cardEvent.forEach(item => {
    
        let currentX = 0, currentY = 0;
        let targetX = 0, targetY = 0;
        let refId = null;
    
        function stap() {
            currentX += (targetX - currentX) * 0.12;
            currentY += (targetY - currentY) * 0.12;
            item.style.transform = `rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;
    
            if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01){
                refId = requestAnimationFrame(stap);
            }else {
                item.style.transform = `rotateX(${targetX}deg) rotateY(${targetY}deg)`;
                refId = null;
            };
        };
        function startLoop() {
            if (!refId) refId = requestAnimationFrame(stap);
        };
        item.addEventListener("mousemove", (c) => {
            const rect = item.getBoundingClientRect();
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            targetX = (centerY - (c.clientY - rect.top)) / 15;
            targetY = ((c.clientX - rect.left) - centerX) / 15;
            startLoop();
        });
        item.addEventListener("mouseleave", () => {
            targetX = 0;
            targetY = 0;
            startLoop();
        });
    });
};


// ========================================================================================================
// THEME TOGGLE
// ========================================================================================================

const themeBtn = document.querySelector(".btn-theme-toggle");
const darkIcon = document.querySelector(".icon-dark");
const lightIcon = document.querySelector(".icon-light");

let themeSave = localStorage.getItem("light");

const enableTheme = () => {
    document.documentElement.classList.add("light");
    localStorage.setItem("light", "active");
};
const desableTheme = () => {
    document.documentElement.classList.remove("light");
    localStorage.setItem("light", null);
};

if (themeSave === "active") enableTheme();

themeBtn.addEventListener("click", () => {
    themeSave = localStorage.getItem("light");
    themeSave != "active" ? enableTheme() : desableTheme();
});
function themeToggle() { 
    themeSave = localStorage.getItem("light");
    themeSave != "active" ? enableTheme() : desableTheme();
}



// KEYDOWN
document.addEventListener("keydown", (e) => {
    // ការពារកុំឱ្យដើរពេលកំពុងវាយអក្សរក្នុងប្រអប់ search/input
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    if (e.key.toLowerCase() === "e") {
        toggleWishlist();
    } else if (e.key === "Escape" && btnWL.classList.contains("active")) {
        btnWL.classList.remove("active");
        addProduct(product);
    }else if (e.key.toLowerCase() === "t") {
        themeToggle();
    }else if (e.key.toLowerCase() === "f") {    
        drawer?.classList.toggle("open");
        backDrop?.classList.toggle("open-cart");
    }
});

// ==========================================================================================
// Button Link
// ==========================================================================================
const btnToBuy = document.querySelector(".btn-to-buy");

btnToBuy.addEventListener("click", () => {
    window.location.href = "#product";
})

const ua = navigator.userAgent;
const linkCSS = document.getElementById("ios")

// ឆែក iOS (រួមទាំង iPadOS ជំនាន់ថ្មីដែលបន្លំខ្លួនជា Mac)
const isIOS = /iPad|iPhone|iPod/.test(ua) || 
              (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

// ឆែក Android
const isAndroid = /android/i.test(ua);

if (isIOS) {
    linkCSS.href = "ios.css";
} else if (isAndroid) {
    linkCSS.href = "index.css";
}