package com.outdoorpartner.controller;

import com.outdoorpartner.dto.GuideCreateRequest;
import com.outdoorpartner.dto.GuideDto;
import com.outdoorpartner.service.GuideService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/guides")
public class GuideController {

    private final GuideService guideService;

    public GuideController(GuideService guideService) {
        this.guideService = guideService;
    }

    @GetMapping
    public List<GuideDto> list(@RequestParam(required = false) String place,
                               @RequestParam(required = false) String type,
                               @RequestParam(required = false) String lang) {
        return guideService.listGuides(place, type, lang);
    }

    /** 发布我的导游服务 */
    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody GuideCreateRequest req) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(guideService.createGuide(req));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
