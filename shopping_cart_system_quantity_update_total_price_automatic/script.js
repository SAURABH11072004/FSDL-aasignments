let prices = [500, 800, 1200];
let quantities = [1, 1, 1];

function changeQty(index, value) {

    quantities[index] = quantities[index] + value;

    if (quantities[index] < 1) {
        quantities[index] = 1;
    }

    document.getElementById("qty" + index).innerHTML = quantities[index];

    let subtotal = prices[index] * quantities[index];
    document.getElementById("sub" + index).innerHTML = "₹" + subtotal;

    updateGrandTotal();
}

function updateGrandTotal() {
    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        total += prices[i] * quantities[i];
    }

    document.getElementById("grandTotal").innerHTML = "Grand Total: ₹" + total;
}