package com.shopease.shopease_backend.service;

import com.shopease.shopease_backend.model.Order;
import com.shopease.shopease_backend.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    private final OrderRepository repository;

    public OrderService(OrderRepository repository) {
        this.repository = repository;
    }

    public List<Order> getOrders() {
        return repository.findAll();
    }

    public Order placeOrder(Order order) {
        return repository.save(order);
    }
}