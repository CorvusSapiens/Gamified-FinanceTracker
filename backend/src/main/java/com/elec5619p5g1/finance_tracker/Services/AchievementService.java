package com.elec5619p5g1.finance_tracker.Services;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.elec5619p5g1.finance_tracker.Entity.Achievement;
import com.elec5619p5g1.finance_tracker.Entity.AchievementHistory;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Repository.AchievementHistoryRepository;
import com.elec5619p5g1.finance_tracker.Repository.AchievementRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Service
public class AchievementService {
    private final AchievementRepository achievementRepository;
    private final AchievementHistoryRepository achievementHistoryRepository;
    private final UserRepository userRepository;

    public void checkFirstTransaction(Long userId, boolean hasTransactions) {
        if (hasTransactions &&
            !achievementHistoryRepository.existsByUserIdAndAchievementName(userId,"First Transaction")) {

            Achievement achievement = achievementRepository.findByName("First Transaction")
                    .orElseThrow(() -> new RuntimeException("Achievement not found"));

            AchievementHistory history = new AchievementHistory();
            history.setUserId(userId);
            history.setAchievement(achievement);
            achievementHistoryRepository.save(history);

            long reward = Optional.ofNullable(achievement.getRewardPoints()).orElse(0L);
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            long currentPoints = Optional.ofNullable(user.getTokenBalance()).orElse(0L);
            user.setTokenBalance(currentPoints  + reward);
            userRepository.save(user);

            System.out.println("User " + userId + " unlocked: " + achievement.getName());
        }
    }

    public void checkBigSpender(Long userId, String transactionType, double amount) {
        if (amount > 1000 && transactionType.equals("EXPENSE") &&   
            !achievementHistoryRepository.existsByUserIdAndAchievementName(userId,"Big Spender")) {

            Achievement achievement = achievementRepository.findByName("Big Spender")
                    .orElseThrow(() -> new RuntimeException("Achievement not found"));

            AchievementHistory history = new AchievementHistory();
            history.setUserId(userId);
            history.setAchievement(achievement);
            achievementHistoryRepository.save(history);

            long reward = Optional.ofNullable(achievement.getRewardPoints()).orElse(0L);
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            long currentPoints = Optional.ofNullable(user.getTokenBalance()).orElse(0L);
            user.setTokenBalance(currentPoints  + reward);
            userRepository.save(user);

            System.out.println("User " + userId + " unlocked: " + achievement.getName());
        }
    }   

    public void checkSmallSteps(Long userId, long transactionCount) {
        if (transactionCount >= 10 &&
            !achievementHistoryRepository.existsByUserIdAndAchievementName(userId,"Small Steps")) {

            Achievement achievement = achievementRepository.findByName("Small Steps")
                    .orElseThrow(() -> new RuntimeException("Achievement not found"));

            AchievementHistory history = new AchievementHistory();
            history.setUserId(userId);
            history.setAchievement(achievement);
            achievementHistoryRepository.save(history);

            long reward = Optional.ofNullable(achievement.getRewardPoints()).orElse(0L);
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            long currentPoints = Optional.ofNullable(user.getTokenBalance()).orElse(0L);
            user.setTokenBalance(currentPoints  + reward);
            userRepository.save(user);

            System.out.println("User " + userId + " unlocked: " + achievement.getName());
        }
    }
}
