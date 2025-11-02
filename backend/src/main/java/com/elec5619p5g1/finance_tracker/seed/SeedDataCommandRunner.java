package com.elec5619p5g1.finance_tracker.seed;

import java.util.Arrays;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
@Order(100) // Run after other initializers
@RequiredArgsConstructor
public class SeedDataCommandRunner implements CommandLineRunner {
    private final SeedDataGenerator seedDataGenerator;

    @Override
    public void run(String... args) {
        // Check if --seed-data flag is present
        boolean shouldRun = Arrays.asList(args).contains("--seed-data");
        
        if (shouldRun) {
            log.info("Seed data generation requested via command line argument");
            try {
                seedDataGenerator.generateSeedData();
                log.info("Seed data generation completed via command line");
                // Exit successfully after seed generation
                System.exit(0);
            } catch (Exception e) {
                log.error("Failed to generate seed data via command line", e);
                System.exit(1);
            }
        }
    }
}

