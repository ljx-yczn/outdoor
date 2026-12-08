package com.outdoorpartner.service;

import com.outdoorpartner.dto.GuideCreateRequest;
import com.outdoorpartner.dto.GuideDto;
import com.outdoorpartner.dto.OrderDto;
import com.outdoorpartner.dto.OrderRequest;
import com.outdoorpartner.entity.Guide;
import com.outdoorpartner.entity.GuideOrder;
import com.outdoorpartner.entity.OrderStatus;
import com.outdoorpartner.repository.GuideOrderRepository;
import com.outdoorpartner.repository.GuideRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class GuideService {

    private final GuideRepository guideRepository;
    private final GuideOrderRepository orderRepository;

    public GuideService(GuideRepository guideRepository, GuideOrderRepository orderRepository) {
        this.guideRepository = guideRepository;
        this.orderRepository = orderRepository;
    }

    /** 导游列表，支持按地点/类型/语言筛选 */
    public List<GuideDto> listGuides(String place, String type, String lang) {
        return guideRepository.findAll().stream()
                .filter(g -> place == null || isBlank(place) || split(g.getPlaces()).contains(place))
                .filter(g -> type == null || isBlank(type) || type.equals(g.getType()))
                .filter(g -> lang == null || isBlank(lang) || split(g.getLanguages()).contains(lang))
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    private boolean isBlank(String s) {
        return s == null || s.isBlank();
    }

    /** 发布导游服务：新发布一律未认证、零评分零单量，信誉分初始 100 */
    @Transactional
    public GuideDto createGuide(GuideCreateRequest req) {
        List<String> places = clean(req.places());
        List<String> languages = clean(req.languages());
        List<String> tags = clean(req.tags());
        if (places.isEmpty()) throw new IllegalArgumentException("请至少填写一个服务地点");
        if (languages.isEmpty()) throw new IllegalArgumentException("请至少选择一种服务语言");

        Guide guide = new Guide();
        guide.setName(req.name().trim());
        guide.setVerified(false);
        guide.setYears(req.years());
        guide.setRating(0.0);
        guide.setReviews(0);
        guide.setOrders(0);
        guide.setPrice(req.price());
        guide.setColor(isBlank(req.color()) ? "#4a6741" : req.color().trim());
        guide.setType(req.type().trim());
        guide.setIntro(req.intro().trim());
        guide.setTags(String.join(",", tags));
        guide.setPlaces(String.join(",", places));
        guide.setLanguages(String.join(",", languages));
        guide.setCreditScore(100);
        return toDto(guideRepository.save(guide));
    }

    /** 去空、去重、去首尾空白，并去掉会破坏 CSV 的逗号 */
    private List<String> clean(List<String> values) {
        if (values == null) return List.of();
        return values.stream()
                .filter(v -> v != null && !v.isBlank())
                .map(v -> v.trim().replace(",", "").replace("，", ""))
                .filter(v -> !v.isEmpty())
                .distinct()
                .collect(Collectors.toList());
    }

    @Transactional
    public OrderDto createOrder(OrderRequest req) {
        Guide guide = guideRepository.findById(req.guideId())
                .orElseThrow(() -> new IllegalArgumentException("导游不存在: id=" + req.guideId()));

        // 费用计算：日薪 x 天数 + 超员服务费(超出1人按日薪10%/人/天)
        int total = guide.getPrice() * req.days()
                + (int) Math.round(guide.getPrice() * 0.1) * (req.people() - 1) * req.days();

        GuideOrder order = new GuideOrder();
        order.setOrderNo(String.valueOf(System.currentTimeMillis()).substring(2));
        order.setGuideId(guide.getId());
        order.setGuideName(guide.getName());
        order.setColor(guide.getColor());
        order.setPlace(req.place());
        order.setDate(req.date());
        order.setDays(req.days());
        order.setPeople(req.people());
        order.setContact(req.contact().trim());
        order.setPhone(req.phone());
        order.setNote(req.note());
        order.setTotal(total);
        order.setStatus(OrderStatus.CONTACTING.name());
        order.setCreatedAt(LocalDateTime.now());
        orderRepository.save(order);

        // 更新导游已服务单数
        guide.setOrders(guide.getOrders() + 1);
        guideRepository.save(guide);

        return toDto(order);
    }

    public List<OrderDto> listOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    /** 导游失约时扣除的信誉分 */
    private static final int GUIDE_NO_SHOW_CREDIT_PENALTY = 10;

    /** 游客失约：扣除已付金额的 30%，其余返还 */
    private static final double GUEST_NO_SHOW_PENALTY_RATE = 0.3;

    /** 导游失约：按订单金额的 20% 赔付给游客 */
    private static final double GUIDE_NO_SHOW_COMPENSATION_RATE = 0.2;

    /** 电话咨询完成并付费 */
    @Transactional
    public OrderDto payOrder(Long id) {
        GuideOrder order = getOrder(id);
        requireStatus(order, OrderStatus.CONTACTING, "付费");
        order.setStatus(OrderStatus.PAID.name());
        order.setPaidAmount(order.getTotal());
        return toDto(orderRepository.save(order));
    }

    /** 线下见面，订单开始 */
    @Transactional
    public OrderDto startOrder(Long id) {
        GuideOrder order = getOrder(id);
        requireStatus(order, OrderStatus.PAID, "开始订单");
        order.setStatus(OrderStatus.STARTED.name());
        return toDto(orderRepository.save(order));
    }

    /** 订单结束（正常完成），可同时提交评星；rating 为 null/0 表示跳过评价 */
    @Transactional
    public OrderDto finishOrder(Long id, Integer rating, String review) {
        GuideOrder order = getOrder(id);
        requireStatus(order, OrderStatus.STARTED, "结束订单");
        order.setStatus(OrderStatus.FINISHED.name());
        order.setFinishedAt(LocalDateTime.now());
        applyRating(order, rating, review);
        return toDto(orderRepository.save(order));
    }

    /** 已完成订单补评（每单仅可评价一次） */
    @Transactional
    public OrderDto rateOrder(Long id, Integer rating, String review) {
        GuideOrder order = getOrder(id);
        if (!OrderStatus.FINISHED.name().equals(order.getStatus())) {
            throw new IllegalArgumentException("仅已完成的订单可以评价");
        }
        if (order.getRating() > 0) {
            throw new IllegalArgumentException("该订单已评价");
        }
        applyRating(order, rating, review);
        return toDto(orderRepository.save(order));
    }

    /** 写入评分并按加权平均更新导游 rating / reviews */
    private void applyRating(GuideOrder order, Integer rating, String review) {
        if (rating == null || rating == 0) return;
        if (rating < 1 || rating > 5) {
            throw new IllegalArgumentException("星级必须为 1-5");
        }
        order.setRating(rating);
        order.setReview(review == null ? "" : review.trim());
        order.setRatedAt(LocalDateTime.now());

        Guide guide = guideRepository.findById(order.getGuideId()).orElse(null);
        if (guide != null) {
            double total = guide.getRating() * guide.getReviews() + rating;
            double avg = Math.round(total / (guide.getReviews() + 1) * 10) / 10.0;
            guide.setRating(avg);
            guide.setReviews(guide.getReviews() + 1);
            guideRepository.save(guide);
        }
    }

    /**
     * 取消订单（失约处理）。
     * @param by 失约方：guest 游客失约 / guide 导游失约
     *  - 游客失约：已付费订单扣除已付金额 30%，返还 70%；未付费订单直接取消
     *  - 导游失约：已付金额全额退款 + 按订单金额 20% 赔付游客 + 导游信誉分扣 10
     */
    @Transactional
    public OrderDto cancelOrder(Long id, String by) {
        GuideOrder order = getOrder(id);
        OrderStatus current = OrderStatus.valueOf(order.getStatus());
        if (!current.isActive()) {
            throw new IllegalArgumentException("订单已结束，无法取消");
        }

        boolean guideNoShow = "guide".equalsIgnoreCase(by);
        int refund = 0;
        int compensation = 0;
        int creditChange = 0;

        if (guideNoShow) {
            // 导游失约：全额退款 + 赔付 20% + 扣信誉分
            refund = order.getPaidAmount();
            compensation = (int) Math.round(order.getTotal() * GUIDE_NO_SHOW_COMPENSATION_RATE);
            creditChange = -GUIDE_NO_SHOW_CREDIT_PENALTY;
            order.setStatus(OrderStatus.CANCELLED_GUIDE.name());

            Guide guide = guideRepository.findById(order.getGuideId()).orElse(null);
            if (guide != null) {
                guide.setCreditScore(Math.max(0, guide.getCreditScore() + creditChange));
                guide.setOrders(Math.max(0, guide.getOrders() - 1));
                guideRepository.save(guide);
            }
        } else {
            // 游客失约：已付费扣除 30%，返还 70%；未付费直接取消
            if (order.getPaidAmount() > 0) {
                refund = (int) Math.round(order.getPaidAmount() * (1 - GUEST_NO_SHOW_PENALTY_RATE));
            }
            order.setStatus(OrderStatus.CANCELLED_GUEST.name());

            Guide guide = guideRepository.findById(order.getGuideId()).orElse(null);
            if (guide != null) {
                guide.setOrders(Math.max(0, guide.getOrders() - 1));
                guideRepository.save(guide);
            }
        }

        order.setRefundAmount(refund);
        order.setCompensation(compensation);
        order.setCreditChange(creditChange);
        order.setFinishedAt(LocalDateTime.now());
        return toDto(orderRepository.save(order));
    }

    private GuideOrder getOrder(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("订单不存在: id=" + id));
    }

    private void requireStatus(GuideOrder order, OrderStatus expected, String action) {
        if (!expected.name().equals(order.getStatus())) {
            throw new IllegalArgumentException(
                    "当前状态不允许" + action + "（需为 " + expected.name() + "，实际 " + order.getStatus() + "）");
        }
    }

    private GuideDto toDto(Guide g) {
        return new GuideDto(
                g.getId(), g.getName(), g.isVerified(), g.getYears(),
                String.format("%.1f", g.getRating()), g.getReviews(), g.getOrders(),
                g.getPrice(), g.getColor(), g.getType(), g.getIntro(),
                split(g.getTags()), split(g.getPlaces()), split(g.getLanguages()),
                g.getCreditScore()
        );
    }

    private OrderDto toDto(GuideOrder o) {
        return new OrderDto(o.getId(), "OP" + o.getOrderNo(), o.getGuideName(), o.getColor(),
                o.getPlace(), o.getDate(), o.getDays(), o.getPeople(),
                o.getContact(), o.getPhone(), o.getTotal(), o.getStatus(),
                o.getPaidAmount(), o.getRefundAmount(), o.getCompensation(), o.getCreditChange(),
                o.getRating(), o.getReview());
    }

    private List<String> split(String csv) {
        if (csv == null || csv.isBlank()) return List.of();
        return Arrays.stream(csv.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toList());
    }
}
