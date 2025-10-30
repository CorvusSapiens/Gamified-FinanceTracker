package com.elec5619p5g1.finance_tracker.Utility;

import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.Role;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@RequiredArgsConstructor
@Component
public class AdminAccountInitializer {
    private static final Logger logger = LoggerFactory.getLogger(AdminAccountInitializer.class);
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final RedisTemplate redisTemplate;

    @PostConstruct
    @Transactional
    public void initializeAdminAccount() {
        try {
            if (!checkIfAdminExists()) {
                logger.warn("No ADMIN found. Creating default admin account...");
                createDefaultAdmin();
            } else {
                String adminUsername = getadminUsername();
                String adminPassword = getadminPassword();

                logger.info("Admin account already exists! Username: '{}' Password: '{}'", adminUsername, adminPassword);
            }

        } catch (Exception e) {
            logger.error("Error during admin account initialisation: ", e);
        }
    }

    private User createDefaultAdmin() {
        String adminName = "admin";
        Optional<User> existingUser = userRepository.findByUsername(adminName);

        if(existingUser.isPresent()) {
            String attemptedName = adminName;
            //adminName = adminName + String.valueOf(System.currentTimeMillis() % 100000);
            logger.info("Admin already exists");
        }

        User adminUser = new User();
        String adminPassword = "admin";
        adminUser.setUsername(adminName);
        adminUser.setEmail(adminName + "@admin.com");
        adminUser.setPassword(passwordEncoder.encode(adminPassword));
       
        adminUser.setRole(Role.ADMIN);
        adminUser.setCreatedAt(LocalDateTime.now());
        adminUser.setUpdatedAt(LocalDateTime.now());
        adminUser.setDefaultCurrencyType(com.elec5619p5g1.finance_tracker.Enum.CurrencyType.USD);

        userRepository.save(adminUser);
        logger.warn("===============");
        logger.warn("Admin created with email '{}' and password '{}'", adminUser.getEmail(), adminPassword);
        logger.warn("===============");
        redisTemplate.opsForValue().set("admin:username", adminName);
        redisTemplate.opsForValue().set("admin:email", adminUser.getEmail());
        redisTemplate.opsForValue().set("admin:password", adminPassword);

        return adminUser;
    }

    private boolean checkIfAdminExists() {
        return userRepository.findByRole(Role.ADMIN).iterator().hasNext();
    }

    @Scheduled(fixedDelay = 300000)
    public void rollAdminPassword() {
        Optional<User> adminOptional = userRepository.findByUsername((String) redisTemplate.opsForValue().get("admin:username"));
        if(adminOptional.isPresent()) {
            String newPassword = "admin";

            User admin = adminOptional.get();
            admin.setPassword(passwordEncoder.encode(newPassword));
            userRepository.save(admin);

            logger.info("Admin account rolled password: '{}', at {}", newPassword, LocalDateTime.now());
        }
    }

    private String generateRandomPassword() {
        return UUID.randomUUID().toString().substring(0, 24);
    }

    private String getadminUsername() {
        return (String) redisTemplate.opsForValue().get("admin:username");
    }

    private String getadminEmail() {
        return (String) redisTemplate.opsForValue().get("admin:email");
    }

    private String getadminPassword() {
        return (String) redisTemplate.opsForValue().get("admin:password");
    }
}
