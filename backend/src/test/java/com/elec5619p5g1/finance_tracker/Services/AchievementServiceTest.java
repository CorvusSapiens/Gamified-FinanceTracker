package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Achievement;
import com.elec5619p5g1.finance_tracker.Entity.AchievementHistory;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Repository.AchievementHistoryRepository;
import com.elec5619p5g1.finance_tracker.Repository.AchievementRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AchievementServiceTest {

  @Mock private AchievementRepository achievementRepository;
  @Mock private AchievementHistoryRepository achievementHistoryRepository;
  @Mock private UserRepository userRepository;

  @InjectMocks
  private AchievementService service;

  private User user;

  @BeforeEach
  void init() {
    user = new User();
    user.setId(1L);
    user.setUsername("bob");
    user.setTokenBalance(10L);
  }

  @Test
  void checkFirstTransaction_awardsPoints_and_recordsHistory() {
    Achievement ach = new Achievement();
    ach.setName("First Transaction");
    ach.setRewardPoints(500L);

    when(achievementHistoryRepository.existsByUserIdAndAchievementName(1L, "First Transaction"))
        .thenReturn(false);
    when(achievementRepository.findByName("First Transaction"))
        .thenReturn(Optional.of(ach));
    when(userRepository.findById(1L)).thenReturn(Optional.of(user));

    service.checkFirstTransaction(1L, true);

    verify(achievementHistoryRepository).save(any(AchievementHistory.class));
    verify(userRepository).save(argThat(u -> u.getTokenBalance() == 510L));
  }

  @Test
  void checkFirstTransaction_noop_whenAlreadyUnlocked() {
    when(achievementHistoryRepository.existsByUserIdAndAchievementName(1L, "First Transaction"))
        .thenReturn(true);

    service.checkFirstTransaction(1L, true);

    verify(achievementHistoryRepository, never()).save(any());
    verify(userRepository, never()).save(any());
  }

  @Test
  void checkBigSpender_expenseOverThreshold_unlocksAndAwards() {
    Achievement ach = new Achievement();
    ach.setName("Big Spender");
    ach.setRewardPoints(1000L);

    when(achievementHistoryRepository.existsByUserIdAndAchievementName(1L, "Big Spender"))
        .thenReturn(false);
    when(achievementRepository.findByName("Big Spender")).thenReturn(Optional.of(ach));
    when(userRepository.findById(1L)).thenReturn(Optional.of(user));

    service.checkBigSpender(1L, "EXPENSE", 1500.0);

    verify(achievementHistoryRepository).save(any(AchievementHistory.class));
    verify(userRepository).save(argThat(u -> u.getTokenBalance() == 1010L));
  }

  @Test
  void checkBigSpender_noop_whenBelowThreshold_orNotExpense() {
    service.checkBigSpender(1L, "EXPENSE", 999.0);
    service.checkBigSpender(1L, "INCOME", 1500.0);

    verify(achievementHistoryRepository, never()).save(any());
    verify(userRepository, never()).save(any());
  }

  @Test
  void checkSmallSteps_unlocksAtTen_and_awards() {
    Achievement ach = new Achievement();
    ach.setName("Small Steps");
    ach.setRewardPoints(300L);

    when(achievementHistoryRepository.existsByUserIdAndAchievementName(1L, "Small Steps"))
        .thenReturn(false);
    when(achievementRepository.findByName("Small Steps")).thenReturn(Optional.of(ach));
    when(userRepository.findById(1L)).thenReturn(Optional.of(user));

    service.checkSmallSteps(1L, 10L);

    verify(achievementHistoryRepository).save(any(AchievementHistory.class));
    verify(userRepository).save(argThat(u -> u.getTokenBalance() == 310L));
  }
}