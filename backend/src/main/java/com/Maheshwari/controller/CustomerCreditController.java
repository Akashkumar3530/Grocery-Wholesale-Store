
package com.Maheshwari.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.Maheshwari.entity.CustomerCreditAccount;
import com.Maheshwari.entity.CustomerCreditPayment;
import com.Maheshwari.service.CustomerCreditService;

@RestController
@RequestMapping("/admin/credit")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class CustomerCreditController {

    private final CustomerCreditService creditService;

    public CustomerCreditController(CustomerCreditService creditService) {
        this.creditService = creditService;
    }

    // 1. Create customer credit account
    @PostMapping("/accounts")
    public CustomerCreditAccount createAccount(
            @RequestParam String customerName,
            @RequestParam String customerPhone,
            @RequestParam BigDecimal creditLimit) {

        return creditService.createAccount(
                customerName, customerPhone, creditLimit);
    }

    // 2. Approve or reject customer credit
    @PutMapping("/accounts/{accountId}/approval")
    public CustomerCreditAccount updateApproval(
            @PathVariable Long accountId,
            @RequestParam boolean approved,
            @RequestParam BigDecimal creditLimit) {

        return creditService.updateApproval(
                accountId, approved, creditLimit);
    }

    // 3. Get all customer credit accounts
    @GetMapping("/accounts")
    public List<CustomerCreditAccount> getAllAccounts() {

        return creditService.getAllAccounts();
    }

    // 4. Get one customer credit account
    @GetMapping("/accounts/{accountId}")
    public CustomerCreditAccount getAccount(
            @PathVariable Long accountId) {

        return creditService.getAccountById(accountId);
    }

    // 5. Record customer repayment
    @PostMapping("/accounts/{accountId}/payments")
    public CustomerCreditPayment recordPayment(
            @PathVariable Long accountId,
            @RequestParam BigDecimal amount,
            @RequestParam String paymentMethod,
            @RequestParam(required = false) String referenceNumber,
            @RequestParam(required = false) String notes) {

        return creditService.recordPayment(
                accountId, amount, paymentMethod,
                referenceNumber, notes);
    }

    // 6. Get customer payment history
    @GetMapping("/accounts/{accountId}/payments")
    public List<CustomerCreditPayment> getPaymentHistory(
            @PathVariable Long accountId) {

        return creditService.getPaymentHistory(accountId);
    }
}
