package com.outdoorpartner.entity;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
public class GuideOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "order_no", nullable = false, unique = true, length = 20)
    private String orderNo;

    @Column(name = "guide_id", nullable = false)
    private Long guideId;

    @Column(name = "guide_name", nullable = false, length = 50)
    private String guideName;

    @Column(length = 20)
    private String color;

    @Column(nullable = false, length = 50)
    private String place;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private int days;

    @Column(nullable = false)
    private int people;

    @Column(nullable = false, length = 50)
    private String contact;

    @Column(nullable = false, length = 20)
    private String phone;

    @Column(length = 500)
    private String note;

    @Column(nullable = false)
    private int total;

    @Column(nullable = false, length = 20)
    private String status;

    /** 已付金额（付费后记录） */
    @Column(name = "paid_amount", nullable = false)
    private int paidAmount;

    /** 返还给游客的金额（游客失约返还70% / 导游失约全额退款） */
    @Column(name = "refund_amount", nullable = false)
    private int refundAmount;

    /** 平台赔付给游客的金额（导游失约赔付20%） */
    @Column(nullable = false)
    private int compensation;

    /** 导游信誉分变动（导游失约为负数，如 -10） */
    @Column(name = "credit_change", nullable = false)
    private int creditChange;

    /** 订单结束/关闭时间 */
    @Column(name = "finished_at")
    private LocalDateTime finishedAt;

    /** 星级评价 1-5，0 表示未评价 */
    @Column(nullable = false)
    private int rating;

    /** 文字评价 */
    @Column(length = 500)
    private String review;

    /** 评价时间 */
    @Column(name = "rated_at")
    private LocalDateTime ratedAt;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getOrderNo() { return orderNo; }
    public void setOrderNo(String orderNo) { this.orderNo = orderNo; }
    public Long getGuideId() { return guideId; }
    public void setGuideId(Long guideId) { this.guideId = guideId; }
    public String getGuideName() { return guideName; }
    public void setGuideName(String guideName) { this.guideName = guideName; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
    public String getPlace() { return place; }
    public void setPlace(String place) { this.place = place; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public int getDays() { return days; }
    public void setDays(int days) { this.days = days; }
    public int getPeople() { return people; }
    public void setPeople(int people) { this.people = people; }
    public String getContact() { return contact; }
    public void setContact(String contact) { this.contact = contact; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
    public int getTotal() { return total; }
    public void setTotal(int total) { this.total = total; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public int getPaidAmount() { return paidAmount; }
    public void setPaidAmount(int paidAmount) { this.paidAmount = paidAmount; }
    public int getRefundAmount() { return refundAmount; }
    public void setRefundAmount(int refundAmount) { this.refundAmount = refundAmount; }
    public int getCompensation() { return compensation; }
    public void setCompensation(int compensation) { this.compensation = compensation; }
    public int getCreditChange() { return creditChange; }
    public void setCreditChange(int creditChange) { this.creditChange = creditChange; }
    public LocalDateTime getFinishedAt() { return finishedAt; }
    public void setFinishedAt(LocalDateTime finishedAt) { this.finishedAt = finishedAt; }
    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }
    public String getReview() { return review; }
    public void setReview(String review) { this.review = review; }
    public LocalDateTime getRatedAt() { return ratedAt; }
    public void setRatedAt(LocalDateTime ratedAt) { this.ratedAt = ratedAt; }
}
