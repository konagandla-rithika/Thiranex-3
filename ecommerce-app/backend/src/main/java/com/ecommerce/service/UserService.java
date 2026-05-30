package com.ecommerce.service;

import com.ecommerce.dto.AuthRequest;
import com.ecommerce.dto.AuthResponse;
import com.ecommerce.dto.SignupRequest;
import com.ecommerce.entity.User;
import com.ecommerce.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    public AuthResponse signup(SignupRequest request) {
        // Check if user already exists
        Optional<User> existing = userRepository.findByEmail(request.getEmail());
        if (existing.isPresent()) {
            return new AuthResponse(null, null, null, null, "User already exists");
        }
        
        // Create new user
        User user = new User(request.getName(), request.getEmail(), request.getPassword(), "USER");
        User savedUser = userRepository.save(user);
        
        return new AuthResponse(savedUser.getId(), savedUser.getName(), savedUser.getEmail(), savedUser.getRole(), "Signup successful");
    }
    
    public AuthResponse login(AuthRequest request) {
        Optional<User> user = userRepository.findByEmail(request.getEmail());
        
        if (user.isEmpty()) {
            return new AuthResponse(null, null, null, null, "User not found");
        }
        
        User foundUser = user.get();
        
        // Simple password check (in production, use bcrypt)
        if (!foundUser.getPassword().equals(request.getPassword())) {
            return new AuthResponse(null, null, null, null, "Invalid password");
        }
        
        return new AuthResponse(foundUser.getId(), foundUser.getName(), foundUser.getEmail(), foundUser.getRole(), "Login successful");
    }
    
    public User getUserById(Long id) {
        Optional<User> user = userRepository.findById(id);
        return user.orElse(null);
    }
}
