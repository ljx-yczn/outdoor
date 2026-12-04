package com.outdoorpartner.service;

import com.outdoorpartner.dto.GuideDto;
import com.outdoorpartner.dto.OrderDto;
import com.outdoorpartner.dto.OrderRequest;
import com.outdoorpartner.entity.Guide;
import com.outdoorpartner.entity.GuideOrder;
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
        order.setStatus("PENDING");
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

    private GuideDto toDto(Guide g) {
        return new GuideDto(
                g.getId(), g.getName(), g.isVerified(), g.getYears(),
                String.format("%.1f", g.getRating()), g.getReviews(), g.getOrders(),
                g.getPrice(), g.getColor(), g.getType(), g.getIntro(),
                split(g.getTags()), split(g.getPlaces()), split(g.getLanguages())
        );
    }

    private OrderDto toDto(GuideOrder o) {
        return new OrderDto(o.getId(), "OP" + o.getOrderNo(), o.getGuideName(), o.getColor(),
                o.getPlace(), o.getDate(), o.getDays(), o.getPeople(),
                o.getContact(), o.getPhone(), o.getTotal(), o.getStatus());
    }

    private List<String> split(String csv) {
        if (csv == null || csv.isBlank()) return List.of();
        return Arrays.stream(csv.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toList());
    }
}
