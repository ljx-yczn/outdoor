package com.outdoorpartner.controller;

import com.outdoorpartner.dto.AttractionDto;
import com.outdoorpartner.entity.Attraction;
import com.outdoorpartner.repository.AttractionRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/attractions")
public class AttractionController {

    private final AttractionRepository attractionRepository;

    public AttractionController(AttractionRepository attractionRepository) {
        this.attractionRepository = attractionRepository;
    }

    @GetMapping
    public List<AttractionDto> list() {
        return attractionRepository.findAllByStatusTrueOrderBySortOrderAsc().stream()
                .map(a -> new AttractionDto(
                        a.getId(), a.getName(), a.getRegion(), a.getCategory(), a.getDifficulty(),
                        a.getBestSeason(), a.getSummary(), split(a.getTags()), a.getColor(),
                        String.format("%.1f", a.getScore()), a.getReviews(), a.getSortOrder()))
                .collect(Collectors.toList());
    }

    private List<String> split(String csv) {
        if (csv == null || csv.isBlank()) return List.of();
        return Arrays.stream(csv.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toList());
    }
}
