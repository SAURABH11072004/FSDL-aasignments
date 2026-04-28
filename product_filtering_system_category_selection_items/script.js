const products = [
    {name:"Laptop", category:"Electronics", price:55000},
    {name:"Headphones", category:"Electronics", price:2500},
    {name:"T-Shirt", category:"Clothing", price:800},
    {name:"Jacket", category:"Clothing", price:2000},
    {name:"JavaScript Book", category:"Books", price:600},
    {name:"Database Book", category:"Books", price:700}
];

function displayProducts(productArray) {

    let output = "";

    productArray.forEach(function(item){
        output += `
            <div class="product-card">
                <h3>${item.name}</h3>
                <p>Category: ${item.category}</p>
                <p>Price: ₹${item.price}</p>
            </div>
        `;
    });

    document.getElementById("productContainer").innerHTML = output;
}

function filterProducts() {

    let selectedCategory = document.getElementById("categorySelect").value;

    if (selectedCategory == "All") {
        displayProducts(products);
    }
    else {
        let filtered = products.filter(function(item){
            return item.category == selectedCategory;
        });

        displayProducts(filtered);
    }
}

displayProducts(products);