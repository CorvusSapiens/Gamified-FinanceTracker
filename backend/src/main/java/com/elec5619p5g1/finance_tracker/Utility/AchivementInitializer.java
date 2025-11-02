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
        // first transaction achievement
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

        // big spender achievement
        if (achievementRepository.findByName("Big Spender").isEmpty()) {
            Achievement bigSpender = new Achievement();
            bigSpender.setName("Big Spender");
            bigSpender.setDescription("You spent over 1000 in one go!");
            bigSpender.setRewardPoints(1000L);
            achievementRepository.save(bigSpender);
            System.out.println("Added default achievement: " + bigSpender.getName());
        } else {
            System.out.println("Achievement 'Big Spender' already exists, skipping...");
        }

        // Small Steps achievement
        if (achievementRepository.findByName("Small Steps").isEmpty()) {
            Achievement smallSteps = new Achievement();
            smallSteps.setName("Small Steps");
            smallSteps.setDescription("You have logged 10 transactions!");
            smallSteps.setRewardPoints(300L);
            achievementRepository.save(smallSteps);
            System.out.println("Added default achievement: " + smallSteps.getName());
        } else {
            System.out.println("Achievement 'Small Steps' already exists, skipping...");
        }
    }
}
