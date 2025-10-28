package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.Entity.Achievement;
import com.elec5619p5g1.finance_tracker.Repository.AchievementRepository;
import com.elec5619p5g1.finance_tracker.Repository.AchievementHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;

import java.util.List;

@RestController
@RequestMapping("/api/achievements")
public class AchievementController {

    @Autowired
    private AchievementRepository achievementRepository;

    @Autowired
    private AchievementHistoryRepository achievementHistoryRepository;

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

    // Get achievement by name
    @GetMapping("/by-name/{name}")
    public Achievement getAchievementByName(@PathVariable String name) {
        return achievementRepository.findByName(name)
                .orElseThrow(() -> new RuntimeException("Achievement not found"));
    }

    // Get unlocked achievements for a specific user
    @GetMapping("/unlocked-list")
    public List<Achievement> getUnlockedAchievements() {
        long userId = SecurityUtils.getCurrentUserId();
        return achievementHistoryRepository.findAchievementsByUserId(userId);
    }

    // Check if a user has unlocked a specific achievement
    @GetMapping("/check-unlocked/{achievementName}")
    public boolean hasUnlockedAchievement(
            @PathVariable String achievementName
    ) {
        long userId = SecurityUtils.getCurrentUserId();
        return achievementHistoryRepository.existsByUserIdAndAchievementName(userId, achievementName);
    }

    // Get all achievements 
    @GetMapping("/all-list")
    public List<Achievement> getAllAchievementsAdmin() {
        return achievementRepository.findAll(); 
}
}