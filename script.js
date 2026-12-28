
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
