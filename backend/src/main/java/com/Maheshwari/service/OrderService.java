
package com.Maheshwari.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.Maheshwari.entity.OrderItem;
import com.Maheshwari.entity.Product;
import com.Maheshwari.entity.StoreOrder;
import com.Maheshwari.entity.CustomerCreditAccount;
import com.Maheshwari.repository.ProductRepository;
import com.Maheshwari.repository.StoreOrderRepository;
import com.Maheshwari.repository.CustomerCreditRepository;

@Service
public class OrderService {

    @Autowired
    private StoreOrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CustomerCreditRepository creditRepository;

    // Place a customer order
    @Transactional
    public StoreOrder placeOrder(StoreOrder order) {

        // Check session ID
        if (order.getSessionId() == null ||
            order.getSessionId().trim().isEmpty()) {

            throw new IllegalArgumentException(
                "Session ID is required");
        }

        // Prevent duplicate orders
        if (orderRepository.existsBySessionId(order.getSessionId())) {

            throw new IllegalArgumentException(
                "An order already exists for this session ID");
        }

        // Check whether order contains products
        if (order.getItems() == null ||
            order.getItems().isEmpty()) {

            throw new IllegalArgumentException(
                "Order must contain at least one product");
        }

        // Validate pricing mode
        String mode = order.getPricingMode();

        if (mode == null ||
            (!mode.equalsIgnoreCase("RETAIL") &&
             !mode.equalsIgnoreCase("WHOLESALE"))) {

            throw new IllegalArgumentException(
                "Pricing mode must be RETAIL or WHOLESALE");
        }

        BigDecimal total = BigDecimal.ZERO;

        // Keep products for stock update after validation
        List<Product> products = new ArrayList<>();

        // Process each order item
        for (OrderItem item : order.getItems()) {

            // Validate quantity
            if (item.getQuantity() <= 0) {

                throw new IllegalArgumentException(
                    "Product quantity must be greater than zero");
            }

            // Get product ID
            int id = Math.toIntExact(item.getProductId());

            // Find product
            Product product = productRepository.findById(id)
                .orElseThrow(() ->
                    new IllegalArgumentException(
                        "Product not found: " + id));

            // Check available stock
            if (product.getQuantity() < item.getQuantity()) {

                throw new IllegalArgumentException(
                    "Insufficient stock for " +
                    product.getProductName());
            }

            // Select product selling price
            double price;

            if (mode.equalsIgnoreCase("WHOLESALE")) {
                price = product.getWholesalePrice();
            } else {
                price = product.getRetailPrice();
            }

            // Calculate selling price
            BigDecimal unitPrice = BigDecimal.valueOf(price);

            BigDecimal lineTotal = unitPrice.multiply(
                BigDecimal.valueOf(item.getQuantity()));

            // Set order item details
            item.setProductName(product.getProductName());
            item.setUnitPrice(unitPrice);
            item.setLineTotal(lineTotal);

            // Save purchase cost snapshot
            if (product.getPurchasePrice() != null) {

                BigDecimal purchaseCost =
                    BigDecimal.valueOf(product.getPurchasePrice());

                item.setPurchaseUnitPrice(purchaseCost);

            } else {

                item.setPurchaseUnitPrice(null);
            }

            // Calculate total order amount
            total = total.add(lineTotal);

            // Connect item with order
            item.setOrder(order);

            // Keep product for later stock update
            products.add(product);
        }

        // Set final order amount
        order.setTotalAmount(total);

        // CUSTOMER CREDIT VALIDATION
        CustomerCreditAccount creditAccount = null;

        String paymentMode = order.getPaymentMode();

        if (paymentMode != null &&
            (paymentMode.equalsIgnoreCase("Credit") ||
             paymentMode.equalsIgnoreCase("Credit (Pay Later)"))) {

            // Customer phone is required
            if (order.getBuyerPhone() == null ||
                order.getBuyerPhone().trim().isEmpty()) {

                throw new IllegalArgumentException(
                    "Customer phone number is required for credit payment");
            }

            // Find customer credit account
            creditAccount = creditRepository
                .findByCustomerPhone(order.getBuyerPhone().trim())
                .orElseThrow(() ->
                    new IllegalArgumentException(
                        "No credit account found for this customer"));

            // Check admin approval
            if (!creditAccount.isApproved()) {

                throw new IllegalArgumentException(
                    "Customer credit account is not approved");
            }

            // Calculate available credit
            BigDecimal availableCredit =
                creditAccount.getCreditLimit().subtract(
                    creditAccount.getOutstandingBalance());

            // Check available credit
            if (availableCredit.compareTo(total) < 0) {

                throw new IllegalArgumentException(
                    "Insufficient available credit. Available credit: "
                    + availableCredit);
            }
        }

        // Reduce stock only after all validations pass
        for (int i = 0; i < products.size(); i++) {

            Product product = products.get(i);

            OrderItem item = order.getItems().get(i);

            product.setQuantity(
                product.getQuantity() - item.getQuantity());

            productRepository.save(product);
        }

        // New orders always start with PENDING status
        order.setOrderStatus("PENDING");

        // Save order
        StoreOrder savedOrder = orderRepository.save(order);

        // Increase customer outstanding balance
        if (creditAccount != null) {

            BigDecimal newOutstanding =
                creditAccount.getOutstandingBalance().add(total);

            creditAccount.setOutstandingBalance(newOutstanding);

            creditRepository.save(creditAccount);
        }

        return savedOrder;
    }

    // Get all orders (Admin)
    public List<StoreOrder> getAllOrders() {

        return orderRepository.findAll();
    }

    // Get order by ID (Admin)
    public StoreOrder getOrderById(Long id) {

        return orderRepository.findById(id)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "Order not found: " + id));
    }

    // Verify a customer's order using order ID and phone number
    public StoreOrder verifyCustomerOrder(Long orderId, String phone) {

        if (orderId == null ||
            phone == null ||
            phone.trim().isEmpty()) {

            throw new IllegalArgumentException(
                "Invalid order ID or phone number");
        }

        // Find order
        StoreOrder order = orderRepository.findById(orderId)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "Invalid order ID or phone number"));

        // Verify phone number
        if (order.getBuyerPhone() == null ||
            !order.getBuyerPhone().trim().equals(phone.trim())) {

            throw new IllegalArgumentException(
                "Invalid order ID or phone number");
        }

        return order;
    }

    // Update order status (Admin)
    @Transactional
    public StoreOrder updateOrderStatus(Long id, String status) {

        // Check status
        if (status == null || status.trim().isEmpty()) {

            throw new IllegalArgumentException(
                "Order status is required");
        }

        // Convert status to uppercase
        status = status.trim().toUpperCase();

        // Validate allowed statuses
        if (!status.equals("PENDING") &&
            !status.equals("CONFIRMED") &&
            !status.equals("PROCESSING") &&
            !status.equals("OUT FOR DELIVERY") &&
            !status.equals("DELIVERED") &&
            !status.equals("CANCELLED")) {

            throw new IllegalArgumentException(
                "Invalid order status");
        }

        // Find existing order
        StoreOrder order = orderRepository.findById(id)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "Order not found: " + id));

        // Update status
        order.setOrderStatus(status);

        // Save updated order
        return orderRepository.save(order);
    }
}
