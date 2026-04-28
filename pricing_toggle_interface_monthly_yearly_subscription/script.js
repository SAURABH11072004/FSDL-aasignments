function showMonthly() {
    document.getElementById("basicPrice").innerHTML = "₹199";
    document.getElementById("standardPrice").innerHTML = "₹499";
    document.getElementById("premiumPrice").innerHTML = "₹999";

    document.getElementById("basicDuration").innerHTML = "per month";
    document.getElementById("standardDuration").innerHTML = "per month";
    document.getElementById("premiumDuration").innerHTML = "per month";
}

function showYearly() {
    document.getElementById("basicPrice").innerHTML = "₹1999";
    document.getElementById("standardPrice").innerHTML = "₹4999";
    document.getElementById("premiumPrice").innerHTML = "₹9999";

    document.getElementById("basicDuration").innerHTML = "per year";
    document.getElementById("standardDuration").innerHTML = "per year";
    document.getElementById("premiumDuration").innerHTML = "per year";
}