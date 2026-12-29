
package com.Maheshwari.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Maheshwari.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Integer> {

}
