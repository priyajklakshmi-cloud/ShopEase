package com.shopease.shopease_backend.service;

import com.shopease.shopease_backend.model.Cart;
import com.shopease.shopease_backend.repository.CartRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    private final CartRepository repository;

    public CartService(CartRepository repository) {
        this.repository = repository;
    }

    public List<Cart> getCart() {
        return repository.findAll();
    }

    public Cart addToCart(Cart cart) {
        return repository.save(cart);
    }

    public void removeFromCart(Long id) {
        repository.deleteById(id);
    }
}