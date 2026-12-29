
package com.Maheshwari.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Maheshwari.entity.CustomerCreditAccount;

public interface CustomerCreditRepository
        extends JpaRepository<CustomerCreditAccount, Long> {

    Optional<CustomerCreditAccount> findByCustomerPhone(
            String customerPhone);

    boolean existsByCustomerPhone(String customerPhone);
}
