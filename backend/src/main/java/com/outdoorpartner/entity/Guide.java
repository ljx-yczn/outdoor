package com.outdoorpartner.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "guides")
public class Guide {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String name;

    @Column(nullable = false)
    private boolean verified;

    @Column(name = "years_experience", nullable = false)
    private int years;

    @Column(nullable = false, columnDefinition = "DECIMAL(2,1)")
    private double rating;

    @Column(nullable = false)
    private int reviews;

    @Column(name = "orders_count", nullable = false)
    private int orders;

    @Column(nullable = false)
    private int price;

    @Column(length = 20)
    private String color;

    @Column(length = 30)
    private String type;

    @Column(length = 500)
    private String intro;

    /** 逗号分隔，如：高海拔专家,急救认证 */
    @Column(length = 200)
    private String tags;

    /** 逗号分隔 */
    @Column(length = 200)
    private String places;

    /** 逗号分隔 */
    @Column(length = 200)
    private String languages;

    /** 信誉分（初始100，导游失约扣除） */
    @Column(name = "credit_score", nullable = false)
    private int creditScore = 100;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public boolean isVerified() { return verified; }
    public void setVerified(boolean verified) { this.verified = verified; }
    public int getYears() { return years; }
    public void setYears(int years) { this.years = years; }
    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }
    public int getReviews() { return reviews; }
    public void setReviews(int reviews) { this.reviews = reviews; }
    public int getOrders() { return orders; }
    public void setOrders(int orders) { this.orders = orders; }
    public int getPrice() { return price; }
    public void setPrice(int price) { this.price = price; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getIntro() { return intro; }
    public void setIntro(String intro) { this.intro = intro; }
    public String getTags() { return tags; }
    public void setTags(String tags) { this.tags = tags; }
    public String getPlaces() { return places; }
    public void setPlaces(String places) { this.places = places; }
    public String getLanguages() { return languages; }
    public void setLanguages(String languages) { this.languages = languages; }
    public int getCreditScore() { return creditScore; }
    public void setCreditScore(int creditScore) { this.creditScore = creditScore; }
}
