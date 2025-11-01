package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.Entity.Achievement;
import com.elec5619p5g1.finance_tracker.Repository.AchievementHistoryRepository;
import com.elec5619p5g1.finance_tracker.Repository.AchievementRepository;
import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;
import org.junit.jupiter.api.Test;
import org.mockito.MockedStatic;
import org.mockito.Mockito;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.anyLong;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AchievementController.class)
@AutoConfigureMockMvc(addFilters = false)
class AchievementControllerTest {

  @Autowired MockMvc mvc;

  @MockBean AchievementRepository achievementRepository;
  @MockBean AchievementHistoryRepository achievementHistoryRepository;

  private static Achievement ach(long id, String name) {
    Achievement a = new Achievement();
    a.setId(id);
    a.setName(name);
    return a;
  }

  @Test
  void getAllAchievements_returnsList() throws Exception {
    Mockito.when(achievementRepository.findAll()).thenReturn(List.of(ach(1,"A"), ach(2,"B")));

    mvc.perform(get("/api/achievements"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.length()").value(2))
        .andExpect(jsonPath("$[0].name").value("A"));
  }

  @Test
  void getAchievementById_returnsItem() throws Exception {
    Mockito.when(achievementRepository.findById(5L)).thenReturn(Optional.of(ach(5,"X")));
    mvc.perform(get("/api/achievements/5"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.name").value("X"));
  }

  @Test
  void getAchievementByName_returnsItem() throws Exception {
    Mockito.when(achievementRepository.findByName("First Transaction"))
        .thenReturn(Optional.of(ach(1,"First Transaction")));
    mvc.perform(get("/api/achievements/by-name/First Transaction"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.id").value(1));
  }

  @Test
  void getUnlockedAchievements_usesCurrentUserId() throws Exception {
    try (MockedStatic<SecurityUtils> mocked = Mockito.mockStatic(SecurityUtils.class)) {
      mocked.when(SecurityUtils::getCurrentUserId).thenReturn(42L);
      Mockito.when(achievementHistoryRepository.findAchievementsByUserId(42L))
          .thenReturn(List.of(ach(1,"A1")));

      mvc.perform(get("/api/achievements/unlocked-list"))
          .andExpect(status().isOk())
          .andExpect(jsonPath("$[0].name").value("A1"));
    }
  }

  @Test
  void hasUnlockedAchievement_returnsBoolean() throws Exception {
    try (MockedStatic<SecurityUtils> mocked = Mockito.mockStatic(SecurityUtils.class)) {
      mocked.when(SecurityUtils::getCurrentUserId).thenReturn(7L);
      Mockito.when(achievementHistoryRepository.existsByUserIdAndAchievementName(7L, "A"))
          .thenReturn(true);

      mvc.perform(get("/api/achievements/check-unlocked/A"))
          .andExpect(status().isOk())
          .andExpect(content().string("true"));
    }
  }

  @Test
  void getAllAchievementsAdmin_returnsList() throws Exception {
    Mockito.when(achievementRepository.findAll()).thenReturn(List.of(ach(3,"AdminA")));
    mvc.perform(get("/api/achievements/all-list"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$[0].name").value("AdminA"));
  }
}