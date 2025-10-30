package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.Entity.Achievement;
import com.elec5619p5g1.finance_tracker.Repository.AchievementRepository;
import com.elec5619p5g1.finance_tracker.Repository.AchievementHistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/achievements")
public class AchievementController {
    private final AchievementRepository achievementRepository;
    private final AchievementHistoryRepository achievementHistoryRepository;

    // Get all available achievements
    @GetMapping
    public List<Achievement> getAllAchievements() {
        return achievementRepository.findAll();
    }

    //Get achievement by ID
    @GetMapping("/{id}")
    public Achievement getAchievementById(@PathVariable Long id) {
        return achievementRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Achievement not found"));
    }

    // Get unlocked achievements for a specific user
    @GetMapping("/unlocked-list")
    public List<Achievement> getUnlockedAchievements() {
        long userId = SecurityUtils.getCurrentUserId();
        return achievementHistoryRepository.findAchievementsByUserId(userId);
    }

    // Check if a user has unlocked a specific achievement
    @GetMapping("/check-unlocked/{achievementId}")
    public boolean hasUnlockedAchievement(
            @PathVariable Long achievementId
    ) {
        long userId = SecurityUtils.getCurrentUserId();
        return achievementHistoryRepository.existsByUserIdAndAchievementId(userId, achievementId );
    }
}
