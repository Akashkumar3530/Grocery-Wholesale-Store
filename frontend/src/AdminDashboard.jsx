
import React, { useState } from "react";
import "./AdminDashboard.css";
import AdminOrders from "./AdminOrders";
import AdminCustomers from "./AdminCustomers";

const API_URL = "http://localhost:8080/products";
const ORDERS_API_URL = "http://localhost:8080/orders";
const LOGIN_URL = "http://localhost:8080/admin/login";
const LOGOUT_URL = "http://localhost:8080/admin/logout";
const CREDIT_API_URL = "http://localhost:8080/admin/credit";

function AdminDashboard() {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(false);
    const [ordersLoading, setOrdersLoading] = useState(false);

    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState("");
    const [activeTab, setActiveTab] = useState("overview");

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [username, setUsername] = useState("admin");
    const [password, setPassword] = useState("");
    const [loginError, setLoginError] = useState("");
    const [loginLoading, setLoginLoading] = useState(false);

    const [stockValues, setStockValues] = useState({});
    const [restockValues, setRestockValues] = useState({});
    const [stockSearch, setStockSearch] = useState("");
    const [stockFilter, setStockFilter] = useState("all");

    const [priceValues, setPriceValues] = useState({});
    const [priceSearch, setPriceSearch] = useState("");
    const [priceCategory, setPriceCategory] = useState("all");

    // CUSTOMER CREDIT MANAGEMENT STATES
    const [creditAccounts, setCreditAccounts] = useState([]);
    const [creditLoading, setCreditLoading] = useState(false);

    const [creditForm, setCreditForm] = useState({
        customerName: "",
        customerPhone: "",
        creditLimit: ""
    });

    const [creditMessage, setCreditMessage] = useState("");
    const [creditSearch, setCreditSearch] = useState("");
    const [selectedCreditAccount, setSelectedCreditAccount] = useState(null);

    const [repaymentForm, setRepaymentForm] = useState({
        amount: "",
        paymentMethod: "Cash",
        referenceNumber: "",
        notes: ""
    });

    const [creditPayments, setCreditPayments] = useState([]);

    const emptyForm = {
        productName: "",
        category: "",
        brand: "",
        retailPrice: "",
        wholesalePrice: "",
        purchasePrice: "",
        quantity: "",
        hsn: "",
        caseQty: "",
        packLabel: "",
        mrp: ""
    };

    const [form, setForm] = useState(emptyForm);
    const [showForm, setShowForm] = useState(false);
    const [productSearch, setProductSearch] = useState("");
    const [productCategory, setProductCategory] = useState("all");

    // LOAD PRODUCTS
    const loadProducts = async () => {
        try {
            setLoading(true);

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Unable to load products");
            }

            const data = await response.json();
            setProducts(Array.isArray(data) ? data : []);
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    // LOAD ORDERS
    const loadOrders = async () => {
        try {
            setOrdersLoading(true);

            const response = await fetch(ORDERS_API_URL, {
                method: "GET",
                credentials: "include"
            });

            if (!response.ok) {
                throw new Error("Unable to load orders");
            }

            const data = await response.json();
            setOrders(Array.isArray(data) ? data : []);
        } catch (error) {
            setMessage(error.message);
        } finally {
            setOrdersLoading(false);
        }
    };

    // LOAD CUSTOMER CREDIT ACCOUNTS
    const loadCreditAccounts = async () => {
        try {
            setCreditLoading(true);

            const response = await fetch(
                `${CREDIT_API_URL}/accounts`,
                {
                    method: "GET",
                    credentials: "include"
                }
            );

            if (!response.ok) {
                throw new Error("Unable to load customer credit accounts.");
            }

            const data = await response.json();
            setCreditAccounts(Array.isArray(data) ? data : []);
        } catch (error) {
            setCreditMessage(error.message);
        } finally {
            setCreditLoading(false);
        }
    };

    // LOAD ALL DASHBOARD DATA
    const refreshDashboard = async () => {
        await Promise.all([
            loadProducts(),
            loadOrders(),
            loadCreditAccounts()
        ]);
    };

    // ADMIN LOGIN
    const handleAdminLogin = async (e) => {
        e.preventDefault();

        setLoginError("");
        setLoginLoading(true);

        try {
            const response = await fetch(LOGIN_URL, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: new URLSearchParams({
                    username: username,
                    password: password
                }).toString()
            });

            if (!response.ok) {
                throw new Error("Invalid admin username or password.");
            }

            setIsAuthenticated(true);
            setPassword("");

            await refreshDashboard();
        } catch (error) {
            setLoginError(error.message);
        } finally {
            setLoginLoading(false);
        }
    };

    // ADMIN LOGOUT
    const handleAdminLogout = async () => {
        try {
            await fetch(LOGOUT_URL, {
                method: "POST",
                credentials: "include"
            });
        } catch (error) {
            console.error("Logout error:", error);
        }

        setIsAuthenticated(false);
        setProducts([]);
        setOrders([]);
        setCreditAccounts([]);
        setCreditPayments([]);
        setSelectedCreditAccount(null);
        setActiveTab("overview");
        setMessage("");
    };

    // PRODUCT FORM CHANGE
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };

    // RESET PRODUCT FORM
    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);
    };

    // ADD AND UPDATE PRODUCT
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        const product = {
            productName: form.productName.trim(),
            category: form.category.trim(),
            brand: form.brand.trim(),
            retailPrice: Number(form.retailPrice),
            wholesalePrice: Number(form.wholesalePrice),
            purchasePrice: form.purchasePrice === ""
                ? null
                : Number(form.purchasePrice),
            quantity: Number(form.quantity),
            hsn: form.hsn.trim(),
            caseQty: form.caseQty === "" ? null : Number(form.caseQty),
            packLabel: form.packLabel.trim(),
            mrp: form.mrp === "" ? null : Number(form.mrp)
        };

        if (!product.productName || !product.category) {
            setMessage("Product name and category are required.");
            return;
        }

        if (
            !Number.isFinite(product.retailPrice) ||
            !Number.isFinite(product.wholesalePrice) ||
            product.retailPrice < 0 ||
            product.wholesalePrice < 0 ||
            !Number.isInteger(product.quantity) ||
            product.quantity < 0 ||
            (product.purchasePrice !== null &&
                (!Number.isFinite(product.purchasePrice) ||
                    product.purchasePrice < 0)) ||
            (product.mrp !== null &&
                (!Number.isFinite(product.mrp) || product.mrp < 0))
        ) {
            setMessage("Enter valid prices, MRP and stock quantity.");
            return;
        }

        try {
            const url = editingId
                ? `${API_URL}/${editingId}`
                : API_URL;

            const response = await fetch(url, {
                method: editingId ? "PUT" : "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(product)
            });

            if (!response.ok) {
                throw new Error("Unable to save product");
            }

            setMessage(
                editingId
                    ? "Product updated successfully!"
                    : "Product added successfully!"
            );

            resetForm();
            setShowForm(false);
            await loadProducts();
        } catch (error) {
            setMessage(error.message);
        }
    };

    // EDIT PRODUCT
    const editProduct = (product) => {
        setEditingId(product.productId);

        setForm({
            productName: product.productName || "",
            category: product.category || "",
            brand: product.brand || "",
            retailPrice: product.retailPrice ?? "",
            wholesalePrice: product.wholesalePrice ?? "",
            purchasePrice: product.purchasePrice ?? "",
            quantity: product.quantity ?? "",
            hsn: product.hsn || "",
            caseQty: product.caseQty ?? "",
            packLabel: product.packLabel || "",
            mrp: product.mrp ?? ""
        });

        setActiveTab("products");
        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE PRODUCT
    const deleteProduct = async (productId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `${API_URL}/${productId}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );

            if (!response.ok) {
                throw new Error(
                    "Unable to delete product. It may be linked to an existing order."
                );
            }

            setMessage("Product deleted successfully!");
            await loadProducts();
        } catch (error) {
            setMessage(error.message);
        }
    };

    // UPDATE EXACT STOCK
    const updateStock = async (product) => {
        const value = stockValues[product.productId];

        if (
            value === undefined ||
            value === "" ||
            !Number.isInteger(Number(value)) ||
            Number(value) < 0
        ) {
            setMessage("Enter a valid whole-number stock quantity.");
            return;
        }

        await saveStock(product, Number(value));
    };

    // ADD EXTRA STOCK
    const restockProduct = async (product) => {
        const value = restockValues[product.productId];

        if (
            value === undefined ||
            value === "" ||
            !Number.isInteger(Number(value)) ||
            Number(value) <= 0
        ) {
            setMessage("Enter a valid restock quantity greater than zero.");
            return;
        }

        const newQuantity =
            Number(product.quantity) + Number(value);

        await saveStock(product, newQuantity, true);
    };

    // SAVE STOCK
    const saveStock = async (product, quantity, isRestock = false) => {
        try {
            const updatedProduct = {
                ...product,
                quantity: quantity
            };

            const response = await fetch(
                `${API_URL}/${product.productId}`,
                {
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedProduct)
                }
            );

            if (!response.ok) {
                throw new Error("Unable to update stock");
            }

            setMessage(
                isRestock
                    ? `Stock added successfully for ${product.productName}.`
                    : `Stock updated successfully for ${product.productName}.`
            );

            setStockValues((previous) => {
                const updated = { ...previous };
                delete updated[product.productId];
                return updated;
            });

            setRestockValues((previous) => {
                const updated = { ...previous };
                delete updated[product.productId];
                return updated;
            });

            await loadProducts();
        } catch (error) {
            setMessage(error.message);
        }
    };

    // UPDATE PRICES
    const updatePrices = async (product) => {
        const values = priceValues[product.productId];

        if (!values) {
            setMessage("Enter the prices you want to update.");
            return;
        }

        const retail = values.retailPrice === ""
            ? Number(product.retailPrice)
            : Number(values.retailPrice);

        const wholesale = values.wholesalePrice === ""
            ? Number(product.wholesalePrice)
            : Number(values.wholesalePrice);

        const purchase = values.purchasePrice === undefined ||
            values.purchasePrice === ""
            ? product.purchasePrice
            : Number(values.purchasePrice);

        const mrp = values.mrp === ""
            ? product.mrp
            : Number(values.mrp);

        if (
            !Number.isFinite(retail) ||
            !Number.isFinite(wholesale) ||
            retail < 0 ||
            wholesale < 0 ||
            (purchase !== null && purchase !== undefined &&
                (!Number.isFinite(Number(purchase)) ||
                    Number(purchase) < 0)) ||
            (mrp !== null && mrp !== undefined &&
                (!Number.isFinite(Number(mrp)) || Number(mrp) < 0))
        ) {
            setMessage("Enter valid non-negative prices.");
            return;
        }

        try {
            const updatedProduct = {
                ...product,
                retailPrice: retail,
                wholesalePrice: wholesale,
                purchasePrice: purchase === "" ? null : purchase,
                mrp: mrp === "" ? null : mrp
            };

            const response = await fetch(
                `${API_URL}/${product.productId}`,
                {
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedProduct)
                }
            );

            if (!response.ok) {
                throw new Error("Unable to update prices");
            }

            const savedProduct = await response.json();

            setMessage(
                `Prices updated for ${savedProduct.productName || product.productName}.`
            );

            setPriceValues((previous) => {
                const updated = { ...previous };
                delete updated[product.productId];
                return updated;
            });

            await loadProducts();
        } catch (error) {
            setMessage(error.message);
        }
    };

    // REGISTER CUSTOMER CREDIT ACCOUNT
    const handleCreditAccountSubmit = async (e) => {
        e.preventDefault();
        setCreditMessage("");

        const customerName = creditForm.customerName.trim();
        const customerPhone = creditForm.customerPhone.trim();
        const creditLimit = Number(creditForm.creditLimit);

        if (!customerName || !customerPhone || !creditForm.creditLimit) {
            setCreditMessage("Please fill in all customer details.");
            return;
        }

        if (!/^[0-9]{10}$/.test(customerPhone)) {
            setCreditMessage("Enter a valid 10-digit phone number.");
            return;
        }

        if (!Number.isFinite(creditLimit) || creditLimit <= 0) {
            setCreditMessage("Enter a valid credit limit greater than zero.");
            return;
        }

        try {
            const response = await fetch(
                `${CREDIT_API_URL}/accounts`,
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    body: new URLSearchParams({
                        customerName,
                        customerPhone,
                        creditLimit: String(creditLimit)
                    }).toString()
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(
                    errorText || "Unable to create customer credit account."
                );
            }

            setCreditMessage("Customer credit account created successfully!");

            setCreditForm({
                customerName: "",
                customerPhone: "",
                creditLimit: ""
            });

            await loadCreditAccounts();
        } catch (error) {
            setCreditMessage(error.message);
        }
    };

    // APPROVE OR UPDATE CUSTOMER CREDIT
    const updateCreditApproval = async (account, approved) => {
        const currentLimit = Number(account.creditLimit || 0);

        const newLimitText = window.prompt(
            "Enter the customer's credit limit:",
            String(currentLimit)
        );

        if (newLimitText === null) return;

        const newLimit = Number(newLimitText);

        if (!Number.isFinite(newLimit) || newLimit <= 0) {
            setCreditMessage("Enter a valid credit limit greater than zero.");
            return;
        }

        if (newLimit < Number(account.outstandingBalance || 0)) {
            setCreditMessage(
                "Credit limit cannot be less than the current outstanding balance."
            );
            return;
        }

        try {
            const response = await fetch(
                `${CREDIT_API_URL}/accounts/${account.id}/approval`,
                {
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    body: new URLSearchParams({
                        approved: String(approved),
                        creditLimit: String(newLimit)
                    }).toString()
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(
                    errorText || "Unable to update credit approval."
                );
            }

            setCreditMessage(
                approved
                    ? "Customer credit approved successfully."
                    : "Customer credit approval removed."
            );

            await loadCreditAccounts();
        } catch (error) {
            setCreditMessage(error.message);
        }
    };

    // LOAD PAYMENT HISTORY FOR A CUSTOMER
    const loadCreditPayments = async (account) => {
        setCreditMessage("");
        setSelectedCreditAccount(account);
        setCreditPayments([]);

        try {
            const response = await fetch(
                `${CREDIT_API_URL}/accounts/${account.id}/payments`,
                {
                    method: "GET",
                    credentials: "include"
                }
            );

            if (!response.ok) {
                throw new Error("Unable to load repayment history.");
            }

            const data = await response.json();
            setCreditPayments(Array.isArray(data) ? data : []);
        } catch (error) {
            setCreditMessage(error.message);
        }
    };

    // RECORD CUSTOMER REPAYMENT
    const handleRepaymentSubmit = async (e) => {
        e.preventDefault();
        setCreditMessage("");

        if (!selectedCreditAccount) {
            setCreditMessage("Select a customer account first.");
            return;
        }

        const amount = Number(repaymentForm.amount);
        const outstanding = Number(
            selectedCreditAccount.outstandingBalance || 0
        );

        if (!Number.isFinite(amount) || amount <= 0) {
            setCreditMessage("Enter a valid repayment amount.");
            return;
        }

        if (amount > outstanding) {
            setCreditMessage(
                "Repayment cannot be greater than the outstanding balance."
            );
            return;
        }

        try {
            const response = await fetch(
                `${CREDIT_API_URL}/accounts/${selectedCreditAccount.id}/payments`,
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    body: new URLSearchParams({
                        amount: String(amount),
                        paymentMethod: repaymentForm.paymentMethod,
                        referenceNumber: repaymentForm.referenceNumber,
                        notes: repaymentForm.notes
                    }).toString()
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(
                    errorText || "Unable to record repayment."
                );
            }

            setCreditMessage("Repayment recorded successfully!");

            setRepaymentForm({
                amount: "",
                paymentMethod: "Cash",
                referenceNumber: "",
                notes: ""
            });

            await loadCreditAccounts();

            const refreshedAccount = {
                ...selectedCreditAccount,
                outstandingBalance: outstanding - amount
            };

            setSelectedCreditAccount(refreshedAccount);
            await loadCreditPayments(refreshedAccount);
        } catch (error) {
            setCreditMessage(error.message);
        }
    };

    // DASHBOARD CALCULATIONS
    const totalStock = products.reduce(
        (total, product) =>
            total + Number(product.quantity || 0),
        0
    );

    const lowStockProducts = products.filter(
        (product) =>
            Number(product.quantity || 0) > 0 &&
            Number(product.quantity || 0) <= 10
    );

    const outOfStockProducts = products.filter(
        (product) =>
            Number(product.quantity || 0) === 0
    );

    // NORMALIZE ORDER STATUS
    const getOrderStatus = (order) => {
        return String(order.orderStatus || "PENDING")
            .trim()
            .toUpperCase()
            .replace(/_/g, " ");
    };

    // ORDER STATISTICS
    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
        (order) => getOrderStatus(order) === "PENDING"
    );

    const confirmedOrders = orders.filter(
        (order) => getOrderStatus(order) === "CONFIRMED"
    );

    const processingOrders = orders.filter(
        (order) => getOrderStatus(order) === "PROCESSING"
    );

    const outForDeliveryOrders = orders.filter(
        (order) => getOrderStatus(order) === "OUT FOR DELIVERY"
    );

    const deliveredOrders = orders.filter(
        (order) => getOrderStatus(order) === "DELIVERED"
    );

    const cancelledOrders = orders.filter(
        (order) => getOrderStatus(order) === "CANCELLED"
    );

    // SALES ANALYTICS
    const today = new Date();

    const todayDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    const validSalesOrders = orders.filter(
        (order) => getOrderStatus(order) !== "CANCELLED"
    );

    const totalSalesRevenue = validSalesOrders.reduce(
        (total, order) =>
            total + Number(order.totalAmount || 0),
        0
    );

    // TODAY'S ORDERS
    const todayOrders = validSalesOrders.filter((order) => {
        if (!order.createdAt) return false;

        const orderDate = new Date(order.createdAt);

        if (Number.isNaN(orderDate.getTime())) return false;

        const formattedDate =
            orderDate.getFullYear() + "-" +
            String(orderDate.getMonth() + 1).padStart(2, "0") + "-" +
            String(orderDate.getDate()).padStart(2, "0");

        return formattedDate === todayDate;
    });

    const todaySales = todayOrders.reduce(
        (total, order) =>
            total + Number(order.totalAmount || 0),
        0
    );

    // MONTHLY SALES ANALYTICS - LAST SIX MONTHS
    const monthlySales = [];

    for (let i = 5; i >= 0; i--) {
        const monthDate = new Date(
            today.getFullYear(),
            today.getMonth() - i,
            1
        );

        const month = monthDate.getMonth();
        const year = monthDate.getFullYear();

        const monthOrders = validSalesOrders.filter((order) => {
            if (!order.createdAt) return false;

            const orderDate = new Date(order.createdAt);

            if (Number.isNaN(orderDate.getTime())) return false;

            return (
                orderDate.getMonth() === month &&
                orderDate.getFullYear() === year
            );
        });

        const revenue = monthOrders.reduce(
            (total, order) =>
                total + Number(order.totalAmount || 0),
            0
        );

        monthlySales.push({
            month: monthDate.toLocaleString("en-IN", {
                month: "short"
            }),
            year: year,
            revenue: revenue,
            orderCount: monthOrders.length
        });
    }

    const maxMonthlyRevenue = Math.max(
        ...monthlySales.map((item) => item.revenue),
        1
    );

    const sixMonthRevenue = monthlySales.reduce(
        (total, item) => total + item.revenue,
        0
    );

    const sixMonthOrders = monthlySales.reduce(
        (total, item) => total + item.orderCount,
        0
    );

    // ADVANCED SALES ANALYTICS
    const averageOrderValue =
        validSalesOrders.length > 0
            ? totalSalesRevenue / validSalesOrders.length
            : 0;

    const retailOrders = validSalesOrders.filter(
        (order) =>
            String(order.pricingMode || "RETAIL").toUpperCase() === "RETAIL"
    );

    const wholesaleOrders = validSalesOrders.filter(
        (order) =>
            String(order.pricingMode || "").toUpperCase() === "WHOLESALE"
    );

    const retailRevenue = retailOrders.reduce(
        (total, order) => total + Number(order.totalAmount || 0),
        0
    );

    const wholesaleRevenue = wholesaleOrders.reduce(
        (total, order) => total + Number(order.totalAmount || 0),
        0
    );

    // SALES BY PAYMENT MODE
    const paymentSales = {};

    validSalesOrders.forEach((order) => {
        const paymentMode = order.paymentMode || "Not Specified";

        if (!paymentSales[paymentMode]) {
            paymentSales[paymentMode] = {
                count: 0,
                revenue: 0
            };
        }

        paymentSales[paymentMode].count += 1;
        paymentSales[paymentMode].revenue +=
            Number(order.totalAmount || 0);
    });

    const paymentSalesList = Object.entries(paymentSales);

    // TOP-SELLING PRODUCTS
    const productSales = {};

    validSalesOrders.forEach((order) => {
        if (!Array.isArray(order.items)) return;

        order.items.forEach((item) => {
            const productId =
                item.productId ??
                item.product?.productId ??
                item.id ??
                item.product?.id;

            const matchingProduct = products.find(
                (product) =>
                    String(product.productId) === String(productId)
            );

            const productName =
                item.productName ||
                item.name ||
                item.product?.productName ||
                matchingProduct?.productName ||
                (productId ? `Product #${productId}` : "Unknown Product");

            const key = String(productId ?? productName);

            const quantity = Number(
                item.quantity ?? item.orderQuantity ?? 0
            );

            const unitPrice = Number(
                item.unitPrice ??
                item.price ??
                item.product?.retailPrice ??
                0
            );

            if (!productSales[key]) {
                productSales[key] = {
                    productName: productName,
                    quantity: 0,
                    revenue: 0
                };
            }

            productSales[key].quantity += quantity;
            productSales[key].revenue += quantity * unitPrice;
        });
    });

    const topSellingProducts = Object.values(productSales)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

    // LAST SEVEN DAYS SALES
    const dailySales = [];

    for (let i = 6; i >= 0; i--) {
        const date = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate() - i
        );

        const dateKey =
            date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");

        const dayOrders = validSalesOrders.filter((order) => {
            if (!order.createdAt) return false;

            const orderDate = new Date(order.createdAt);

            if (Number.isNaN(orderDate.getTime())) return false;

            const orderKey =
                orderDate.getFullYear() + "-" +
                String(orderDate.getMonth() + 1).padStart(2, "0") + "-" +
                String(orderDate.getDate()).padStart(2, "0");

            return orderKey === dateKey;
        });

        const revenue = dayOrders.reduce(
            (total, order) =>
                total + Number(order.totalAmount || 0),
            0
        );

        dailySales.push({
            date: date,
            label: date.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short"
            }),
            revenue: revenue,
            orderCount: dayOrders.length
        });
    }

    const maxDailyRevenue = Math.max(
        ...dailySales.map((item) => item.revenue),
        1
    );

    // STOCK STATUS
    const getStockStatus = (quantity) => {
        if (Number(quantity) === 0) return "Out of Stock";
        if (Number(quantity) <= 10) return "Low Stock";
        return "In Stock";
    };

    // FORMAT PRICE
    const formatPrice = (price) =>
        Number(price || 0).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

    // FORMAT DATE
    const formatDate = (dateValue) => {
        if (!dateValue) return "-";

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) return "-";

        return date.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    const getOrderId = (order) =>
        order.orderId ?? order.id ?? "-";

    const getOrderCustomer = (order) =>
        order.buyerName || order.customerName || "Customer";

    // SEARCH AND FILTER STOCK
    const filteredStockProducts = products.filter((product) => {
        const search = stockSearch.toLowerCase();

        const matchesSearch =
            (product.productName || "").toLowerCase().includes(search) ||
            (product.category || "").toLowerCase().includes(search);

        const quantity = Number(product.quantity || 0);

        const matchesFilter =
            stockFilter === "all" ||
            (stockFilter === "in" && quantity > 10) ||
            (stockFilter === "low" && quantity > 0 && quantity <= 10) ||
            (stockFilter === "out" && quantity === 0);

        return matchesSearch && matchesFilter;
    });

    // PRICE MANAGEMENT SEARCH AND CATEGORY FILTER
    const categories = [
        ...new Set(
            products.map((product) => product.category).filter(Boolean)
        )
    ].sort();

    const filteredPriceProducts = products.filter((product) => {
        const search = priceSearch.toLowerCase().trim();

        const matchesSearch =
            (product.productName || "").toLowerCase().includes(search) ||
            (product.category || "").toLowerCase().includes(search) ||
            (product.brand || "").toLowerCase().includes(search);

        const matchesCategory =
            priceCategory === "all" ||
            product.category === priceCategory;

        return matchesSearch && matchesCategory;
    });

    // PRODUCT LIST SEARCH AND CATEGORY FILTER
    const productCategories = [
        ...new Set(products.map((product) => product.category).filter(Boolean))
    ].sort();

    const visibleProducts = products.filter((product) => {
        const search = productSearch.trim().toLowerCase();

        const matchesSearch = [
            product.productName,
            product.category,
            product.brand,
            String(product.productId)
        ].some((value) => (value || "").toLowerCase().includes(search));

        return (
            matchesSearch &&
            (productCategory === "all" || product.category === productCategory)
        );
    });

    // CREDIT ACCOUNT SEARCH
    const filteredCreditAccounts = creditAccounts.filter((account) => {
        const search = creditSearch.trim().toLowerCase();

        return (
            (account.customerName || "").toLowerCase().includes(search) ||
            (account.customerPhone || "").toLowerCase().includes(search)
        );
    });

    const totalCreditOutstanding = creditAccounts.reduce(
        (total, account) =>
            total + Number(account.outstandingBalance || 0),
        0
    );

    const approvedCreditAccounts = creditAccounts.filter(
        (account) => account.approved
    );

    const closeForm = () => {
        resetForm();
        setShowForm(false);
    };

    const pageTitles = {
        overview: "Dashboard Overview",
        orders: "Order Management",
        stock: "Stock Management",
        prices: "Price Management",
        customers: "Customer Management",
        credit: "Customer Credit Management"
    };

    // LOGIN SCREEN
    if (!isAuthenticated) {
        return (
            <div className="admin-dashboard admin-login">
                <div className="admin-form-section">
                    <h1>Admin Login</h1>
                    <p>Wholesale Kiranam Store Management</p>

                    <form onSubmit={handleAdminLogin}>
                        <div className="admin-form-grid">
                            <input
                                type="text"
                                placeholder="Admin Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />

                            <input
                                type="password"
                                placeholder="Admin Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {loginError && (
                            <p style={{ color: "red" }}>{loginError}</p>
                        )}

                        <button type="submit" disabled={loginLoading}>
                            {loginLoading ? "Logging in..." : "Login"}
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">

            {/* HEADER */}
            {activeTab !== "products" && (
                <div className="pm-header">
                    <h1 className="pm-title">{pageTitles[activeTab]}</h1>

                    <div className="pm-toolbar-actions">
                        <button
                            type="button"
                            className="pm-btn"
                            onClick={refreshDashboard}
                        >
                            Refresh
                        </button>

                        <button
                            type="button"
                            className="pm-btn"
                            onClick={handleAdminLogout}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            )}

            {/* TABS */}
            <div className="admin-tabs">

                <button
                    className={activeTab === "overview" ? "active" : ""}
                    onClick={() => {
                        setMessage("");
                        setActiveTab("overview");
                    }}
                >
                    Dashboard Overview
                </button>

                <button
                    className={activeTab === "products" ? "active" : ""}
                    onClick={() => {
                        setMessage("");
                        setActiveTab("products");
                    }}
                >
                    Product Management
                </button>

                <button
                    className={activeTab === "orders" ? "active" : ""}
                    onClick={() => {
                        setMessage("");
                        setActiveTab("orders");
                    }}
                >
                    Order Management
                </button>

                <button
                    className={activeTab === "stock" ? "active" : ""}
                    onClick={() => {
                        setMessage("");
                        setActiveTab("stock");
                    }}
                >
                    Stock Management
                </button>

                <button
                    className={activeTab === "prices" ? "active" : ""}
                    onClick={() => {
                        setMessage("");
                        setActiveTab("prices");
                    }}
                >
                    Price Management
                </button>

                <button
                    className={activeTab === "customers" ? "active" : ""}
                    onClick={() => {
                        setMessage("");
                        setActiveTab("customers");
                    }}
                >
                    Customer Management
                </button>

                <button
                    className={activeTab === "credit" ? "active" : ""}
                    onClick={() => {
                        setCreditMessage("");
                        setActiveTab("credit");
                        loadCreditAccounts();
                    }}
                >
                    Credit Management
                </button>

            </div>

            {message && (
                <div className="admin-message">
                    {message}
                </div>
            )}

            {/* DASHBOARD OVERVIEW */}
            {activeTab === "overview" && (
                <div className="dashboard-overview">

                    <div className="admin-stats">

                        <div className="admin-stat-card">
                            <h2>{products.length}</h2>
                            <p>Total Products</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{totalStock}</h2>
                            <p>Total Stock Units</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{lowStockProducts.length}</h2>
                            <p>Low Stock Products</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{outOfStockProducts.length}</h2>
                            <p>Out of Stock Products</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{ordersLoading ? "..." : totalOrders}</h2>
                            <p>Total Orders</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{ordersLoading ? "..." : pendingOrders.length}</h2>
                            <p>Pending Orders</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{ordersLoading ? "..." : confirmedOrders.length}</h2>
                            <p>Confirmed Orders</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{ordersLoading ? "..." : processingOrders.length}</h2>
                            <p>Processing Orders</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{ordersLoading ? "..." : outForDeliveryOrders.length}</h2>
                            <p>Out for Delivery Orders</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{ordersLoading ? "..." : deliveredOrders.length}</h2>
                            <p>Delivered Orders</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{ordersLoading ? "..." : cancelledOrders.length}</h2>
                            <p>Cancelled Orders</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{ordersLoading ? "..." : formatPrice(totalSalesRevenue)}</h2>
                            <p>Total Sales Revenue</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{ordersLoading ? "..." : formatPrice(todaySales)}</h2>
                            <p>Today's Sales</p>
                        </div>

                        <div className="admin-stat-card">
                            <h2>{ordersLoading ? "..." : todayOrders.length}</h2>
                            <p>Today's Orders</p>
                        </div>

                    </div>

                    {/* MONTHLY SALES ANALYTICS */}
                    <div className="admin-form-section monthly-sales-section">

                        <h2>Monthly Sales Analytics</h2>
                        <p>Sales performance for the last six months.</p>

                        {ordersLoading ? (
                            <p>Loading monthly sales...</p>
                        ) : (
                            <>
                                <div className="monthly-sales-summary">

                                    <div className="monthly-sales-card">
                                        <h3>{formatPrice(sixMonthRevenue)}</h3>
                                        <p>Six-Month Sales Revenue</p>
                                    </div>

                                    <div className="monthly-sales-card">
                                        <h3>{sixMonthOrders}</h3>
                                        <p>Six-Month Orders</p>
                                    </div>

                                </div>

                                <h3>Monthly Revenue Chart</h3>

                                <div className="monthly-chart">

                                    {monthlySales.map((item) => {
                                        const barHeight =
                                            (item.revenue / maxMonthlyRevenue) * 100;

                                        return (
                                            <div
                                                className="monthly-chart-column"
                                                key={`${item.month}-${item.year}`}
                                            >
                                                <strong>{formatPrice(item.revenue)}</strong>

                                                <div className="monthly-chart-bar-area">
                                                    <div
                                                        className="monthly-chart-bar"
                                                        style={{ height: `${barHeight}%` }}
                                                        title={`${item.month} ${item.year}: ${formatPrice(item.revenue)}`}
                                                    ></div>
                                                </div>

                                                <strong>{item.month} {item.year}</strong>
                                                <span>{item.orderCount} orders</span>
                                            </div>
                                        );
                                    })}

                                </div>
                            </>
                        )}

                    </div>

                    {/* ADVANCED SALES ANALYTICS */}
                    <div className="admin-form-section advanced-sales-section">

                        <h2>Sales & Revenue Analytics</h2>

                        <p>
                            Detailed analysis of store revenue, customer orders,
                            payment methods and best-selling products.
                        </p>

                        {ordersLoading ? (
                            <p>Loading sales analytics...</p>
                        ) : (
                            <>

                                <div className="advanced-sales-summary">

                                    <div className="advanced-sales-card">
                                        <h3>{formatPrice(totalSalesRevenue)}</h3>
                                        <p>Total Order Revenue</p>
                                    </div>

                                    <div className="advanced-sales-card">
                                        <h3>{validSalesOrders.length}</h3>
                                        <p>Non-Cancelled Orders</p>
                                    </div>

                                    <div className="advanced-sales-card">
                                        <h3>{formatPrice(averageOrderValue)}</h3>
                                        <p>Average Order Value</p>
                                    </div>

                                    <div className="advanced-sales-card">
                                        <h3>{formatPrice(todaySales)}</h3>
                                        <p>Today's Order Revenue</p>
                                    </div>

                                </div>

                                <div className="analytics-panel">
                                    <h3>Retail vs Wholesale Sales</h3>

                                    <div className="analytics-comparison">

                                        <div>
                                            <h4>Retail</h4>
                                            <strong>{formatPrice(retailRevenue)}</strong>
                                            <p>{retailOrders.length} orders</p>
                                        </div>

                                        <div>
                                            <h4>Wholesale</h4>
                                            <strong>{formatPrice(wholesaleRevenue)}</strong>
                                            <p>{wholesaleOrders.length} orders</p>
                                        </div>

                                    </div>
                                </div>

                                <div className="analytics-panel">
                                    <h3>Sales by Payment Mode</h3>

                                    {paymentSalesList.length === 0 ? (
                                        <p>No payment data available.</p>
                                    ) : (
                                        <div className="admin-table-wrapper">
                                            <table className="admin-table">
                                                <thead>
                                                    <tr>
                                                        <th>Payment Mode</th>
                                                        <th>Total Orders</th>
                                                        <th>Revenue</th>
                                                    </tr>
                                                </thead>

                                                <tbody>
                                                    {paymentSalesList.map(([mode, data]) => (
                                                        <tr key={mode}>
                                                            <td>{mode}</td>
                                                            <td>{data.count}</td>
                                                            <td>{formatPrice(data.revenue)}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>

                                <div className="analytics-panel">
                                    <h3>Top 5 Best-Selling Products</h3>

                                    {topSellingProducts.length === 0 ? (
                                        <p>No product sales data available.</p>
                                    ) : (
                                        <div className="admin-table-wrapper">
                                            <table className="admin-table">
                                                <thead>
                                                    <tr>
                                                        <th>Rank</th>
                                                        <th>Product Name</th>
                                                        <th>Quantity Sold</th>
                                                        <th>Sales Value</th>
                                                    </tr>
                                                </thead>

                                                <tbody>
                                                    {topSellingProducts.map((product, index) => (
                                                        <tr key={`${product.productName}-${index}`}>
                                                            <td>#{index + 1}</td>
                                                            <td>{product.productName}</td>
                                                            <td>{product.quantity}</td>
                                                            <td>{formatPrice(product.revenue)}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>

                                <div className="analytics-panel">
                                    <h3>Daily Sales – Last 7 Days</h3>

                                    <div className="daily-sales-chart">
                                        {dailySales.map((item) => {
                                            const barHeight =
                                                (item.revenue / maxDailyRevenue) * 100;

                                            return (
                                                <div
                                                    className="daily-sales-column"
                                                    key={item.label}
                                                >
                                                    <strong>{formatPrice(item.revenue)}</strong>

                                                    <div className="daily-sales-bar-area">
                                                        <div
                                                            className="daily-sales-bar"
                                                            style={{ height: `${barHeight}%` }}
                                                            title={`${item.label}: ${formatPrice(item.revenue)}`}
                                                        ></div>
                                                    </div>

                                                    <strong>{item.label}</strong>
                                                    <span>{item.orderCount} orders</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                            </>
                        )}

                    </div>

                    {/* QUICK ACTIONS */}
                    <div className="admin-form-section">
                        <h2>Quick Actions</h2>

                        <div className="admin-form-buttons">
                            <button onClick={() => setActiveTab("products")}>
                                Manage Products
                            </button>

                            <button onClick={() => setActiveTab("orders")}>
                                Manage Orders
                            </button>

                            <button onClick={() => setActiveTab("stock")}>
                                Manage Stock
                            </button>

                            <button onClick={() => setActiveTab("prices")}>
                                Manage Prices
                            </button>

                            <button onClick={() => setActiveTab("customers")}>
                                Manage Customers
                            </button>

                            <button onClick={() => {
                                setActiveTab("credit");
                                loadCreditAccounts();
                            }}>
                                Manage Customer Credit
                            </button>
                        </div>
                    </div>

                    {/* STOCK ALERTS */}
                    {(lowStockProducts.length > 0 ||
                        outOfStockProducts.length > 0) && (
                        <div className="admin-form-section">
                            <h2>Inventory Alerts</h2>

                            {lowStockProducts.map((product) => (
                                <p key={product.productId}>
                                    <strong>Low Stock:</strong>{" "}
                                    {product.productName} - {product.quantity} remaining
                                </p>
                            ))}

                            {outOfStockProducts.map((product) => (
                                <p key={product.productId}>
                                    <strong>Out of Stock:</strong>{" "}
                                    {product.productName}
                                </p>
                            ))}
                        </div>
                    )}

                    {/* RECENT ORDERS */}
                    <div className="admin-products-section">

                        <h2>Recent Orders</h2>

                        {ordersLoading ? (
                            <p>Loading orders...</p>
                        ) : orders.length === 0 ? (
                            <p>No orders available.</p>
                        ) : (
                            <div className="admin-table-wrapper">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Order ID</th>
                                            <th>Customer</th>
                                            <th>Order Date</th>
                                            <th>Items</th>
                                            <th>Total Amount</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {[...orders]
                                            .sort((a, b) => {
                                                const dateA = new Date(a.createdAt || 0).getTime();
                                                const dateB = new Date(b.createdAt || 0).getTime();
                                                return dateB - dateA;
                                            })
                                            .slice(0, 5)
                                            .map((order, index) => (
                                                <tr key={getOrderId(order) || index}>
                                                    <td>{getOrderId(order)}</td>
                                                    <td>{getOrderCustomer(order)}</td>
                                                    <td>{formatDate(order.createdAt)}</td>
                                                    <td>
                                                        {Array.isArray(order.items)
                                                            ? order.items.length
                                                            : "-"}
                                                    </td>
                                                    <td>{formatPrice(order.totalAmount)}</td>
                                                    <td>
                                                        <span className="stock-good">
                                                            {getOrderStatus(order)}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        <button
                            onClick={() => setActiveTab("orders")}
                            style={{ marginTop: "15px" }}
                        >
                            View All Orders
                        </button>

                    </div>

                </div>
            )}

            {/* PRODUCT MANAGEMENT */}
            {activeTab === "products" && (
                <div className="pm">

                    <h1 className="pm-title">Product Management</h1>

                    <div className="pm-toolbar">
                        <input
                            className="pm-search"
                            type="search"
                            placeholder="Search products..."
                            aria-label="Search products"
                            value={productSearch}
                            onChange={(e) => setProductSearch(e.target.value)}
                        />

                        <select
                            className="pm-filter"
                            aria-label="Filter by category"
                            value={productCategory}
                            onChange={(e) => setProductCategory(e.target.value)}
                        >
                            <option value="all">All Categories</option>
                            {productCategories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>

                        <div className="pm-toolbar-actions">
                            <button type="button" className="pm-btn" onClick={refreshDashboard}>
                                Refresh
                            </button>

                            <button type="button" className="pm-btn" onClick={handleAdminLogout}>
                                Logout
                            </button>

                            <button
                                type="button"
                                className="pm-btn pm-btn-primary"
                                onClick={() => {
                                    resetForm();
                                    setShowForm(true);
                                }}
                            >
                                + Add New Product
                            </button>
                        </div>
                    </div>

                    <div className="pm-stats">
                        <div className="pm-stat">
                            <span>Total Products</span>
                            <strong>{products.length}</strong>
                        </div>

                        <div className="pm-stat pm-stat-gold">
                            <span>Total Stock Units</span>
                            <strong>{totalStock}</strong>
                        </div>

                        <div className="pm-stat pm-stat-red">
                            <span>Low Stock Products</span>
                            <strong>{lowStockProducts.length}</strong>
                        </div>
                    </div>

                    {showForm && (
                        <div className="pm-card pm-form">
                            <h2>{editingId ? "Update Product" : "Add New Product"}</h2>

                            <form onSubmit={handleSubmit}>
                                <div className="pm-form-grid">

                                    <label>
                                        Product Name *
                                        <input name="productName" value={form.productName} onChange={handleChange} required />
                                    </label>

                                    <label>
                                        Category *
                                        <input name="category" value={form.category} onChange={handleChange} required />
                                    </label>

                                    <label>
                                        Brand
                                        <input name="brand" value={form.brand} onChange={handleChange} />
                                    </label>

                                    <label>
                                        Retail Price *
                                        <input name="retailPrice" type="number" min="0" step="0.01" value={form.retailPrice} onChange={handleChange} required />
                                    </label>

                                    <label>
                                        Wholesale Price *
                                        <input name="wholesalePrice" type="number" min="0" step="0.01" value={form.wholesalePrice} onChange={handleChange} required />
                                    </label>

                                    <label>
                                        Purchase Price (Cost)
                                        <input name="purchasePrice" type="number" min="0" step="0.01" value={form.purchasePrice} onChange={handleChange} />
                                    </label>

                                    <label>
                                        Stock Quantity *
                                        <input name="quantity" type="number" min="0" step="1" value={form.quantity} onChange={handleChange} required />
                                    </label>

                                    <label>
                                        HSN Code
                                        <input name="hsn" value={form.hsn} onChange={handleChange} />
                                    </label>

                                    <label>
                                        Case Quantity
                                        <input name="caseQty" type="number" min="0" value={form.caseQty} onChange={handleChange} />
                                    </label>

                                    <label>
                                        Pack Label
                                        <input name="packLabel" value={form.packLabel} onChange={handleChange} />
                                    </label>

                                    <label>
                                        MRP
                                        <input name="mrp" type="number" min="0" step="0.01" value={form.mrp} onChange={handleChange} />
                                    </label>

                                </div>

                                <div className="pm-form-actions">
                                    <button type="button" className="pm-btn" onClick={closeForm}>
                                        Cancel
                                    </button>

                                    <button type="submit" className="pm-btn pm-btn-primary">
                                        {editingId ? "Update Product" : "Add Product"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    <div className="pm-card">
                        {loading ? (
                            <p className="pm-empty">Loading products...</p>
                        ) : (
                            <div className="pm-table-scroll">
                                <table className="pm-table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Image</th>
                                            <th>Product Name</th>
                                            <th>Category</th>
                                            <th>Brand</th>
                                            <th>Retail Price</th>
                                            <th>Wholesale Price</th>
                                            <th>Stock</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {visibleProducts.map((product) => (
                                            <tr key={product.productId}>
                                                <td>{product.productId}</td>

                                                <td>
                                                    <img
                                                        className="pm-image"
                                                        src={`/images/product-${product.productId}.jpg`}
                                                        alt={product.productName}
                                                        onError={(e) => {
                                                            e.currentTarget.style.visibility = "hidden";
                                                        }}
                                                    />
                                                </td>

                                                <td className="pm-name">{product.productName}</td>
                                                <td>{product.category}</td>
                                                <td>{product.brand || "-"}</td>
                                                <td>{formatPrice(product.retailPrice)}</td>
                                                <td>{formatPrice(product.wholesalePrice)}</td>
                                                <td>{product.quantity}</td>

                                                <td>
                                                    <div className="pm-row-actions">
                                                        <button
                                                            type="button"
                                                            className="edit-btn"
                                                            onClick={() => editProduct(product)}
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="delete-btn"
                                                            onClick={() => deleteProduct(product.productId)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}

                                        {visibleProducts.length === 0 && (
                                            <tr>
                                                <td colSpan="9" className="pm-empty">
                                                    No products found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* ORDER MANAGEMENT */}
            {activeTab === "orders" && <AdminOrders />}

            {/* CUSTOMER MANAGEMENT */}
            {activeTab === "customers" && (
                <AdminCustomers orders={orders} />
            )}

            {/* STOCK MANAGEMENT */}
            {activeTab === "stock" && (
                <div className="stock-management">

                    <div className="pm-stats pm-stats-4">
                        <div className="pm-stat">
                            <span>Total Products</span>
                            <strong>{products.length}</strong>
                        </div>

                        <div className="pm-stat">
                            <span>Total Stock Units</span>
                            <strong>{totalStock}</strong>
                        </div>

                        <div className="pm-stat pm-stat-gold">
                            <span>Low Stock Products</span>
                            <strong>{lowStockProducts.length}</strong>
                        </div>

                        <div className="pm-stat pm-stat-red">
                            <span>Out of Stock</span>
                            <strong>{outOfStockProducts.length}</strong>
                        </div>
                    </div>

                    {lowStockProducts.length > 0 && (
                        <div className="stock-alert">
                            <h3>Low Stock Alert</h3>
                            {lowStockProducts.map((product) => (
                                <p key={product.productId}>
                                    {product.productName} — {product.quantity} units remaining
                                </p>
                            ))}
                        </div>
                    )}

                    {outOfStockProducts.length > 0 && (
                        <div className="stock-out-alert">
                            <h3>Out of Stock Alert</h3>
                            {outOfStockProducts.map((product) => (
                                <p key={product.productId}>
                                    {product.productName} — No stock available
                                </p>
                            ))}
                        </div>
                    )}

                    <div className="pm-toolbar">
                        <input
                            className="pm-search"
                            type="search"
                            placeholder="Search product or category..."
                            value={stockSearch}
                            onChange={(e) => setStockSearch(e.target.value)}
                        />

                        <select
                            className="pm-filter"
                            value={stockFilter}
                            onChange={(e) => setStockFilter(e.target.value)}
                        >
                            <option value="all">All Products</option>
                            <option value="in">In Stock</option>
                            <option value="low">Low Stock</option>
                            <option value="out">Out of Stock</option>
                        </select>
                    </div>

                    {loading ? (
                        <p>Loading stock...</p>
                    ) : (
                        <div className="pm-card pm-table-scroll">
                            <table className="pm-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Product</th>
                                        <th>Category</th>
                                        <th>Current Stock</th>
                                        <th>Status</th>
                                        <th>Set Quantity</th>
                                        <th>Add Stock</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredStockProducts.map((product) => (
                                        <tr key={product.productId}>
                                            <td>{product.productId}</td>

                                            <td>
                                                <div className="pm-product">
                                                    <img
                                                        className="pm-image"
                                                        src={`/images/product-${product.productId}.jpg`}
                                                        alt={product.productName}
                                                        onError={(e) => {
                                                            e.currentTarget.style.visibility = "hidden";
                                                        }}
                                                    />
                                                    <span>{product.productName}</span>
                                                </div>
                                            </td>

                                            <td>{product.category}</td>
                                            <td>{product.quantity}</td>

                                            <td>
                                                <span className={
                                                    Number(product.quantity) === 0
                                                        ? "stock-out"
                                                        : Number(product.quantity) <= 10
                                                            ? "stock-low"
                                                            : "stock-good"
                                                }>
                                                    {getStockStatus(product.quantity)}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="pm-inline">
                                                    <input
                                                        className="stock-input"
                                                        type="number"
                                                        min="0"
                                                        step="1"
                                                        placeholder="Exact qty"
                                                        value={stockValues[product.productId] ?? ""}
                                                        onChange={(e) =>
                                                            setStockValues({
                                                                ...stockValues,
                                                                [product.productId]: e.target.value
                                                            })
                                                        }
                                                    />

                                                    <button
                                                        className="stock-update-btn"
                                                        onClick={() => updateStock(product)}
                                                    >
                                                        Update
                                                    </button>
                                                </div>
                                            </td>

                                            <td>
                                                <div className="pm-inline">
                                                    <input
                                                        className="stock-input"
                                                        type="number"
                                                        min="1"
                                                        step="1"
                                                        placeholder="Add qty"
                                                        value={restockValues[product.productId] ?? ""}
                                                        onChange={(e) =>
                                                            setRestockValues({
                                                                ...restockValues,
                                                                [product.productId]: e.target.value
                                                            })
                                                        }
                                                    />

                                                    <button
                                                        className="restock-btn"
                                                        onClick={() => restockProduct(product)}
                                                    >
                                                        Restock
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredStockProducts.length === 0 && (
                                        <tr>
                                            <td colSpan="7">No products found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <p className="stock-result-count">
                        Showing {filteredStockProducts.length} of {products.length} products
                    </p>

                </div>
            )}

            {/* PRICE MANAGEMENT */}
            {activeTab === "prices" && (
                <div className="price-management">

                    <div className="pm-toolbar">
                        <input
                            className="pm-search"
                            type="search"
                            placeholder="Search product, brand or category..."
                            value={priceSearch}
                            onChange={(e) => setPriceSearch(e.target.value)}
                        />

                        <select
                            className="pm-filter"
                            value={priceCategory}
                            onChange={(e) => setPriceCategory(e.target.value)}
                        >
                            <option value="all">All Categories</option>

                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    <p className="stock-result-count">
                        Showing {filteredPriceProducts.length} of {products.length} products
                    </p>

                    {loading ? (
                        <p>Loading prices...</p>
                    ) : (
                        <div className="pm-card pm-table-scroll">
                            <table className="pm-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Product</th>
                                        <th>Purchase Cost</th>
                                        <th>Retail Price</th>
                                        <th>Wholesale Price</th>
                                        <th>MRP</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredPriceProducts.map((product) => {
                                        const values = priceValues[product.productId] || {
                                            purchasePrice: "",
                                            retailPrice: "",
                                            wholesalePrice: "",
                                            mrp: ""
                                        };

                                        return (
                                            <tr key={product.productId}>
                                                <td>{product.productId}</td>

                                                <td>
                                                    <div className="pm-product">
                                                        <img
                                                            className="pm-image"
                                                            src={`/images/product-${product.productId}.jpg`}
                                                            alt={product.productName}
                                                            onError={(e) => {
                                                                e.currentTarget.style.visibility = "hidden";
                                                            }}
                                                        />
                                                        <span>{product.productName}</span>
                                                    </div>
                                                </td>

                                                <td>
                                                    <div className="pm-current">
                                                        Now: {product.purchasePrice == null
                                                            ? "Not set"
                                                            : formatPrice(product.purchasePrice)}
                                                    </div>

                                                    <input
                                                        className="price-input"
                                                        type="number"
                                                        min="0"
                                                        step="0.01"
                                                        placeholder="Purchase Cost"
                                                        value={values.purchasePrice}
                                                        onChange={(e) =>
                                                            setPriceValues({
                                                                ...priceValues,
                                                                [product.productId]: {
                                                                    ...values,
                                                                    purchasePrice: e.target.value
                                                                }
                                                            })
                                                        }
                                                    />
                                                </td>

                                                <td>
                                                    <div className="pm-current">
                                                        Now: {formatPrice(product.retailPrice)}
                                                    </div>

                                                    <input
                                                        className="price-input"
                                                        type="number"
                                                        min="0"
                                                        step="0.01"
                                                        placeholder="Retail"
                                                        value={values.retailPrice}
                                                        onChange={(e) =>
                                                            setPriceValues({
                                                                ...priceValues,
                                                                [product.productId]: {
                                                                    ...values,
                                                                    retailPrice: e.target.value
                                                                }
                                                            })
                                                        }
                                                    />
                                                </td>

                                                <td>
                                                    <div className="pm-current">
                                                        Now: {formatPrice(product.wholesalePrice)}
                                                    </div>

                                                    <input
                                                        className="price-input"
                                                        type="number"
                                                        min="0"
                                                        step="0.01"
                                                        placeholder="Wholesale"
                                                        value={values.wholesalePrice}
                                                        onChange={(e) =>
                                                            setPriceValues({
                                                                ...priceValues,
                                                                [product.productId]: {
                                                                    ...values,
                                                                    wholesalePrice: e.target.value
                                                                }
                                                            })
                                                        }
                                                    />
                                                </td>

                                                <td>
                                                    <div className="pm-current">
                                                        Now: {product.mrp == null
                                                            ? "Not set"
                                                            : formatPrice(product.mrp)}
                                                    </div>

                                                    <input
                                                        className="price-input"
                                                        type="number"
                                                        min="0"
                                                        step="0.01"
                                                        placeholder="New MRP"
                                                        value={values.mrp}
                                                        onChange={(e) =>
                                                            setPriceValues({
                                                                ...priceValues,
                                                                [product.productId]: {
                                                                    ...values,
                                                                    mrp: e.target.value
                                                                }
                                                            })
                                                        }
                                                    />
                                                </td>

                                                <td>
                                                    <button
                                                        className="price-update-btn"
                                                        onClick={() => updatePrices(product)}
                                                    >
                                                        Save
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}

                                    {filteredPriceProducts.length === 0 && (
                                        <tr>
                                            <td colSpan="7">
                                                No matching products found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}

            {/* CUSTOMER CREDIT MANAGEMENT */}
            {activeTab === "credit" && (
                <div className="credit-management">

                    <div className="admin-form-section">
                        <h2>Customer Credit Overview</h2>

                        <div className="admin-stats">
                            <div className="admin-stat-card">
                                <h2>{creditAccounts.length}</h2>
                                <p>Total Credit Accounts</p>
                            </div>

                            <div className="admin-stat-card">
                                <h2>{approvedCreditAccounts.length}</h2>
                                <p>Approved Customers</p>
                            </div>

                            <div className="admin-stat-card">
                                <h2>{formatPrice(totalCreditOutstanding)}</h2>
                                <p>Total Outstanding Credit</p>
                            </div>
                        </div>
                    </div>

                    {/* REGISTER CUSTOMER */}
                    <div className="admin-form-section">
                        <h2>Register Customer for Credit</h2>

                        <p>
                            Register a customer and assign a credit limit.
                            The customer must be approved before using Credit (Pay Later).
                        </p>

                        <form onSubmit={handleCreditAccountSubmit}>
                            <div className="admin-form-grid">

                                <input
                                    type="text"
                                    placeholder="Customer Name"
                                    value={creditForm.customerName}
                                    onChange={(e) =>
                                        setCreditForm({
                                            ...creditForm,
                                            customerName: e.target.value
                                        })
                                    }
                                    required
                                />

                                <input
                                    type="tel"
                                    placeholder="10-digit Phone Number"
                                    maxLength="10"
                                    value={creditForm.customerPhone}
                                    onChange={(e) =>
                                        setCreditForm({
                                            ...creditForm,
                                            customerPhone: e.target.value.replace(/\D/g, "")
                                        })
                                    }
                                    required
                                />

                                <input
                                    type="number"
                                    placeholder="Credit Limit (₹)"
                                    min="1"
                                    step="0.01"
                                    value={creditForm.creditLimit}
                                    onChange={(e) =>
                                        setCreditForm({
                                            ...creditForm,
                                            creditLimit: e.target.value
                                        })
                                    }
                                    required
                                />

                            </div>

                            <button type="submit">
                                Register Credit Customer
                            </button>
                        </form>
                    </div>

                    {creditMessage && (
                        <div className="admin-message">
                            {creditMessage}
                        </div>
                    )}

                    {/* CUSTOMER CREDIT ACCOUNTS */}
                    <div className="admin-form-section">
                        <h2>Customer Credit Accounts</h2>

                        <div className="pm-toolbar">
                            <input
                                className="pm-search"
                                type="search"
                                placeholder="Search customer name or phone..."
                                value={creditSearch}
                                onChange={(e) => setCreditSearch(e.target.value)}
                            />

                            <button
                                type="button"
                                className="pm-btn"
                                onClick={loadCreditAccounts}
                            >
                                Refresh Accounts
                            </button>
                        </div>

                        {creditLoading ? (
                            <p>Loading credit accounts...</p>
                        ) : (
                            <div className="admin-table-wrapper">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Customer</th>
                                            <th>Phone</th>
                                            <th>Credit Limit</th>
                                            <th>Outstanding</th>
                                            <th>Available Credit</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {filteredCreditAccounts.map((account) => {
                                            const limit = Number(account.creditLimit || 0);
                                            const outstanding = Number(account.outstandingBalance || 0);
                                            const available = limit - outstanding;

                                            return (
                                                <tr key={account.id}>
                                                    <td>{account.id}</td>
                                                    <td>{account.customerName}</td>
                                                    <td>{account.customerPhone}</td>
                                                    <td>{formatPrice(limit)}</td>
                                                    <td>{formatPrice(outstanding)}</td>
                                                    <td>{formatPrice(available)}</td>

                                                    <td>
                                                        <span className={
                                                            account.approved
                                                                ? "stock-good"
                                                                : "stock-low"
                                                        }>
                                                            {account.approved ? "Approved" : "Not Approved"}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <div className="pm-row-actions">
                                                            <button
                                                                type="button"
                                                                className={
                                                                    account.approved
                                                                        ? "delete-btn"
                                                                        : "credit-approve-btn"
                                                                }
                                                                onClick={() =>
                                                                    updateCreditApproval(
                                                                        account,
                                                                        !account.approved
                                                                    )
                                                                }
                                                            >
                                                                {account.approved ? "Revoke" : "Approve"}
                                                            </button>

                                                            <button
                                                                type="button"
                                                                className="credit-payment-btn"
                                                                onClick={() =>
                                                                    loadCreditPayments(account)
                                                                }
                                                            >
                                                                Payments
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}

                                        {filteredCreditAccounts.length === 0 && (
                                            <tr>
                                                <td colSpan="8">
                                                    No customer credit accounts found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* SELECTED CUSTOMER REPAYMENT AND HISTORY */}
                    {selectedCreditAccount && (
                        <div className="admin-form-section">

                            <h2>
                                Repayment – {selectedCreditAccount.customerName}
                            </h2>

                            <p>
                                Phone: {selectedCreditAccount.customerPhone}
                            </p>

                            <p>
                                Current Outstanding:{" "}
                                <strong>
                                    {formatPrice(selectedCreditAccount.outstandingBalance)}
                                </strong>
                            </p>

                            <form onSubmit={handleRepaymentSubmit}>
                                <div className="admin-form-grid">

                                    <input
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        placeholder="Repayment Amount (₹)"
                                        value={repaymentForm.amount}
                                        onChange={(e) =>
                                            setRepaymentForm({
                                                ...repaymentForm,
                                                amount: e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <select
                                        value={repaymentForm.paymentMethod}
                                        onChange={(e) =>
                                            setRepaymentForm({
                                                ...repaymentForm,
                                                paymentMethod: e.target.value
                                            })
                                        }
                                    >
                                        <option value="Cash">Cash</option>
                                        <option value="UPI">UPI</option>
                                        <option value="Bank Transfer">Bank Transfer</option>
                                    </select>

                                    <input
                                        type="text"
                                        placeholder="Reference Number (Optional)"
                                        value={repaymentForm.referenceNumber}
                                        onChange={(e) =>
                                            setRepaymentForm({
                                                ...repaymentForm,
                                                referenceNumber: e.target.value
                                            })
                                        }
                                    />

                                    <input
                                        type="text"
                                        placeholder="Notes (Optional)"
                                        value={repaymentForm.notes}
                                        onChange={(e) =>
                                            setRepaymentForm({
                                                ...repaymentForm,
                                                notes: e.target.value
                                            })
                                        }
                                    />

                                </div>

                                <div className="admin-form-buttons">
                                    <button type="submit">
                                        Record Repayment
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedCreditAccount(null);
                                            setCreditPayments([]);
                                            setCreditMessage("");
                                        }}
                                    >
                                        Close
                                    </button>
                                </div>
                            </form>

                            <h3>Payment History</h3>

                            {creditPayments.length === 0 ? (
                                <p>No repayment history available.</p>
                            ) : (
                                <div className="admin-table-wrapper">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Payment ID</th>
                                                <th>Amount</th>
                                                <th>Payment Method</th>
                                                <th>Date</th>
                                                <th>Reference</th>
                                                <th>Notes</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {creditPayments.map((payment) => (
                                                <tr key={payment.id}>
                                                    <td>{payment.id}</td>
                                                    <td>{formatPrice(payment.amount)}</td>
                                                    <td>{payment.paymentMethod || "-"}</td>
                                                    <td>{formatDate(payment.paymentDate)}</td>
                                                    <td>{payment.referenceNumber || "-"}</td>
                                                    <td>{payment.notes || "-"}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                        </div>
                    )}

                </div>
            )}

        </div>
    );
}

export default AdminDashboard;
