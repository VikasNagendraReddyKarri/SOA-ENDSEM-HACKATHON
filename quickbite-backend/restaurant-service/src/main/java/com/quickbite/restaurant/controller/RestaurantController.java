package com.quickbite.restaurant.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {

	@GetMapping
	public ResponseEntity<List<Map<String, Object>>> getRestaurants() {

		List<Map<String, Object>> restaurants = List.of(
				Map.of(
						"id", 1,
						"name", "McDonald's",
						"cuisine", "Burgers, Fast Food",
						"rating", 4.4,
						"deliveryTime", "25-30 min"
				),
				Map.of(
						"id", 2,
						"name", "KFC",
						"cuisine", "Chicken, Fast Food",
						"rating", 4.3,
						"deliveryTime", "30-35 min"
				),
				Map.of(
						"id", 3,
						"name", "Domino's Pizza",
						"cuisine", "Pizza, Italian",
						"rating", 4.5,
						"deliveryTime", "25-30 min"
				),
				Map.of(
						"id", 4,
						"name", "Subway",
						"cuisine", "Healthy, Sandwiches",
						"rating", 4.2,
						"deliveryTime", "20-25 min"
				)
		);

		return ResponseEntity.ok(restaurants);
	}
}
