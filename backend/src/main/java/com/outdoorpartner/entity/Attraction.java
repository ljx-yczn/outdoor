package com.outdoorpartner.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "attractions")
public class Attraction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String name;

    @Column(length = 50)
    private String region;

    @Column(length = 30)
    private String category;

    @Column(nullable = false)
    private int difficulty = 1;

    @Column(name = "best_season", length = 50)
    private String bestSeason;

    @Column(length = 500)
    private String summary;

    @Column(length = 200)
    private String tags;

    @Column(length = 20)
    private String color;

    @Column(nullable = false)
    private double score;

    @Column(nullable = false)
    private int reviews;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;

    @Column(nullable = false)
    private boolean status = true;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getRegion() { return region; }
    public void setRegion(String region) { this.region = region; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public int getDifficulty() { return difficulty; }
    public void setDifficulty(int difficulty) { this.difficulty = difficulty; }
    public String getBestSeason() { return bestSeason; }
    public void setBestSeason(String bestSeason) { this.bestSeason = bestSeason; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public String getTags() { return tags; }
    public void setTags(String tags) { this.tags = tags; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
    public double getScore() { return score; }
    public void setScore(double score) { this.score = score; }
    public int getReviews() { return reviews; }
    public void setReviews(int reviews) { this.reviews = reviews; }
    public int getSortOrder() { return sortOrder; }
    public void setSortOrder(int sortOrder) { this.sortOrder = sortOrder; }
    public boolean isStatus() { return status; }
    public void setStatus(boolean status) { this.status = status; }
}
