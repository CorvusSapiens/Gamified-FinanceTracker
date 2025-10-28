package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.*;
import com.elec5619p5g1.finance_tracker.Repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AchievementService {

    @Autowired
    private AchievementRepository achievementRepository;
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AchievementHistoryRepository achievementHistoryRepository;

    public void checkFirstTransaction(Long userId, boolean hasTransactions) {
        if (hasTransactions &&
            !achievementHistoryRepository.existsByUserIdAndAchievementName(userId,"First Transaction")) {

            Achievement achievement = achievementRepository.findByName("First Transaction")
                    .orElseThrow(() -> new RuntimeException("Achievement not found"));

            AchievementHistory history = new AchievementHistory();
            history.setUserId(userId);
            history.setAchievement(achievement);
            achievementHistoryRepository.save(history);

            long reward = achievement.getRewardPoints();
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            long currentPoints = Optional.ofNullable(user.getTokenBalance()).orElse(0L);
            user.setTokenBalance(currentPoints  + reward);
            userRepository.save(user);

            System.out.println("User " + userId + " unlocked: " + achievement.getName());
        }
    }
}
