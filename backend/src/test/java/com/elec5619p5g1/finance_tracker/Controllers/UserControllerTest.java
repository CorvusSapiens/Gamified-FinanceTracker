package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Services.CategoryService;
import com.elec5619p5g1.finance_tracker.Services.UserService;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;
import org.mockito.MockedStatic;

import static org.mockito.Mockito.mockStatic;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(UserController.class)
@AutoConfigureMockMvc(addFilters = false)
class UserControllerTest {

  @Autowired MockMvc mvc;

  @MockBean UserService userService;
  @MockBean CategoryService categoryService;

  private static Category cat(long id, String name, TransactionType type) {
    Category c = new Category();
    c.setId(id);
    c.setName(name);
    c.setTransactionType(type);
    return c;
  }

  @Test
  void getUserCategories_returnsAll_whenNoTypeFilter() throws Exception {
    Mockito.when(userService.getUserAccessibleCategories(1L))
        .thenReturn(List.of(
            cat(10L, "Food", TransactionType.EXPENSE),
            cat(11L, "Salary", TransactionType.INCOME)
        ));

    mvc.perform(get("/api/users/1/categories"))
        .andExpect(status().isOk())
        .andExpect(content().contentType(MediaType.APPLICATION_JSON))
        .andExpect(jsonPath("$[0].id").value(10))
        .andExpect(jsonPath("$[0].name").value("Food"))
        .andExpect(jsonPath("$[0].transactionType").value("EXPENSE"))
        .andExpect(jsonPath("$[1].name").value("Salary"));
  }

  @Test
  void getUserCategories_filtersByType_whenTypeProvided() throws Exception {
    Mockito.when(userService.getUserAccessibleCategories(1L))
        .thenReturn(List.of(
            cat(10L, "Food", TransactionType.EXPENSE),
            cat(11L, "Salary", TransactionType.INCOME)
        ));

    mvc.perform(get("/api/users/1/categories").param("type", "EXPENSE"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.length()").value(1))
        .andExpect(jsonPath("$[0].name").value("Food"))
        .andExpect(jsonPath("$[0].transactionType").value("EXPENSE"));
  }

  @Test
  void testUpdateEmail_Success() throws Exception {
    try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
      mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

      com.elec5619p5g1.finance_tracker.Entity.User user = new com.elec5619p5g1.finance_tracker.Entity.User();
      user.setEmail("newemail@test.com");
      
      Mockito.when(userService.updateUserEmail(1L, "newemail@test.com")).thenReturn(user);

      mvc.perform(put("/api/users/email")
          .contentType(MediaType.APPLICATION_JSON)
          .content("{\"email\":\"newemail@test.com\"}"))
          .andExpect(status().isOk())
          .andExpect(jsonPath("$.email").value("newemail@test.com"));
    }
  }

  @Test
  void testUpdateEmail_EmptyEmail() throws Exception {
    try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
      mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

      mvc.perform(put("/api/users/email")
          .contentType(MediaType.APPLICATION_JSON)
          .content("{\"email\":\"\"}"))
          .andExpect(status().isBadRequest());
    }
  }

  @Test
  void testChangePassword_Success() throws Exception {
    try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
      mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

      com.elec5619p5g1.finance_tracker.Entity.User user = new com.elec5619p5g1.finance_tracker.Entity.User();
      Mockito.when(userService.changeUserPassword(1L, "oldpass", "newpass123")).thenReturn(user);

      mvc.perform(put("/api/users/password")
          .contentType(MediaType.APPLICATION_JSON)
          .content("{\"currentPassword\":\"oldpass\",\"newPassword\":\"newpass123\"}"))
          .andExpect(status().isOk())
          .andExpect(jsonPath("$.message").value("Password changed successfully"));
    }
  }

  @Test
  void testChangePassword_EmptyCurrentPassword() throws Exception {
    try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
      mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

      mvc.perform(put("/api/users/password")
          .contentType(MediaType.APPLICATION_JSON)
          .content("{\"currentPassword\":\"\",\"newPassword\":\"newpass123\"}"))
          .andExpect(status().isBadRequest());
    }
  }
}