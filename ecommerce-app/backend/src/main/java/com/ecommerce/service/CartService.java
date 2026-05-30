package com.ecommerce.service;

import com.ecommerce.dto.CartItemDTO;
import com.ecommerce.entity.CartItem;
import com.ecommerce.entity.Product;
import com.ecommerce.entity.User;
import com.ecommerce.repository.CartItemRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CartService {
    
    @Autowired
    private CartItemRepository cartItemRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public CartItemDTO addToCart(Long userId, Long productId, Integer quantity) {
        Optional<User> user = userRepository.findById(userId);
        Optional<Product> product = productRepository.findById(productId);
        
        if (user.isEmpty() || product.isEmpty()) {
            return null;
        }
        
        // Check if item already in cart
        Optional<CartItem> existingItem = cartItemRepository.findByUserAndProductId(user.get(), productId);
        
        CartItem cartItem;
        if (existingItem.isPresent()) {
            cartItem = existingItem.get();
            cartItem.setQuantity(cartItem.getQuantity() + quantity);
        } else {
            cartItem = new CartItem(product.get(), user.get(), quantity);
        }
        
        CartItem savedItem = cartItemRepository.save(cartItem);
        return convertToDTO(savedItem);
    }
    
    public List<CartItemDTO> getCartItems(Long userId) {
        Optional<User> user = userRepository.findById(userId);
        
        if (user.isEmpty()) {
            return List.of();
        }
        
        return cartItemRepository.findByUser(user.get())
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public CartItemDTO updateCartItem(Long cartItemId, Integer quantity) {
        Optional<CartItem> cartItem = cartItemRepository.findById(cartItemId);
        
        if (cartItem.isEmpty()) {
            return null;
        }
        
        CartItem item = cartItem.get();
        if (quantity <= 0) {
            cartItemRepository.deleteById(cartItemId);
            return null;
        }
        
        item.setQuantity(quantity);
        CartItem updatedItem = cartItemRepository.save(item);
        return convertToDTO(updatedItem);
    }
    
    public void removeFromCart(Long cartItemId) {
        cartItemRepository.deleteById(cartItemId);
    }
    
    public void clearCart(Long userId) {
        Optional<User> user = userRepository.findById(userId);
        if (user.isPresent()) {
            cartItemRepository.deleteByUser(user.get());
        }
    }
    
    private CartItemDTO convertToDTO(CartItem cartItem) {
        return new CartItemDTO(
                cartItem.getId(),
                cartItem.getProduct().getId(),
                cartItem.getProduct().getName(),
                cartItem.getProduct().getPrice(),
                cartItem.getQuantity()
        );
    }
}
