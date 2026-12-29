
package com.Maheshwari.repository;

import com.Maheshwari.entity.StoreOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StoreOrderRepository extends JpaRepository<StoreOrder, Long> {

    boolean existsBySessionId(String sessionId);

}
