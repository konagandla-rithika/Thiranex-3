package com.ecommerce.controller;

import com.ecommerce.dto.OrderDTO;
import com.ecommerce.entity.User;
import com.ecommerce.service.OrderService;
import com.ecommerce.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {
    
    @Autowired
    private OrderService orderService;
    
    @Autowired
    private UserService userService;
    
    @PostMapping("/checkout")
    public ResponseEntity<?> checkout(@RequestHeader("X-User-Id") Long userId) {
        OrderDTO order = orderService.checkout(userId);
        
        if (order == null) {
            return ResponseEntity.badRequest().body("Cannot create order. Cart is empty or user not found.");
        }
        
        return ResponseEntity.ok(order);
    }
    
    @GetMapping("/my-orders")
    public ResponseEntity<List<OrderDTO>> getUserOrders(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(orderService.getUserOrders(userId));
    }
    
    @GetMapping
    public ResponseEntity<?> getAllOrders(@RequestHeader("X-User-Id") Long userId) {
        // Check if user is admin
        User user = userService.getUserById(userId);
        if (user == null || !user.getRole().equals("ADMIN")) {
            return ResponseEntity.status(403).body("Access denied. Only admins can view all orders.");
        }
        
        return ResponseEntity.ok(orderService.getAllOrders());
    }
    
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestBody Map<String, String> request, @RequestHeader("X-User-Id") Long userId) {
        // Check if user is admin
        User user = userService.getUserById(userId);
        if (user == null || !user.getRole().equals("ADMIN")) {
            return ResponseEntity.status(403).body("Access denied. Only admins can update order status.");
        }
        
        String status = request.get("status");
        OrderDTO updatedOrder = orderService.updateOrderStatus(id, status);
        
        if (updatedOrder == null) {
            return ResponseEntity.notFound().build();
        }
        
        return ResponseEntity.ok(updatedOrder);
    }
}
