package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.Entity.Achievement;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AchievementRepository extends JpaRepository<Achievement, Long> {
    Optional<Achievement> findByName(String name);
}
