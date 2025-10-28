package com.elec5619p5g1.finance_tracker.Utility;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import com.elec5619p5g1.finance_tracker.Entity.Achievement;
import com.elec5619p5g1.finance_tracker.Repository.AchievementRepository;

@Component
public class AchivementInitializer implements CommandLineRunner {

    private final AchievementRepository achievementRepository;

    public AchivementInitializer(AchievementRepository achievementRepository) {
        this.achievementRepository = achievementRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        // first achievement
        if (achievementRepository.findByName("First Transaction").isEmpty()) {
            Achievement firstTransaction = new Achievement();
            firstTransaction.setName("First Transaction");
            firstTransaction.setDescription("You’ve completed your first transaction!");
            firstTransaction.setRewardPoints(500L);
            achievementRepository.save(firstTransaction);
            System.out.println("Added default achievement: " + firstTransaction.getName());
        } else {
            System.out.println("Achievement 'First Transaction' already exists, skipping...");
        }
    }
}
