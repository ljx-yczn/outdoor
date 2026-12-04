package com.outdoorpartner.controller;

import com.outdoorpartner.dto.GuideDto;
import com.outdoorpartner.service.GuideService;
import org.springframework.web.bind.annotation.GetMapping;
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
}
