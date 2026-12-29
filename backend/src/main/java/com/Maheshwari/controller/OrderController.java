
package com.Maheshwari.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.Maheshwari.dto.OrderVerificationRequest;
import com.Maheshwari.entity.StoreOrder;
import com.Maheshwari.service.OrderService;

@RestController
@RequestMapping("/orders")
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Place a new customer order
    @PostMapping
    public ResponseEntity<StoreOrder> createOrder(
            @RequestBody StoreOrder order) {

        StoreOrder savedOrder = orderService.placeOrder(order);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedOrder);
    }

    // Customer verifies their order using order ID and phone
    @PostMapping("/verify")
    public ResponseEntity<StoreOrder> verifyCustomerOrder(
            @RequestBody OrderVerificationRequest request) {

        StoreOrder verifiedOrder =
                orderService.verifyCustomerOrder(
                        request.getOrderId(),
                        request.getPhone());

        return ResponseEntity.ok(verifiedOrder);
    }

    // Admin: Get all orders
    @GetMapping
    public List<StoreOrder> getAllOrders() {
        return orderService.getAllOrders();
    }

    // Admin: Get order by ID
    @GetMapping("/{id}")
    public StoreOrder getOrderById(
            @PathVariable Long id) {

        return orderService.getOrderById(id);
    }

    // Admin: Update order status
    @PutMapping("/{id}/status")
    public ResponseEntity<StoreOrder> updateOrderStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        StoreOrder updatedOrder =
                orderService.updateOrderStatus(id, status);

        return ResponseEntity.ok(updatedOrder);
    }
}
