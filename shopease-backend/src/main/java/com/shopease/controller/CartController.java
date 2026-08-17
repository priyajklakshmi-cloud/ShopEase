package com.shopease.shopease_backend.controller;

import com.shopease.shopease_backend.model.Cart;
import com.shopease.shopease_backend.service.CartService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    private final CartService service;

    public CartController(CartService service) {
        this.service = service;
    }

    @GetMapping
    public List<Cart> getCart() {
        return service.getCart();
    }

    @PostMapping
    public Cart addToCart(@RequestBody Cart cart) {
        return service.addToCart(cart);
    }

    @DeleteMapping("/{id}")
    public String removeFromCart(@PathVariable Long id) {
        service.removeFromCart(id);
        return "Item removed from cart";
    }
}