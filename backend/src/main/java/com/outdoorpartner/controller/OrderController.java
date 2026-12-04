package com.outdoorpartner.controller;

import com.outdoorpartner.dto.OrderDto;
import com.outdoorpartner.dto.OrderRequest;
import com.outdoorpartner.service.GuideService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final GuideService guideService;

    public OrderController(GuideService guideService) {
        this.guideService = guideService;
    }

    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody OrderRequest req) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(guideService.createOrder(req));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public List<OrderDto> list() {
        return guideService.listOrders();
    }
}
