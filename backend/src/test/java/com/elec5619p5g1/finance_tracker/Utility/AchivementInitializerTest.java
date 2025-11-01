package com.elec5619p5g1.finance_tracker.Utility;

import com.elec5619p5g1.finance_tracker.Entity.Achievement;
import com.elec5619p5g1.finance_tracker.Repository.AchievementRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AchivementInitializerTest {

  @Mock private AchievementRepository achievementRepository;

  @Test
  void run_insertsDefaults_whenMissing() throws Exception {
    AchivementInitializer init = new AchivementInitializer(achievementRepository);

    when(achievementRepository.findByName("First Transaction")).thenReturn(Optional.empty());
    when(achievementRepository.findByName("Big Spender")).thenReturn(Optional.empty());
    when(achievementRepository.findByName("Small Steps")).thenReturn(Optional.empty());

    final ArgumentCaptor<Achievement> cap = ArgumentCaptor.forClass(Achievement.class);

    init.run();

    verify(achievementRepository, times(3)).save(cap.capture());
    assertThat(cap.getAllValues().stream().map(Achievement::getName))
        .containsExactlyInAnyOrder("First Transaction", "Big Spender", "Small Steps");
  }

  @Test
  void run_skips_whenAlreadyExists() throws Exception {
    AchivementInitializer init = new AchivementInitializer(achievementRepository);

    when(achievementRepository.findByName("First Transaction")).thenReturn(Optional.of(new Achievement()));
    when(achievementRepository.findByName("Big Spender")).thenReturn(Optional.of(new Achievement()));
    when(achievementRepository.findByName("Small Steps")).thenReturn(Optional.of(new Achievement()));

    init.run();

    verify(achievementRepository, never()).save(any());
  }
}