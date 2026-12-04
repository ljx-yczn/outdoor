package com.outdoorpartner.controller;

import com.outdoorpartner.dto.OrderDto;
import com.outdoorpartner.dto.OrderRequest;
import com.outdoorpartner.dto.RatingRequest;
import com.outdoorpartner.service.GuideService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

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

    /** 电话咨询完成，付费 */
    @PostMapping("/{id}/pay")
    public ResponseEntity<?> pay(@PathVariable Long id) {
        return handle(() -> guideService.payOrder(id));
    }

    /** 线下见面，订单开始 */
    @PostMapping("/{id}/start")
    public ResponseEntity<?> start(@PathVariable Long id) {
        return handle(() -> guideService.startOrder(id));
    }

    /** 订单结束（可在 body 中提交评星 {"rating":5,"review":"..."}） */
    @PostMapping("/{id}/finish")
    public ResponseEntity<?> finish(@PathVariable Long id,
                                    @RequestBody(required = false) RatingRequest body) {
        Integer rating = body == null ? null : body.rating();
        String review = body == null ? null : body.review();
        return handle(() -> guideService.finishOrder(id, rating, review));
    }

    /** 已完成订单补评 */
    @PostMapping("/{id}/rate")
    public ResponseEntity<?> rate(@PathVariable Long id, @RequestBody RatingRequest body) {
        Integer rating = body == null ? null : body.rating();
        String review = body == null ? null : body.review();
        return handle(() -> guideService.rateOrder(id, rating, review));
    }

    /**
     * 取消订单（失约处理）。
     * body: {"by": "guest"} 游客失约（扣30%返70%）
     *       {"by": "guide"} 导游失约（全额退款+赔付20%+信誉分扣除）
     */
    @PostMapping("/{id}/cancel")
    public ResponseEntity<?> cancel(@PathVariable Long id,
                                    @RequestBody(required = false) Map<String, String> body) {
        String by = body == null ? "guest" : body.getOrDefault("by", "guest");
        return handle(() -> guideService.cancelOrder(id, by));
    }

    private ResponseEntity<?> handle(java.util.function.Supplier<Object> action) {
        try {
            return ResponseEntity.ok(action.get());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
