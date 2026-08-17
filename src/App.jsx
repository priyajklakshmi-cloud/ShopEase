import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1499,
    icon: "🎧",
    rating: 4.8,
    description:
      "Premium wireless hefeadphones with clear sound, comfortable design and long battery li.",
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 2299,
    icon: "⌚",
    rating: 4.7,
    description:
      "Modern smart watch with fitness tracking, notifications and stylish everyday design.",
  },
  {
    id: 3,
    name: "Classic Backpack",
    category: "Fashion",
    price: 999,
    icon: "🎒",
    rating: 4.6,
    description:
      "Durable and spacious backpack suitable for college, travel and everyday use.",
  },
  {
    id: 4,
    name: "Running Shoes",
    category: "Fashion",
    price: 1899,
    icon: "👟",
    rating: 4.9,
    description:
      "Comfortable lightweight running shoes designed for daily walking and workouts.",
  },
  {
    id: 5,
    name: "Coffee Mug",
    category: "Home",
    price: 499,
    icon: "☕",
    rating: 4.5,
    description:
      "Elegant reusable coffee mug with a simple design for home and office use.",
  },
  {
    id: 6,
    name: "Desk Lamp",
    category: "Home",
    price: 799,
    icon: "💡",
    rating: 4.7,
    description:
      "Modern desk lamp providing comfortable lighting for study and workspace.",
  },
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
const [loginPassword, setLoginPassword] = useState("");
  const [showCart, setShowCart] = useState(false);

  // ADD PRODUCT TO CART
  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  // INCREASE QUANTITY
  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE PRODUCT
  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  // TOTAL ITEMS
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // TOTAL PRICE
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  };
if (window.location.pathname === "/signup") {
  return <Signup />;
}
  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <div
          className="logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Shop<span>Ease</span>
        </div>

        <nav>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Home
          </button>

          <button onClick={scrollToProducts}>
            Products
          </button>

          <button onClick={scrollToProducts}>
            Categories
          </button>

          <button
            onClick={() =>
              alert("ShopEase - Your trusted online shopping platform.")
            }
          >
            About
          </button>
        </nav>

        <div className="nav-actions">
          <button
            className="cart-btn"
            onClick={() => setShowCart(true)}
          >
            🛒 Cart <span>{cartCount}</span>
          </button>

          <button
            className="login-btn"
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="small-title">WELCOME TO SHOPEASE</p>

          <h1>
            Shop Smart.
            <br />
            <span>Live Better.</span>
          </h1>

          <p className="hero-text">
            Discover quality products at the best prices,
            all in one place.
          </p>

          <button className="shop-btn" onClick={scrollToProducts}>
            Shop Now →
          </button>
        </div>

        <div className="hero-icon">🛍️</div>
      </section>

      {/* SEARCH */}
      <section className="search-section">
        <h2>Find What You Love</h2>

        <div className="search-box">
          <span>🔍</span>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <h2>Shop by Category</h2>

        <div className="category-buttons">
          {["All", "Electronics", "Fashion", "Home"].map((item) => (
            <button
              key={item}
              className={
                category === item ? "active-category" : ""
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <p className="small-title">OUR COLLECTION</p>
            <h2>Featured Products</h2>
          </div>

          <p>{filteredProducts.length} products</p>
        </div>

        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>

                <div className="product-image">
                  {product.icon}
                </div>

                <div className="product-info">
                  <p className="product-category">
                    {product.category}
                  </p>

                  <h3>{product.name}</h3>

                  <div className="rating-small">
                    ⭐ {product.rating}
                  </div>

                  <div className="product-bottom">
                    <strong>₹{product.price}</strong>

                    <button
                      className="details-btn"
                      onClick={() => setSelectedProduct(product)}
                    >
                      Details
                    </button>

                    <button
                      className="add-btn"
                      onClick={() => addToCart(product)}
                    >
                      + Add
                    </button>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <div className="no-products">
              <div>🔎</div>
              <h3>No products found</h3>
              <p>Try another search or category.</p>
            </div>
          )}
        </div>
      </section>

      {/* PROMO */}
      <section className="promo">
        <div>
          <p className="small-title">SPECIAL OFFER</p>
          <h2>Quality Products. Better Prices.</h2>
          <p>
            Discover amazing products and enjoy a smooth
            shopping experience.
          </p>
        </div>

        <button onClick={scrollToProducts}>
          Explore Products →
        </button>
      </section>

      {/* FOOTER */}
      <footer>
        <div>
          <h2>
            Shop<span>Ease</span>
          </h2>

          <p>Your trusted online shopping destination.</p>
        </div>

        <div className="footer-links">
          <p>Home</p>
          <p>Products</p>
          <p>Categories</p>
          <p>Contact</p>
        </div>

        <p className="copyright">
          © 2026 ShopEase. All rights reserved.
        </p>
      </footer>

      {/* PRODUCT DETAILS */}
      {selectedProduct && (
        <div
          className="overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <div className="details-icon">
              {selectedProduct.icon}
            </div>

            <p className="product-category">
              {selectedProduct.category}
            </p>

            <h2>{selectedProduct.name}</h2>

            <div className="rating">
              {"⭐".repeat(Math.round(selectedProduct.rating))}
              <span> {selectedProduct.rating} / 5</span>
            </div>

            <h3>₹{selectedProduct.price}</h3>

            <p className="details-description">
              {selectedProduct.description}
            </p>

            <button
              className="modal-login"
              onClick={() => {
                addToCart(selectedProduct);
                setSelectedProduct(null);
                setShowCart(true);
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}

      {/* LOGIN MODAL */}
      {showLogin && (
        <div
          className="overlay"
          onClick={() => setShowLogin(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setShowLogin(false)}
            >
              ×
            </button>

            <div className="modal-icon">👤</div>

            <h2>Welcome Back</h2>

            <p>Login to continue shopping.</p>

            <input
  type="email"
  placeholder="Email address"
  value={loginEmail}
  onChange={(e) => setLoginEmail(e.target.value)}
/>

            <input
  type="password"
  placeholder="Password"
  value={loginPassword}
  onChange={(e) => setLoginPassword(e.target.value)}
/>

            <button
              className="modal-login"
              onClick={async () => {
  try {
    const response = await fetch("http://localhost:8080/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: loginEmail,
        password: loginPassword
      })
    });

    if (response.ok) {
      alert("Login successful!");
      setShowLogin(false);
    } else {
      alert("Invalid email or password");
    }
  } catch (error) {
    alert("Backend connection failed");
  }
}}
            >
              Login
            </button>
<p className="signup">
  New to ShopEase?{" "}
  <button onClick={() => windows. location. href ="/signup"}>
    Create an account
  </button>
</p>
            

            
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {showCart && (
        <div
          className="overlay"
          onClick={() => setShowCart(false)}
        >
          <div
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-header">
              <h2>Your Cart</h2>

              <button
                className="close"
                onClick={() => setShowCart(false)}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div>🛒</div>

                <h3>Your cart is empty</h3>

                <p>Add products to your cart to continue.</p>

                <button
                  className="shop-btn"
                  onClick={() => {
                    setShowCart(false);
                    scrollToProducts();
                  }}
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>

                      <span className="cart-icon">
                        {item.icon}
                      </span>

                      <div className="cart-item-info">
                        <h4>{item.name}</h4>

                        <p>₹{item.price}</p>

                        <div className="quantity">
                          <button
                            onClick={() =>
                              decreaseQuantity(item.id)
                            }
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              increaseQuantity(item.id)
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-btn"
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div>
                    <span>Items</span>
                    <span>{cartCount}</span>
                  </div>

                  <div>
                    <span>Subtotal</span>
                    <strong>₹{cartTotal}</strong>
                  </div>

                  <div>
                    <span>Delivery</span>
                    <span className="free">FREE</span>
                  </div>

                  <hr />

                  <div className="grand-total">
                    <strong>Total</strong>
                    <strong>₹{cartTotal}</strong>
                  </div>
                </div>

                <button
                  className="checkout"
                  onClick={() =>
                    alert(
                      "Checkout page will be connected next!"
                    )
                  }
                >
                  Proceed to Checkout →
                </button>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default App;