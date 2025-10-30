package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.*;
import com.elec5619p5g1.finance_tracker.Repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@RequiredArgsConstructor
@Service
public class AchievementService {
    private final AchievementRepository achievementRepository;
    private final AchievementHistoryRepository achievementHistoryRepository;

    public void checkFirstTransaction(Long userId, boolean hasTransactions) {
        if (hasTransactions &&
            !achievementHistoryRepository.existsByUserIdAndAchievementId(userId,1L)) {

            Achievement achievement = achievementRepository.findById(1L)
                    .orElseThrow(() -> new RuntimeException("Achievement not found"));

            AchievementHistory history = new AchievementHistory();
            history.setUserId(userId);
            history.setAchievement(achievement);
            achievementHistoryRepository.save(history);

            System.out.println("User " + userId + " unlocked: " + achievement.getName());
        }
    }
}
