package com.elec5619p5g1.finance_tracker.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.elec5619p5g1.finance_tracker.Entity.Achievement;
import com.elec5619p5g1.finance_tracker.Entity.AchievementHistory;

public interface AchievementHistoryRepository extends JpaRepository<AchievementHistory, Long> {
    boolean existsByUserIdAndAchievementName(Long userId, String achievementName);
    
    List<AchievementHistory> findByUserId(Long userId);

    @Query("SELECT h.achievement FROM AchievementHistory h WHERE h.userId = :userId")
    List<Achievement> findAchievementsByUserId(Long userId);}
