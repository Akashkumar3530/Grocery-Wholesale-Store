
package com.Maheshwari.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.Maheshwari.entity.CustomerCreditAccount;
import com.Maheshwari.entity.CustomerCreditPayment;
import com.Maheshwari.repository.CustomerCreditRepository;
import com.Maheshwari.repository.CustomerCreditPaymentRepository;

@Service
@Transactional
public class CustomerCreditService {

    private final CustomerCreditRepository accountRepository;
    private final CustomerCreditPaymentRepository paymentRepository;

    // Constructor injection
    public CustomerCreditService(
            CustomerCreditRepository accountRepository,
            CustomerCreditPaymentRepository paymentRepository) {

        this.accountRepository = accountRepository;
        this.paymentRepository = paymentRepository;
    }

    // 1. Create a new customer credit account
    public CustomerCreditAccount createAccount(
            String customerName,
            String customerPhone,
            BigDecimal creditLimit) {

        if (customerName == null || customerName.trim().isEmpty()) {
            throw new IllegalArgumentException("Customer name is required");
        }

        if (customerPhone == null || customerPhone.trim().isEmpty()) {
            throw new IllegalArgumentException("Customer phone is required");
        }

        if (creditLimit == null || creditLimit.compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Credit limit cannot be negative");
        }

        String phone = customerPhone.trim();

        if (accountRepository.existsByCustomerPhone(phone)) {
            throw new IllegalArgumentException(
                    "Customer credit account already exists");
        }

        CustomerCreditAccount account = new CustomerCreditAccount();

        account.setCustomerName(customerName.trim());
        account.setCustomerPhone(phone);
        account.setCreditLimit(creditLimit);
        account.setOutstandingBalance(BigDecimal.ZERO);
        account.setApproved(false);

        return accountRepository.save(account);
    }

    // 2. Approve or reject customer credit
    public CustomerCreditAccount updateApproval(
            Long accountId,
            boolean approved,
            BigDecimal creditLimit) {

        CustomerCreditAccount account = accountRepository.findById(accountId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Customer credit account not found"));

        if (creditLimit == null || creditLimit.compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Credit limit cannot be negative");
        }

        if (creditLimit.compareTo(account.getOutstandingBalance()) < 0) {
            throw new IllegalArgumentException(
                    "Credit limit cannot be less than outstanding balance");
        }

        account.setCreditLimit(creditLimit);
        account.setApproved(approved);

        return accountRepository.save(account);
    }

    // 3. Get all customer credit accounts
    @Transactional(readOnly = true)
    public List<CustomerCreditAccount> getAllAccounts() {

        return accountRepository.findAll();
    }

    // 4. Get one customer credit account
    @Transactional(readOnly = true)
    public CustomerCreditAccount getAccountById(Long accountId) {

        return accountRepository.findById(accountId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Customer credit account not found"));
    }

    // 5. Record customer repayment
    public CustomerCreditPayment recordPayment(
            Long accountId,
            BigDecimal amount,
            String paymentMethod,
            String referenceNumber,
            String notes) {

        CustomerCreditAccount account = accountRepository.findById(accountId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Customer credit account not found"));

        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException(
                    "Payment amount must be greater than zero");
        }

        if (paymentMethod == null || paymentMethod.trim().isEmpty()) {
            throw new IllegalArgumentException(
                    "Payment method is required");
        }

        if (amount.compareTo(account.getOutstandingBalance()) > 0) {
            throw new IllegalArgumentException(
                    "Payment cannot exceed outstanding balance");
        }

        // Create payment history record
        CustomerCreditPayment payment = new CustomerCreditPayment();

        payment.setCreditAccount(account);
        payment.setAmount(amount);
        payment.setPaymentMethod(paymentMethod.trim());
        payment.setReferenceNumber(referenceNumber);
        payment.setNotes(notes);

        // Reduce outstanding balance
        BigDecimal remainingBalance =
                account.getOutstandingBalance().subtract(amount);

        account.setOutstandingBalance(remainingBalance);

        accountRepository.save(account);

        return paymentRepository.save(payment);
    }

    // 6. Get payment history of a customer
    @Transactional(readOnly = true)
    public List<CustomerCreditPayment> getPaymentHistory(Long accountId) {

        if (!accountRepository.existsById(accountId)) {
            throw new IllegalArgumentException(
                    "Customer credit account not found");
        }

        return paymentRepository
                .findByCreditAccountIdOrderByPaymentDateDesc(accountId);
    }
}
