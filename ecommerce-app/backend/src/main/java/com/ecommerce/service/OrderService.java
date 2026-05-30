package com.ecommerce.service;

import com.ecommerce.dto.OrderDTO;
import com.ecommerce.dto.OrderItemDTO;
import com.ecommerce.entity.CartItem;
import com.ecommerce.entity.Order;
import com.ecommerce.entity.OrderItem;
import com.ecommerce.entity.User;
import com.ecommerce.repository.CartItemRepository;
import com.ecommerce.repository.OrderItemRepository;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private OrderItemRepository orderItemRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private CartItemRepository cartItemRepository;
    
    public OrderDTO checkout(Long userId) {
        Optional<User> user = userRepository.findById(userId);
        
        if (user.isEmpty()) {
            return null;
        }
        
        // Get cart items
        List<CartItem> cartItems = cartItemRepository.findByUser(user.get());
        
        if (cartItems.isEmpty()) {
            return null;
        }
        
        // Calculate total amount
        Double totalAmount = cartItems.stream()
                .mapToDouble(item -> item.getProduct().getPrice() * item.getQuantity())
                .sum();
        
        // Create order
        Order order = new Order(user.get(), totalAmount, "PLACED", LocalDateTime.now());
        Order savedOrder = orderRepository.save(order);
        
        // Create order items
        List<OrderItemDTO> orderItems = new java.util.ArrayList<>();
        for (CartItem cartItem : cartItems) {
            OrderItem orderItem = new OrderItem(
                    savedOrder,
                    cartItem.getProduct(),
                    cartItem.getQuantity(),
                    cartItem.getProduct().getPrice()
            );
            OrderItem savedOrderItem = orderItemRepository.save(orderItem);
            orderItems.add(new OrderItemDTO(
                    savedOrderItem.getId(),
                    savedOrderItem.getProduct().getId(),
                    savedOrderItem.getProduct().getName(),
                    savedOrderItem.getQuantity(),
                    savedOrderItem.getPrice()
            ));
        }
        
        // Clear cart
        cartItemRepository.deleteByUser(user.get());
        
        return new OrderDTO(
                savedOrder.getId(),
                savedOrder.getUser().getId(),
                savedOrder.getTotalAmount(),
                savedOrder.getStatus(),
                savedOrder.getOrderDate(),
                orderItems
        );
    }
    
    public List<OrderDTO> getUserOrders(Long userId) {
        Optional<User> user = userRepository.findById(userId);
        
        if (user.isEmpty()) {
            return List.of();
        }
        
        return orderRepository.findByUser(user.get())
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<OrderDTO> getAllOrders() {
        return orderRepository.findAllByOrderByOrderDateDesc()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public OrderDTO updateOrderStatus(Long orderId, String status) {
        Optional<Order> order = orderRepository.findById(orderId);
        
        if (order.isEmpty()) {
            return null;
        }
        
        Order foundOrder = order.get();
        foundOrder.setStatus(status);
        Order updatedOrder = orderRepository.save(foundOrder);
        
        return convertToDTO(updatedOrder);
    }
    
    private OrderDTO convertToDTO(Order order) {
        List<OrderItemDTO> items = orderItemRepository.findByOrder(order)
                .stream()
                .map(item -> new OrderItemDTO(
                        item.getId(),
                        item.getProduct().getId(),
                        item.getProduct().getName(),
                        item.getQuantity(),
                        item.getPrice()
                ))
                .collect(Collectors.toList());
        
        return new OrderDTO(
                order.getId(),
                order.getUser().getId(),
                order.getTotalAmount(),
                order.getStatus(),
                order.getOrderDate(),
                items
        );
    }
}
