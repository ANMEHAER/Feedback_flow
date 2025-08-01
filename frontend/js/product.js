// Load products dynamically from backend API
document.addEventListener("DOMContentLoaded", function () {
    fetch("http://localhost:5000/api/products")
        .then((response) => response.json())
        .then((products) => {
            const productList = document.getElementById("productList");
            productList.innerHTML = ""; // Clear existing items

            products.forEach((product) => {
                const productCard = document.createElement("div");
                productCard.classList.add("product-card");
                productCard.innerHTML = `
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <p><strong>Price:</strong> ₹${product.price}</p>
                `;
                productList.appendChild(productCard);
            });
        })
        .catch((error) => {
            console.error("Error fetching products:", error);
            document.getElementById("productList").textContent = "Failed to load products.";
        });
});
