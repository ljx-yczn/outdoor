package com.outdoorpartner.repository;

import com.outdoorpartner.entity.GuideOrder;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GuideOrderRepository extends JpaRepository<GuideOrder, Long> {

    List<GuideOrder> findAllByOrderByCreatedAtDesc();
}
