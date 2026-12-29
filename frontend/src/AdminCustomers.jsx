
import React, { useState } from "react";

function AdminCustomers({ orders = [] }) {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("ALL");
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const customerMap = {};

    orders.forEach((order) => {
        const phone = order.buyerPhone?.trim();
        const name = order.buyerName?.trim();
        const sessionId = order.sessionId || `ORDER-${order.id}`;

        const customerKey = phone
            ? `PHONE-${phone}`
            : name
            ? `NAME-${name}`
            : `SESSION-${sessionId}`;

        if (!customerMap[customerKey]) {
            customerMap[customerKey] = {
                key: customerKey,
                name: name || "Guest / Unidentified",
                phone: phone || "-",
                gstin: order.buyerGstin || "-",
                address: order.deliveryAddress || "-",
                sessionId: phone || name ? "-" : sessionId,
                totalOrders: 0,
                totalPurchases: 0,
                lastOrderDate: order.createdAt,
                orders: []
            };
        }

        const customer = customerMap[customerKey];

        customer.totalOrders++;
        customer.orders.push(order);

        if (order.orderStatus !== "CANCELLED") {
            customer.totalPurchases += Number(order.totalAmount || 0);
        }

        if (
            order.createdAt &&
            (!customer.lastOrderDate ||
                new Date(order.createdAt) > new Date(customer.lastOrderDate))
        ) {
            customer.lastOrderDate = order.createdAt;
        }

        if (customer.address === "-" && order.deliveryAddress) {
            customer.address = order.deliveryAddress;
        }

        if (customer.gstin === "-" && order.buyerGstin) {
            customer.gstin = order.buyerGstin;
        }
    });

    const customers = Object.values(customerMap);

    const namedCustomers = customers.filter(
        (customer) => customer.name !== "Guest / Unidentified"
    ).length;

    const totalPurchases = customers.reduce(
        (total, customer) => total + customer.totalPurchases,
        0
    );

    const activeOrders = orders.filter(
        (order) => order.orderStatus !== "CANCELLED"
    ).length;

    const averageOrderValue =
        activeOrders > 0 ? totalPurchases / activeOrders : 0;

    const filteredCustomers = customers.filter((customer) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            customer.name.toLowerCase().includes(searchText) ||
            customer.phone.toLowerCase().includes(searchText);

        const isGuest = customer.name === "Guest / Unidentified";

        const matchesFilter =
            filter === "ALL" ||
            (filter === "IDENTIFIED" && !isGuest) ||
            (filter === "GUEST" && isGuest);

        return matchesSearch && matchesFilter;
    });

    const formatPrice = (amount) =>
        Number(amount || 0).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

    const formatDate = (date) => {
        if (!date) return "-";
        return new Date(date).toLocaleDateString("en-IN");
    };

    const formatDateTime = (date) => {
        if (!date) return "-";
        return new Date(date).toLocaleString("en-IN");
    };

    const getStatusClass = (status) => {
        const normalizedStatus = (status || "PENDING")
            .toLowerCase()
            .replaceAll(" ", "-");

        return `customer-status ${normalizedStatus}`;
    };

    const getStatusLabel = (status) => {
        return status || "PENDING";
    };

    return (
        <div className="admin-customers">

            <h2>Customer Management</h2>

            <p>
                Manage customers, view profiles, and track purchase history.
            </p>

            {/* CUSTOMER SUMMARY */}

            <div className="customer-summary">

                <div className="customer-summary-card">
                    <h3>{namedCustomers}</h3>
                    <p>Identified Customers</p>
                </div>

                <div className="customer-summary-card">
                    <h3>{customers.length}</h3>
                    <p>Customer Records / Sessions</p>
                </div>

                <div className="customer-summary-card">
                    <h3>{orders.length}</h3>
                    <p>Total Orders</p>
                </div>

                <div className="customer-summary-card">
                    <h3>{formatPrice(averageOrderValue)}</h3>
                    <p>Average Order Value</p>
                </div>

            </div>

            {/* CUSTOMER TABLE */}

            <div className="customer-table-section">

                <h3>Customer Details</h3>

                <div
                    style={{
                        display: "flex",
                        gap: "12px",
                        flexWrap: "wrap",
                        marginBottom: "20px"
                    }}
                >

                    <input
                        type="text"
                        placeholder="Search by customer name or phone..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="ALL">All Customers</option>
                        <option value="IDENTIFIED">
                            Identified Customers
                        </option>
                        <option value="GUEST">Guest Customers</option>
                    </select>

                </div>

                {filteredCustomers.length === 0 ? (
                    <p>No matching customers found.</p>
                ) : (

                    <div className="customer-table-wrapper">

                        <table className="customer-table">

                            <thead>
                                <tr>
                                    <th>Customer Name</th>
                                    <th>Phone</th>
                                    <th>GSTIN</th>
                                    <th>Delivery Address</th>
                                    <th>Session ID</th>
                                    <th>Total Orders</th>
                                    <th>Total Purchases</th>
                                    <th>Last Order</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredCustomers.map((customer) => (

                                    <tr key={customer.key}>

                                        <td>{customer.name}</td>
                                        <td>{customer.phone}</td>
                                        <td>{customer.gstin}</td>
                                        <td>{customer.address}</td>
                                        <td>{customer.sessionId}</td>
                                        <td>{customer.totalOrders}</td>

                                        <td>
                                            {formatPrice(customer.totalPurchases)}
                                        </td>

                                        <td>
                                            {formatDate(customer.lastOrderDate)}
                                        </td>

                                        <td>
                                            <button
                                                onClick={() =>
                                                    setSelectedCustomer(customer)
                                                }
                                            >
                                                View Profile
                                            </button>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

            {/* CUSTOMER PROFILE POPUP */}

            {selectedCustomer && (

                <div
                    className="customer-profile-overlay"
                    onClick={() => setSelectedCustomer(null)}
                >

                    <div
                        className="customer-profile-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="customer-profile-header">

                            <h3>Customer Profile</h3>

                            <button
                                className="customer-profile-close"
                                onClick={() => setSelectedCustomer(null)}
                            >
                                Close
                            </button>

                        </div>

                        <h2>{selectedCustomer.name}</h2>

                        {/* CUSTOMER DETAILS */}

                        <div className="customer-profile-details">

                            <div className="customer-profile-item">
                                <strong>Phone Number</strong>
                                <span>{selectedCustomer.phone}</span>
                            </div>

                            <div className="customer-profile-item">
                                <strong>GSTIN</strong>
                                <span>{selectedCustomer.gstin}</span>
                            </div>

                            <div className="customer-profile-item">
                                <strong>Delivery Address</strong>
                                <span>{selectedCustomer.address}</span>
                            </div>

                            <div className="customer-profile-item">
                                <strong>Session ID</strong>
                                <span>{selectedCustomer.sessionId}</span>
                            </div>

                            <div className="customer-profile-item">
                                <strong>Total Orders</strong>
                                <span>{selectedCustomer.totalOrders}</span>
                            </div>

                            <div className="customer-profile-item">
                                <strong>Lifetime Purchases</strong>
                                <span>
                                    {formatPrice(
                                        selectedCustomer.totalPurchases
                                    )}
                                </span>
                            </div>

                            <div className="customer-profile-item">
                                <strong>Average Order Value</strong>
                                <span>
                                    {formatPrice(
                                        selectedCustomer.orders.filter(
                                            (order) =>
                                                order.orderStatus !== "CANCELLED"
                                        ).length > 0
                                            ? selectedCustomer.totalPurchases /
                                              selectedCustomer.orders.filter(
                                                  (order) =>
                                                      order.orderStatus !== "CANCELLED"
                                              ).length
                                            : 0
                                    )}
                                </span>
                            </div>

                            <div className="customer-profile-item">
                                <strong>Last Order</strong>
                                <span>
                                    {formatDate(selectedCustomer.lastOrderDate)}
                                </span>
                            </div>

                        </div>

                        {/* PURCHASE HISTORY */}

                        <h3>Purchase History</h3>

                        <div className="customer-table-wrapper">

                            <table className="customer-table">

                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Date</th>
                                        <th>Items</th>
                                        <th>Payment</th>
                                        <th>Status</th>
                                        <th>Amount</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {[...selectedCustomer.orders]
                                        .sort(
                                            (a, b) =>
                                                new Date(b.createdAt) -
                                                new Date(a.createdAt)
                                        )
                                        .map((order) => (

                                            <tr key={order.id}>

                                                <td>#{order.id}</td>

                                                <td>
                                                    {formatDateTime(order.createdAt)}
                                                </td>

                                                <td>
                                                    {order.items?.reduce(
                                                        (total, item) =>
                                                            total +
                                                            Number(item.quantity || 0),
                                                        0
                                                    ) || 0}
                                                </td>

                                                <td>
                                                    {order.paymentMode || "-"}
                                                </td>

                                                <td>
                                                    <span
                                                        className={getStatusClass(
                                                            order.orderStatus
                                                        )}
                                                    >
                                                        {getStatusLabel(
                                                            order.orderStatus
                                                        )}
                                                    </span>
                                                </td>

                                                <td>
                                                    {formatPrice(order.totalAmount)}
                                                </td>

                                            </tr>

                                        ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default AdminCustomers;
