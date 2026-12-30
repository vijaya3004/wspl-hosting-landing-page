
const STARTER_PRICE = 299;
const BUSINESS_PRICE = 499;
const PRO_PRICE = 899;


// 1. Monthly total
function monthlyTotal(price, months) {
    return price * months;
}


// 2. Yearly total with 20% default discount
function yearlyTotal(price, discountPercent = 20) {
    const total = monthlyTotal(price, 12);
    const discount = total * discountPercent / 100;

    return total - discount;
}


// 3. Format amount in Indian Rupees
function formatRupees(amount) {
    return "₹" + Math.round(amount).toLocaleString("en-IN");
}


// 4. Compare all hosting plans
(function () {

    const plans = [
        { name: "Starter", price: STARTER_PRICE },
        { name: "Business", price: BUSINESS_PRICE },
        { name: "Pro", price: PRO_PRICE }
    ];

    const comparison = plans.map(function (plan) {
        return {
            Plan: plan.name,
            Monthly: formatRupees(monthlyTotal(plan.price, 1)),
            "6 Months": formatRupees(monthlyTotal(plan.price, 6)),
            Yearly: formatRupees(yearlyTotal(plan.price))
        };
    });

    console.log("WSPL Hosting - Billing Comparison");
    console.table(comparison);

})();


// 5. Existing website cost calculator
function calculateCost() {

    const rawPrice = document.getElementById("planPrice").value;
    const rawMonths = document.getElementById("months").value;
    const rawServers = document.getElementById("servers").value;

    const price = Number(rawPrice);
    const months = Number(rawMonths);
    const servers = Number(rawServers);

    console.log("Before conversion:", typeof rawPrice, typeof rawMonths, typeof rawServers);
    console.log("After conversion:", typeof price, typeof months, typeof servers);

    if (
        rawPrice === "" || rawMonths === "" || rawServers === "" ||
        !Number.isFinite(price) ||
        !Number.isFinite(months) ||
        !Number.isFinite(servers) ||
        price <= 0 || months <= 0 || servers <= 0
    ) {
        alert("Please enter valid positive values.");
        return;
    }

    const subtotal = price * months * servers;
    const gst = subtotal * 0.18;
    const grandTotal = subtotal + gst;

    document.getElementById("subtotal").textContent = formatRupees(subtotal);
    document.getElementById("gst").textContent = formatRupees(gst);
    document.getElementById("grandTotal").textContent = formatRupees(grandTotal);

    document.getElementById("calcResult").style.display = "block";
}

/* =================================
   DAY 9 - PRICING TOGGLE
================================= */

// Select HTML elements
const monthlyBtn = document.querySelector("#monthlyBtn");
const yearlyBtn = document.querySelector("#yearlyBtn");

const pricingCards = document.querySelectorAll(".pricing-card");

const promoCode = document.querySelector("#promoCode");
const promoPlan = document.querySelector("#promoPlan");
const applyPromo = document.querySelector("#applyPromo");
const promoMessage = document.querySelector("#promoMessage");

// Billing status
let isYearly = false;

// Store plan prices
const planPrices = {
    starter: STARTER_PRICE,
    business: BUSINESS_PRICE,
    pro: PRO_PRICE
};

// Update all three plan prices
function updatePricing() {

    pricingCards.forEach(function (card) {

        const plan = card.dataset.plan;
        const priceElement = card.querySelector(".plan-price");
        const periodElement = card.querySelector(".billing-period");

        let price;

        if (isYearly === true) {
            price = yearlyTotal(planPrices[plan]);
            periodElement.textContent = "/year";
        } else {
            price = monthlyTotal(planPrices[plan], 1);
            periodElement.textContent = "/month";
        }

        priceElement.textContent = formatRupees(price);

    });

    // Highlight active billing option using classList
    monthlyBtn.classList.toggle("bg-teal-600", !isYearly);
monthlyBtn.classList.toggle("text-white", !isYearly);
monthlyBtn.classList.toggle("bg-white", isYearly);
monthlyBtn.classList.toggle("text-teal-700", isYearly);

yearlyBtn.classList.toggle("bg-teal-600", isYearly);
yearlyBtn.classList.toggle("text-white", isYearly);
yearlyBtn.classList.toggle("bg-white", !isYearly);
yearlyBtn.classList.toggle("text-teal-700", !isYearly);

    // Clear previous promo message
    promoMessage.textContent = "";
}

// Monthly button
monthlyBtn.addEventListener("click", function () {

    isYearly = false;

    updatePricing();

});

// Yearly button
yearlyBtn.addEventListener("click", function () {

    isYearly = true;

    updatePricing();

});

// Apply promo code
applyPromo.addEventListener("click", function () {

    const code = promoCode.value.trim().toUpperCase();
    const selectedPlan = promoPlan.value;

    // Check whether the promo code is correct
    if (code !== "WSPL10") {

        promoMessage.textContent =
            "Invalid promo code. Please enter WSPL10.";

        return;
    }

    // Check yearly billing
    if (isYearly !== true) {

        promoMessage.textContent =
            "WSPL10 is available only with yearly billing. Please select Yearly.";

        return;
    }

    // Check eligible plans
    if (selectedPlan !== "business" && selectedPlan !== "pro") {

        promoMessage.textContent =
            "WSPL10 is valid only for Business or Pro plans.";

        return;
    }

    // Calculate 10% additional promo discount
    const originalPrice = yearlyTotal(planPrices[selectedPlan]);
    const discountedPrice = originalPrice * 0.90;

    // Update selected plan price
    pricingCards.forEach(function (card) {

        if (card.dataset.plan === selectedPlan) {

            card.querySelector(".plan-price").textContent =
                formatRupees(discountedPrice);

        }

    });

    promoMessage.textContent =
        "Success! WSPL10 applied. You saved 10% on your yearly plan.";

});

// Set initial pricing
updatePricing();

/* =================================
   DAY 10 - CONTACT SALES FORM
================================= */

const contactForm = document.querySelector("#contactForm");

const contactFields = [
    "name",
    "company",
    "email",
    "phone",
    "plan",
    "message"
];

// Validate individual fields
function validateContactField(field) {

    const input = document.querySelector("#" + field);
    const error = document.querySelector("#" + field + "-error");

    const value = input.value.trim();

    let errorMessage = "";

    // Check empty fields
    if (value === "") {

        errorMessage = "This field is required.";

    }

    // Validate email
    else if (field === "email") {

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(value)) {
            errorMessage = "Please enter a valid email address.";
        }

    }

    // Validate 10-digit phone number
    else if (field === "phone") {

        if (!/^[0-9]{10}$/.test(value)) {
            errorMessage = "Phone number must contain exactly 10 digits.";
        }

    }

    // Display error
    error.textContent = errorMessage;

    // Highlight invalid field
    input.classList.toggle("border-red-500", errorMessage !== "");
input.classList.toggle("bg-red-50", errorMessage !== "");

    return errorMessage === "";
}


// Validate fields while the user types
contactFields.forEach(function (field) {

    const input = document.querySelector("#" + field);

    input.addEventListener("input", function () {

        validateContactField(field);

    });

    input.addEventListener("change", function () {

        validateContactField(field);

    });

});


// Handle form submission
contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let isValid = true;

    // Check all six fields
    contactFields.forEach(function (field) {

        const valid = validateContactField(field);

        if (!valid) {
            isValid = false;
        }

    });

    const status = document.querySelector("#status");

    if (isValid) {

        status.textContent =
            "Thank you! Your enquiry has been submitted successfully.";

        status.style.color = "green";

    } else {

        status.textContent = "";

    }

});
// Connect calculator button
document.getElementById("calculateButton")
    .addEventListener("click", calculateCost);