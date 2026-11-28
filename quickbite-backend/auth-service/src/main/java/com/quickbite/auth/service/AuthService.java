package com.quickbite.auth.service;

import com.quickbite.auth.dto.LoginRequest;
import com.quickbite.auth.entity.User;
import com.quickbite.auth.repository.UserRepository;
import com.quickbite.auth.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtService jwtService;

	public AuthService(
					UserRepository userRepository,
					PasswordEncoder passwordEncoder,
					JwtService jwtService) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtService = jwtService;
	}

	public User register(User user) {

		if (userRepository.existsByEmail(user.getEmail())) {
			throw new RuntimeException("Email already registered");
		}

		user.setPassword(passwordEncoder.encode(user.getPassword()));
		user.setRole("CUSTOMER");

		return userRepository.save(user);
	}

	public String login(LoginRequest request) {

		User user = userRepository.findByEmail(request.getEmail())
				.orElseThrow(() ->
						new RuntimeException("Invalid email or password"));

		if (!passwordEncoder.matches(
				request.getPassword(),
				user.getPassword())) {
			throw new RuntimeException("Invalid email or password");
		}

		return jwtService.generateToken(
				user.getEmail(),
				user.getRole());
	}
}
