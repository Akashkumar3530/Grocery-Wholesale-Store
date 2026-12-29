
package com.Maheshwari.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Maheshwari.entity.CustomerCreditPayment;

public interface CustomerCreditPaymentRepository
        extends JpaRepository<CustomerCreditPayment, Long> {

    List<CustomerCreditPayment> findByCreditAccountIdOrderByPaymentDateDesc(
            Long accountId);
}
