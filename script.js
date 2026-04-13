const products = [
    {
        name: "Shoes",
        price: 999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80"
    },
    {
        name: "T-Shirt",
        price: 499,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&q=80"
    },
    {
        name: "Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-38298b6baf30?auto=format&fit=crop&w=300&q=80"
    },
    {
        name: "Laptop",
        price: 80000,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=300&q=80"
    },
    {
        name: "Mobile",
        price: 15000,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80"
    },
    {
        name: "Headphones",
        price: 3000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80"
    },
    {
        name: "Camera",
        price: 45000,
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=300&q=80"
    },
    {
        name: "Car",
        price: 5000000,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=300&q=80"
    },
    {
        name: "TV",
        price: 40000,
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=300&q=80"
    }
];

const productList = document.getElementById("product-list");

// Load cart from storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function displayProducts(items) {
    productList.innerHTML = "";

    items.forEach(product => {
        productList.innerHTML += `
            <div class="product">
                <img src="${product.image}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart('${product.name}')">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart(name) {
    const item = products.find(p => p.name === name);
    cart.push(item);
    saveCart();
    alert(name + " added to cart!");
}

// Search
document.getElementById("search").addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );
    displayProducts(filtered);
});

displayProducts(products);