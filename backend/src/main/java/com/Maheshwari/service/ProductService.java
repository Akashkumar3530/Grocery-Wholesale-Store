
package com.Maheshwari.service;

import java.util.List;
import java.util.NoSuchElementException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Maheshwari.entity.Product;
import com.Maheshwari.repository.ProductRepository;

@Service
public class ProductService {

    @Autowired
    private ProductRepository repository;

    // Add a new product
    public Product addProduct(Product product) {

        product.setProductId(0);
        product.setVersion(null);

        return repository.save(product);
    }

    // Get all products
    public List<Product> getAllProducts() {

        return repository.findAll();
    }

    // Get product by ID
    public Product getProductById(int productId) {

        return repository.findById(productId)
                .orElseThrow(() ->
                    new NoSuchElementException(
                        "Product not found with id: " + productId
                    )
                );
    }

    // Update product
    public Product updateProduct(int productId, Product newProduct) {

        Product oldProduct = getProductById(productId);

        oldProduct.setProductName(newProduct.getProductName());
        oldProduct.setCategory(newProduct.getCategory());

        oldProduct.setRetailPrice(newProduct.getRetailPrice());
        oldProduct.setWholesalePrice(newProduct.getWholesalePrice());

        oldProduct.setQuantity(newProduct.getQuantity());

        oldProduct.setBrand(newProduct.getBrand());
        oldProduct.setHsn(newProduct.getHsn());
        oldProduct.setCaseQty(newProduct.getCaseQty());
        oldProduct.setPackLabel(newProduct.getPackLabel());
        oldProduct.setMrp(newProduct.getMrp());

        return repository.save(oldProduct);
    }

    // Delete product
    public String deleteProduct(int productId) {

        if (!repository.existsById(productId)) {

            throw new NoSuchElementException(
                "Product not found with id: " + productId
            );
        }

        repository.deleteById(productId);

        return "Product deleted successfully";
    }
}
