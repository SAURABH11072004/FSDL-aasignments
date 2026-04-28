const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 2499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 3999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },
    {
        id: 3,
        name: "Gaming Mouse",
        price: 1499,
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7"
    },
    {
        id: 4,
        name: "Bluetooth Speaker",
        price: 1999,
        image: "https://images.unsplash.com/photo-1589003077984-894e133dabab"
    }
];

function displayProducts() {
    let output = "";

    products.forEach(function(product) {
        output += `
            <div class="col-md-3">
                <div class="card shadow-lg product-card">
                    <img src="${product.image}" class="card-img-top">
                    <div class="card-body text-center">
                        <h5>${product.name}</h5>
                        <p class="price">₹${product.price}</p>
                        <button class="btn btn-primary" onclick="buyProduct('${product.name}')">Buy Now</button>
                    </div>
                </div>
            </div>
        `;
    });

    document.getElementById("productContainer").innerHTML = output;
}

function buyProduct(productName) {
    alert("You selected to buy: " + productName);
}

displayProducts();