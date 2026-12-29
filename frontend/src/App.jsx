
import { useEffect, useMemo, useState } from "react";
import "./App.css";
import AdminDashboard from "./AdminDashboard";

const API_URL = "http://localhost:8080/products";
const ORDER_URL = "http://localhost:8080/orders";

export default function App() {
  // Product states
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState({});

  // Page states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [buyingMode, setBuyingMode] = useState("Retail");

  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  // Order states
  const [submitting, setSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");

  // Customer order verification
  const [verifyOrderId, setVerifyOrderId] = useState("");
  const [verifyPhone, setVerifyPhone] = useState("");

  // Customer details
  const [customer, setCustomer] = useState({
    buyerName: "",
    buyerPhone: "",
    buyerGstin: "",
    deliveryAddress: "",
    paymentMode: "Cash on Delivery"
  });

  // Load products
  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load products");
      }

      const data = await response.json();
      setProducts(data);
      setError("");
    } catch (err) {
      setError(
        "Could not connect to the store. Check that Spring Boot is running."
      );
    } finally {
      setLoading(false);
    }
  }

  // Product categories
  const categories = [
    "All",
    ...new Set(products.map((item) => item.category))
  ];

  // Search and filter
  const filtered = useMemo(() => {
    return products.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const searchText = query.trim().toLowerCase();

      const matchesSearch =
        item.productName.toLowerCase().includes(searchText) ||
        item.brand?.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [products, category, query]);

  // Retail or wholesale price
  function getPrice(item) {
    return buyingMode === "Wholesale"
      ? item.wholesalePrice
      : item.retailPrice;
  }

  // Cart quantity
  const totalUnits = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity,
    0
  );

  // Cart subtotal
  const subtotal = products.reduce(
    (sum, item) =>
      sum + (cart[item.productId] || 0) * getPrice(item),
    0
  );

  // Add or remove quantity
  function updateQty(id, delta) {
    setCart((previous) => {
      const next = { ...previous };

      const product = products.find(
        (item) => item.productId === id
      );

      if (!product) return previous;

      const quantity = Math.max(
        0,
        Math.min(
          product.quantity,
          (next[id] || 0) + delta
        )
      );

      if (quantity === 0) {
        delete next[id];
      } else {
        next[id] = quantity;
      }

      return next;
    });
  }

  // Customer input changes
  function handleCustomerChange(event) {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  // Verify customer order using order ID and phone
  async function verifyCustomerOrder(event) {
    event.preventDefault();

    setOrdersLoading(true);
    setOrdersError("");
    setOrders([]);

    try {
      const response = await fetch(`${ORDER_URL}/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          orderId: Number(verifyOrderId),
          phone: verifyPhone.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid order ID or phone number."
        );
      }

      // Verification returns one order
      setOrders([data]);
    } catch (err) {
      setOrdersError(err.message);
    } finally {
      setOrdersLoading(false);
    }
  }

  // Open order history
  function openOrders() {
    setShowOrders(true);
    setShowCart(false);
    setShowCheckout(false);
    setOrderSuccess(null);
    setShowAdmin(false);

    setOrders([]);
    setOrdersError("");
    setVerifyOrderId("");
    setVerifyPhone("");
  }

  // Place order
  async function placeOrder(event) {
    event.preventDefault();

    if (totalUnits === 0) {
      alert("Your cart is empty.");
      return;
    }

    setSubmitting(true);

    const orderData = {
      sessionId: crypto.randomUUID(),
      pricingMode: buyingMode.toUpperCase(),
      buyerName: customer.buyerName,
      buyerPhone: customer.buyerPhone,
      buyerGstin: customer.buyerGstin,
      deliveryAddress: customer.deliveryAddress,
      paymentMode: customer.paymentMode,
      items: products
        .filter((item) => cart[item.productId] > 0)
        .map((item) => ({
          productId: item.productId,
          quantity: cart[item.productId]
        }))
    };

    try {
      const response = await fetch(ORDER_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to place order."
        );
      }

      setOrderSuccess(data);
      setCart({});

      setShowCheckout(false);
      setShowCart(false);
      setShowOrders(false);

      await fetchProducts();
    } catch (err) {
      alert(
        err.message ||
        "Something went wrong while placing your order."
      );
    } finally {
      setSubmitting(false);
    }
  }

  // Admin Dashboard
  if (showAdmin) {
    return (
      <div>
        <button
          type="button"
          className="cart-pill"
          style={{ margin: "15px" }}
          onClick={() => setShowAdmin(false)}
        >
          Back to Store
        </button>

        <AdminDashboard />
      </div>
    );
  }

  return (
    <div className="app">

      {/* Navigation */}
      <header className="nav">

        <div className="brand">
          <strong>Wholesale Kiranam</strong>
          <span>B2B & Kirana Supply</span>
        </div>

        <input
          type="search"
          className="search"
          placeholder="Search rice, dal, oil, masala..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <button
          type="button"
          className="cart-pill"
          onClick={openOrders}
        >
          My Orders
        </button>

        <button
          type="button"
          className="cart-pill"
          onClick={() => {
            setShowAdmin(true);
            setShowCart(false);
            setShowCheckout(false);
            setShowOrders(false);
            setOrderSuccess(null);
          }}
        >
          Admin Dashboard
        </button>

        <button
          type="button"
          className="cart-pill"
          onClick={() => {
            setShowCart(true);
            setShowCheckout(false);
            setShowOrders(false);
            setOrderSuccess(null);
          }}
        >
          Cart: {totalUnits} items · ₹
          {subtotal.toLocaleString("en-IN")}
        </button>

      </header>

      {/* Loading */}
      {loading && (
        <p className="message">
          Loading products from the store...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="error-message">{error}</p>
      )}

      {/* Order Success */}
      {!loading && !error && orderSuccess && (
        <section className="order-success">

          <h2>Order Placed Successfully!</h2>

          <p>
            Thank you for shopping with Wholesale Kiranam.
          </p>

          <p>Order ID: {orderSuccess.id}</p>

          <p>
            Total Amount: ₹
            {Number(orderSuccess.totalAmount).toLocaleString("en-IN")}
          </p>

          <p>
            Payment Mode: {orderSuccess.paymentMode}
          </p>

          <button
            type="button"
            onClick={() => {
              setOrderSuccess(null);
              setShowCart(false);
              setShowCheckout(false);
              setShowOrders(false);
            }}
          >
            Continue Shopping
          </button>

        </section>
      )}

      {/* Customer Order Verification */}
      {!loading && !error && !orderSuccess && showOrders && (
        <section className="orders-page">

          <div className="cart-heading">
            <h2>My Orders</h2>

            <button
              type="button"
              className="back-btn"
              onClick={() => setShowOrders(false)}
            >
              Continue Shopping
            </button>
          </div>

          <div className="order-verification">

            <h3>Verify Your Order</h3>

            <p>
              Enter your order ID and registered phone number
              to view your order details.
            </p>

            <form onSubmit={verifyCustomerOrder}>

              <label>Order ID</label>

              <input
                type="number"
                min="1"
                required
                value={verifyOrderId}
                onChange={(event) =>
                  setVerifyOrderId(event.target.value)
                }
                placeholder="Enter your order ID"
              />

              <label>Registered Phone Number</label>

              <input
                type="tel"
                required
                pattern="[0-9]{10}"
                value={verifyPhone}
                onChange={(event) =>
                  setVerifyPhone(event.target.value)
                }
                placeholder="Enter your 10-digit phone number"
              />

              <button
                type="submit"
                className="checkout-btn"
                disabled={ordersLoading}
              >
                {ordersLoading
                  ? "Verifying..."
                  : "Verify Order"}
              </button>

            </form>

          </div>

          {ordersError && (
            <p className="error-message">
              {ordersError}
            </p>
          )}

          {orders.length > 0 && (
            <div className="orders-list">

              {orders.map((order) => (

                <article
                  className="order-card"
                  key={order.id}
                >

                  <div className="order-card-heading">
                    <h3>Order #{order.id}</h3>

                    <span>
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString("en-IN")
                        : "Date unavailable"}
                    </span>
                  </div>

                  <div className="order-customer">

                    <p>
                      <strong>Customer:</strong>{" "}
                      {order.buyerName || "Not provided"}
                    </p>

                    <p>
                      <strong>Buying Mode:</strong>{" "}
                      {order.pricingMode}
                    </p>

                    <p>
                      <strong>Payment:</strong>{" "}
                      {order.paymentMode || "Not provided"}
                    </p>

                    <p>
                      <strong>Delivery Address:</strong>{" "}
                      {order.deliveryAddress || "Not provided"}
                    </p>

                  </div>

                  <h4>Ordered Products</h4>

                  <div className="order-products">

                    {(order.items || []).map((item, index) => (

                      <div
                        className="order-product"
                        key={item.id || `${item.productId}-${index}`}
                      >

                        <span>{item.productName}</span>

                        <span>Qty: {item.quantity}</span>

                        <strong>
                          ₹
                          {Number(item.lineTotal).toLocaleString("en-IN")}
                        </strong>

                      </div>

                    ))}

                  </div>

                  <div className="order-total">
                    <strong>Order Total</strong>

                    <strong>
                      ₹
                      {Number(order.totalAmount).toLocaleString("en-IN")}
                    </strong>
                  </div>

                </article>

              ))}

            </div>
          )}

        </section>
      )}

      {/* Checkout */}
      {!loading &&
        !error &&
        !orderSuccess &&
        showCheckout &&
        !showOrders && (

          <section className="checkout-page">

            <h2>Customer Checkout</h2>

            <p>
              Please enter your details to complete your order.
            </p>

            <form onSubmit={placeOrder}>

              <label>Customer Name</label>

              <input
                type="text"
                name="buyerName"
                required
                value={customer.buyerName}
                onChange={handleCustomerChange}
                placeholder="Enter your name"
              />

              <label>Phone Number</label>

              <input
                type="tel"
                name="buyerPhone"
                required
                pattern="[0-9]{10}"
                value={customer.buyerPhone}
                onChange={handleCustomerChange}
                placeholder="Enter 10-digit mobile number"
              />

              <label>GSTIN (Optional)</label>

              <input
                type="text"
                name="buyerGstin"
                value={customer.buyerGstin}
                onChange={handleCustomerChange}
                placeholder="Enter GSTIN if applicable"
              />

              <label>Delivery Address</label>

              <textarea
                name="deliveryAddress"
                required
                value={customer.deliveryAddress}
                onChange={handleCustomerChange}
                placeholder="Enter complete delivery address"
              />

              {/* Payment Mode */}
              <label>Payment Mode</label>

              <select
                name="paymentMode"
                value={customer.paymentMode}
                onChange={handleCustomerChange}
              >
                <option value="Cash on Delivery">
                  Cash on Delivery
                </option>

                <option value="UPI">
                  UPI
                </option>

                <option value="Bank Transfer">
                  Bank Transfer
                </option>

                <option value="Credit (Pay Later)">
                  Credit (Pay Later)
                </option>
              </select>

              {/* Credit Information */}
              {customer.paymentMode === "Credit (Pay Later)" && (
                <p className="payment-info">
                  Credit payment is available only to customers
                  approved by the store administrator. Your credit
                  limit and available balance will be checked when
                  you place your order.
                </p>
              )}

              <div className="checkout-summary">

                <h3>Order Summary</h3>

                <p>Buying Mode: {buyingMode}</p>

                <p>Total Items: {totalUnits}</p>

                <h2>
                  Grand Total: ₹
                  {subtotal.toLocaleString("en-IN")}
                </h2>

              </div>

              <button
                type="submit"
                className="checkout-btn"
                disabled={submitting}
              >
                {submitting
                  ? "Placing Order..."
                  : "Place Order"}
              </button>

              <button
                type="button"
                className="back-btn"
                disabled={submitting}
                onClick={() => setShowCheckout(false)}
              >
                Back to Cart
              </button>

            </form>

          </section>
        )}

      {/* Shopping Cart */}
      {!loading &&
        !error &&
        !showCheckout &&
        !orderSuccess &&
        showCart &&
        !showOrders && (

          <section className="cart-page">

            <div className="cart-heading">
              <h2>Shopping Cart</h2>

              <button
                type="button"
                className="back-btn"
                onClick={() => setShowCart(false)}
              >
                Continue Shopping
              </button>
            </div>

            {totalUnits === 0 ? (

              <div className="empty-cart">
                <h3>Your cart is empty!</h3>
                <p>Add some products to continue shopping.</p>
              </div>

            ) : (

              <>

                <div className="cart-items">

                  {products
                    .filter((item) => cart[item.productId] > 0)
                    .map((item) => (

                      <div
                        className="cart-item"
                        key={item.productId}
                      >

                        <img
                          src={`/images/product-${item.productId}.jpg`}
                          alt={item.productName}
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />

                        <div className="cart-item-details">

                          <h3>{item.productName}</h3>

                          <p>
                            {item.brand || "Maheshwari Wholesale"}
                          </p>

                          <p>
                            {buyingMode} Price: ₹
                            {getPrice(item).toLocaleString("en-IN")}
                          </p>

                          <p>
                            Available stock: {item.quantity}
                          </p>

                        </div>

                        <div className="cart-quantity">

                          <button
                            type="button"
                            onClick={() => updateQty(item.productId, -1)}
                          >
                            -
                          </button>

                          <span>{cart[item.productId]}</span>

                          <button
                            type="button"
                            disabled={cart[item.productId] >= item.quantity}
                            onClick={() => updateQty(item.productId, 1)}
                          >
                            +
                          </button>

                        </div>

                        <strong className="cart-line-total">
                          ₹
                          {(
                            cart[item.productId] * getPrice(item)
                          ).toLocaleString("en-IN")}
                        </strong>

                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() =>
                            updateQty(
                              item.productId,
                              -cart[item.productId]
                            )
                          }
                        >
                          Remove
                        </button>

                      </div>

                    ))}

                </div>

                <div className="cart-summary">

                  <h3>Order Summary</h3>

                  <p>Buying Mode: {buyingMode}</p>

                  <p>Total Items: {totalUnits}</p>

                  <h2>
                    Grand Total: ₹
                    {subtotal.toLocaleString("en-IN")}
                  </h2>

                  <button
                    type="button"
                    className="checkout-btn"
                    onClick={() => setShowCheckout(true)}
                  >
                    Proceed to Checkout
                  </button>

                </div>

              </>

            )}

          </section>
        )}

      {/* Home Page */}
      {!loading &&
        !error &&
        !showCart &&
        !showCheckout &&
        !orderSuccess &&
        !showOrders && (

          <>

            <section className="hero">

              <h1>
                Your One-Stop Grocery & Wholesale Store
              </h1>

              <p>
                Quality groceries and wholesale prices for
                kirana stores, hotels and caterers.
              </p>

            </section>

            {/* Buying Mode */}
            <section className="buying-mode">

              <h2>Select Your Buying Mode</h2>

              <div className="mode-buttons">

                <button
                  type="button"
                  className={
                    buyingMode === "Retail"
                      ? "mode-btn selected"
                      : "mode-btn"
                  }
                  onClick={() => setBuyingMode("Retail")}
                >
                  Retail
                  <span>Regular prices</span>
                </button>

                <button
                  type="button"
                  className={
                    buyingMode === "Wholesale"
                      ? "mode-btn selected"
                      : "mode-btn"
                  }
                  onClick={() => setBuyingMode("Wholesale")}
                >
                  Wholesale
                  <span>Bulk prices</span>
                </button>

              </div>

              <p className="mode-description">
                You are viewing {buyingMode} prices.
              </p>

            </section>

            {/* Categories */}
            <div className="categories">

              {categories.map((cat) => (

                <button
                  key={cat}
                  type="button"
                  className={
                    category === cat ? "chip active" : "chip"
                  }
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>

              ))}

            </div>

            {/* Product Heading */}
            <div className="section-heading">

              <h2>Our Products</h2>

              <span>
                {filtered.length} products available
              </span>

            </div>

            {/* Product Grid */}
            <main className="grid">

              {filtered.map((item) => {

                const quantity = cart[item.productId] || 0;
                const currentPrice = getPrice(item);

                const otherPrice =
                  buyingMode === "Retail"
                    ? item.wholesalePrice
                    : item.retailPrice;

                return (

                  <article
                    key={item.productId}
                    className="card"
                  >

                    <div className="card-top">

                      <span className="badge">
                        {item.category}
                      </span>

                      <span
                        className={
                          item.quantity > 0 ? "stock" : "stock out"
                        }
                      >
                        {item.quantity > 0
                          ? "In Stock"
                          : "Out of Stock"}
                      </span>

                    </div>

                    <img
                      className="product-image"
                      src={`/images/product-${item.productId}.jpg`}
                      alt={item.productName}
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />

                    <h3>{item.productName}</h3>

                    <p className="moq">
                      {item.brand || "Maheshwari Wholesale"}
                      {" · "}
                      {item.packLabel || "Wholesale Pack"}
                    </p>

                    <div className="price-area">

                      <span className="price">
                        ₹{currentPrice.toLocaleString("en-IN")}
                      </span>

                      <span className="price-label">
                        {buyingMode} Price
                      </span>

                    </div>

                    <p className="other-price">
                      {buyingMode === "Retail"
                        ? "Wholesale"
                        : "Retail"} Price: ₹
                      {otherPrice.toLocaleString("en-IN")}
                    </p>

                    <p className="available-stock">
                      Available stock: {item.quantity}
                    </p>

                    {quantity === 0 ? (

                      <button
                        type="button"
                        className="btn"
                        disabled={item.quantity <= 0}
                        onClick={() => updateQty(item.productId, 1)}
                      >
                        Add to Cart
                      </button>

                    ) : (

                      <div className="qty-row">

                        <button
                          type="button"
                          onClick={() => updateQty(item.productId, -1)}
                        >
                          -
                        </button>

                        <span>{quantity}</span>

                        <button
                          type="button"
                          disabled={quantity >= item.quantity}
                          onClick={() => updateQty(item.productId, 1)}
                        >
                          +
                        </button>

                      </div>

                    )}

                  </article>

                );
              })}

            </main>

            {filtered.length === 0 && (
              <p className="message">
                No products found.
              </p>
            )}

          </>

        )}

      {/* Footer */}
      <footer className="footer">

        <h3>Wholesale Kiranam</h3>

        <p>
          Your trusted grocery and wholesale supply partner.
        </p>

        <p>
          © 2026 Wholesale Kiranam. All rights reserved.
        </p>

      </footer>

    </div>
  );
}
