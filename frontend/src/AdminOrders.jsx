
import React, { useEffect, useState } from "react";
import "./AdminOrders.css";

const API_URL = "http://localhost:8080/orders";

const ORDER_STATUSES = [
    "PENDING",
    "CONFIRMED",
    "PROCESSING",
    "OUT FOR DELIVERY",
    "DELIVERED",
    "CANCELLED"
];

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedStatuses, setSelectedStatuses] = useState({});
    const [savingOrderId, setSavingOrderId] = useState(null);
    const [message, setMessage] = useState("");

    // Search and filter states
    const [searchText, setSearchText] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [paymentFilter, setPaymentFilter] = useState("ALL");

    const loadOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(API_URL, {
                method: "GET",
                credentials: "include"
            });

            if (!response.ok) {
                throw new Error("Unable to fetch orders. Please login again.");
            }

            const data = await response.json();
            data.sort((a, b) => b.id - a.id);

            setOrders(data);

            const statuses = {};
            data.forEach((order) => {
                statuses[order.id] = order.orderStatus || "PENDING";
            });

            setSelectedStatuses(statuses);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrders();
    }, []);

    const handleStatusChange = (orderId, status) => {
        setSelectedStatuses((previous) => ({
            ...previous,
            [orderId]: status
        }));

        setMessage("");
        setError("");
    };

    const updateOrderStatus = async (orderId) => {
        const status = selectedStatuses[orderId];

        try {
            setSavingOrderId(orderId);
            setMessage("");
            setError("");

            const response = await fetch(
                `${API_URL}/${orderId}/status?status=${encodeURIComponent(status)}`,
                {
                    method: "PUT",
                    credentials: "include"
                }
            );

            if (!response.ok) {
                throw new Error(
                    "Status update failed. Please check your admin login."
                );
            }

            const updatedOrder = await response.json();

            setOrders((previous) =>
                previous.map((order) =>
                    order.id === orderId ? updatedOrder : order
                )
            );

            setSelectedStatuses((previous) => ({
                ...previous,
                [orderId]: updatedOrder.orderStatus
            }));

            setMessage(`Order #${orderId} status updated successfully!`);

        } catch (err) {
            setError(err.message);
        } finally {
            setSavingOrderId(null);
        }
    };

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    const formatPrice = (amount) => {
        return Number(amount || 0).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });
    };

    // Search and filter orders
    const filteredOrders = orders.filter((order) => {
        const search = searchText.toLowerCase().trim();

        const matchesSearch =
            String(order.id).includes(search) ||
            (order.buyerName || "").toLowerCase().includes(search) ||
            (order.buyerPhone || "").toLowerCase().includes(search);

        const matchesStatus =
            statusFilter === "ALL" ||
            (order.orderStatus || "PENDING") === statusFilter;

        const matchesPayment =
            paymentFilter === "ALL" ||
            (order.paymentMode || "") === paymentFilter;

        return matchesSearch && matchesStatus && matchesPayment;
    });

    const clearFilters = () => {
        setSearchText("");
        setStatusFilter("ALL");
        setPaymentFilter("ALL");
    };

    // Escape customer and product values before placing them in invoice HTML.
    const escapeHTML = (value) => {
        return String(value ?? "").replace(/[&<>"']/g, (character) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    };

    // PDF Invoice
    const downloadInvoice = (order) => {
        const printWindow = window.open("", "_blank");

        if (!printWindow) {
            setError("Please allow pop-ups in your browser to download invoices.");
            return;
        }

        const items = order.items || [];

        const productRows = items.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(item.productName || "Product")}</td>
                <td>${escapeHTML(item.quantity || 0)}</td>
                <td>${escapeHTML(formatPrice(item.unitPrice))}</td>
                <td>${escapeHTML(formatPrice(item.lineTotal))}</td>
            </tr>
        `).join("");

        const invoiceHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Invoice - Order ${escapeHTML(order.id)}</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        color: #222;
                        margin: 35px;
                        font-size: 14px;
                    }

                    .invoice-header {
                        display: flex;
                        justify-content: space-between;
                        border-bottom: 3px solid #23834b;
                        padding-bottom: 18px;
                    }

                    h1, h2 {
                        color: #23834b;
                    }

                    .invoice-number {
                        text-align: right;
                    }

                    .details {
                        display: flex;
                        justify-content: space-between;
                        gap: 30px;
                        margin-top: 25px;
                    }

                    .details div {
                        width: 50%;
                        line-height: 1.8;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-top: 18px;
                    }

                    th, td {
                        border: 1px solid #ddd;
                        padding: 11px;
                        text-align: left;
                    }

                    th {
                        background: #eaf4ed;
                    }

                    .total {
                        text-align: right;
                        margin-top: 25px;
                        font-size: 20px;
                        font-weight: bold;
                        color: #23834b;
                    }

                    .thank-you {
                        margin-top: 55px;
                        text-align: center;
                        border-top: 1px solid #ddd;
                        padding-top: 18px;
                    }

                    @media print {
                        body {
                            margin: 15mm;
                        }
                    }
                </style>
            </head>

            <body>
                <div class="invoice-header">
                    <div>
                        <h1>WHOLESALE KIRANAM</h1>
                        <p>Grocery and Wholesale Store</p>
                    </div>

                    <div class="invoice-number">
                        <h2>INVOICE</h2>
                        <strong>Invoice No: WK-${escapeHTML(order.id)}</strong>
                        <p>Date: ${escapeHTML(formatDate(order.createdAt))}</p>
                    </div>
                </div>

                <div class="details">
                    <div>
                        <h3>Bill To</h3>
                        <strong>${escapeHTML(order.buyerName || "Customer")}</strong>
                        <p>Phone: ${escapeHTML(order.buyerPhone || "Not provided")}</p>
                        <p>GSTIN: ${escapeHTML(order.buyerGstin || "Not provided")}</p>
                        <p>Address: ${escapeHTML(order.deliveryAddress || "Not provided")}</p>
                    </div>

                    <div>
                        <h3>Order Information</h3>
                        <p>Order ID: #${escapeHTML(order.id)}</p>
                        <p>Pricing Mode: ${escapeHTML(order.pricingMode || "RETAIL")}</p>
                        <p>Payment: ${escapeHTML(order.paymentMode || "Not provided")}</p>
                        <p>Status: ${escapeHTML(order.orderStatus || "PENDING")}</p>
                    </div>
                </div>

                <h2>Product Details</h2>

                <table>
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Product Name</th>
                            <th>Quantity</th>
                            <th>Unit Price</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${productRows}
                    </tbody>
                </table>

                <div class="total">
                    Grand Total: ${escapeHTML(formatPrice(order.totalAmount))}
                </div>

                <div class="thank-you">
                    <h3>Thank You for Shopping With Us!</h3>
                    <p>Wholesale Kiranam - Your Trusted Grocery Store</p>
                </div>

                <script>
                    window.onload = function() {
                        window.print();
                    };
                <\/script>
            </body>
            </html>
        `;

        printWindow.document.open();
        printWindow.document.write(invoiceHTML);
        printWindow.document.close();

        setError("");
        setMessage(`Invoice for Order #${order.id} is ready.`);
    };

    if (loading) {
        return (
            <div className="admin-orders">
                <h2>Order Management</h2>
                <p>Loading orders...</p>
            </div>
        );
    }

    return (
        <div className="admin-orders">

            <div className="orders-header">
                <div>
                    <h2>Order Management</h2>
                    <p>View and manage customer orders.</p>
                </div>

                <button onClick={loadOrders} className="refresh-btn">
                    Refresh Orders
                </button>
            </div>

            {error && (
                <div className="orders-error">{error}</div>
            )}

            {message && (
                <div className="status-success">{message}</div>
            )}

            <div className="orders-summary">
                <div className="order-stat">
                    <h3>{orders.length}</h3>
                    <p>Total Orders</p>
                </div>

                <div className="order-stat">
                    <h3>
                        {formatPrice(
                            orders.reduce(
                                (total, order) =>
                                    total + Number(order.totalAmount || 0),
                                0
                            )
                        )}
                    </h3>
                    <p>Total Order Value</p>
                </div>
            </div>

            {/* SEARCH AND FILTER SECTION */}
            <div className="order-filters">
                <h3>Search and Filter Orders</h3>

                <div className="order-filter-controls">

                    <input
                        type="text"
                        placeholder="Search Order ID, Customer Name or Phone"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="ALL">All Order Statuses</option>

                        {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>

                    <select
                        value={paymentFilter}
                        onChange={(e) => setPaymentFilter(e.target.value)}
                    >
                        <option value="ALL">All Payment Modes</option>

                        {[
                            ...new Set(
                                orders
                                    .map((order) => order.paymentMode)
                                    .filter(Boolean)
                            )
                        ].map((payment) => (
                            <option key={payment} value={payment}>
                                {payment}
                            </option>
                        ))}
                    </select>

                    <button
                        className="clear-filters-btn"
                        onClick={clearFilters}
                    >
                        Clear Filters
                    </button>

                </div>

                <p>
                    Showing {filteredOrders.length} of {orders.length} orders
                </p>
            </div>

            {filteredOrders.length === 0 ? (
                <div className="no-orders">
                    <h3>No Matching Orders Found</h3>
                    <p>Try changing your search or filters.</p>
                </div>
            ) : (
                <div className="orders-list">

                    {filteredOrders.map((order) => (
                        <div className="order-card" key={order.id}>

                            <div className="order-card-header">
                                <div>
                                    <h3>Order #{order.id}</h3>
                                    <span>{formatDate(order.createdAt)}</span>
                                </div>

                                <strong className="order-total">
                                    {formatPrice(order.totalAmount)}
                                </strong>
                            </div>

                            <div className="order-customer">
                                <h4>Customer Details</h4>

                                <p>
                                    <strong>Name:</strong>{" "}
                                    {order.buyerName || "Not provided"}
                                </p>

                                <p>
                                    <strong>Phone:</strong>{" "}
                                    {order.buyerPhone || "Not provided"}
                                </p>

                                <p>
                                    <strong>GSTIN:</strong>{" "}
                                    {order.buyerGstin || "Not provided"}
                                </p>

                                <p>
                                    <strong>Address:</strong>{" "}
                                    {order.deliveryAddress || "Not provided"}
                                </p>
                            </div>

                            <div className="order-details">
                                <p>
                                    <strong>Pricing Mode:</strong>{" "}
                                    {order.pricingMode || "Not available"}
                                </p>

                                <p>
                                    <strong>Payment:</strong>{" "}
                                    {order.paymentMode || "Not provided"}
                                </p>

                                <p>
                                    <strong>Session ID:</strong>{" "}
                                    {order.sessionId || "Not available"}
                                </p>
                            </div>

                            <div className="ordered-products">
                                <h4>Ordered Products</h4>

                                <div className="order-table-wrapper">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Product</th>
                                                <th>Product ID</th>
                                                <th>Quantity</th>
                                                <th>Unit Price</th>
                                                <th>Subtotal</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {(order.items || []).map((item) => (
                                                <tr key={item.id}>
                                                    <td>{item.productName}</td>
                                                    <td>{item.productId}</td>
                                                    <td>{item.quantity}</td>
                                                    <td>{formatPrice(item.unitPrice)}</td>
                                                    <td>{formatPrice(item.lineTotal)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="order-footer">
                                <span>
                                    {order.pricingMode === "WHOLESALE"
                                        ? "Wholesale Order"
                                        : "Retail Order"}
                                </span>

                                <strong>
                                    Total: {formatPrice(order.totalAmount)}
                                </strong>
                            </div>

                            <div className="order-status-section">
                                <h4>Order Status Management</h4>

                                <p>
                                    Current Status:{" "}
                                    <strong>{order.orderStatus || "PENDING"}</strong>
                                </p>

                                <div className="status-controls">
                                    <select
                                        value={selectedStatuses[order.id] || "PENDING"}
                                        onChange={(e) =>
                                            handleStatusChange(
                                                order.id,
                                                e.target.value
                                            )
                                        }
                                    >
                                        {ORDER_STATUSES.map((status) => (
                                            <option key={status} value={status}>
                                                {status}
                                            </option>
                                        ))}
                                    </select>

                                    <button
                                        className="save-status-btn"
                                        onClick={() => updateOrderStatus(order.id)}
                                        disabled={savingOrderId === order.id}
                                    >
                                        {savingOrderId === order.id
                                            ? "Saving..."
                                            : "Save Status"}
                                    </button>
                                </div>
                            </div>

                            <div className="invoice-section">
                                <button
                                    className="download-invoice-btn"
                                    onClick={() => downloadInvoice(order)}
                                >
                                    Download Invoice (PDF)
                                </button>
                            </div>

                        </div>
                    ))}

                </div>
            )}
        </div>
    );
}

export default AdminOrders;
