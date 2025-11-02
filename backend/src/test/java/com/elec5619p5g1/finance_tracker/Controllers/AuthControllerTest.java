package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Authenticate.LoginRequest;
import com.elec5619p5g1.finance_tracker.DTO.Authenticate.RegisterRequest;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Security.JwtUtil;
import com.elec5619p5g1.finance_tracker.Services.AccountService;
import com.elec5619p5g1.finance_tracker.Services.CategoryService;
import com.elec5619p5g1.finance_tracker.Services.LedgerService;
import com.elec5619p5g1.finance_tracker.Services.UserService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AuthController.class)
@AutoConfigureMockMvc(addFilters = false)
class AuthControllerTest {

  @Autowired MockMvc mvc;
  @Autowired ObjectMapper om;

  @MockBean UserService userService;
  @MockBean JwtUtil jwtUtil;
  @MockBean CategoryService categoryService;
  @MockBean AccountService accountService;
  @MockBean LedgerService ledgerService;

  private static User user(Long id, String username, String email) {
    User u = new User();
    u.setId(id);
    u.setUsername(username);
    u.setEmail(email);
    u.setPassword("hashed");
    return u;
  }

  @Test
  void login_success_returnsTokens() throws Exception {
    User u = user(1L, "alice", "a@example.com");
    Mockito.when(userService.findByEmail("a@example.com")).thenReturn(Optional.of(u));
    Mockito.when(userService.userPasswordMatches(u, "secret")).thenReturn(true);
    Mockito.when(jwtUtil.generateToken(u)).thenReturn("access");
    Mockito.when(jwtUtil.generateRefreshToken(u)).thenReturn("refresh");

    var req = new LoginRequest();
    req.setEmail("a@example.com");
    req.setPassword("secret");

    mvc.perform(post("/api/auth/login")
        .contentType(MediaType.APPLICATION_JSON)
        .content(om.writeValueAsString(req)))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.accessToken").value("access"))
        .andExpect(jsonPath("$.refreshToken").value("refresh"));
  }

  @Test
  void login_invalidCredentials_returns401() throws Exception {
    Mockito.when(userService.findByEmail("a@example.com")).thenReturn(Optional.empty());

    var req = new LoginRequest();
    req.setEmail("a@example.com");
    req.setPassword("bad");

    mvc.perform(post("/api/auth/login")
        .contentType(MediaType.APPLICATION_JSON)
        .content(om.writeValueAsString(req)))
        .andExpect(status().isUnauthorized());
  }

  @Test
  void register_success_createsUserAndDefaults() throws Exception {
    Mockito.when(userService.findByUsername("bob")).thenReturn(Optional.empty());
    Mockito.when(userService.findByEmail("b@example.com")).thenReturn(Optional.empty());

    User created = user(2L, "bob", "b@example.com");
    Mockito.when(userService.createUser("bob", "b@example.com", "passbob")).thenReturn(created);

    var req = new RegisterRequest();
    req.setUsername("bob");
    req.setEmail("b@example.com");
    req.setPassword("passbob");
    req.setAdmin(false);

    mvc.perform(post("/api/auth/register")
        .contentType(MediaType.APPLICATION_JSON)
        .content(om.writeValueAsString(req)))
        .andExpect(status().isCreated())
        .andExpect(jsonPath("$.username").value("bob"))
        .andExpect(jsonPath("$.email").value("b@example.com"));

    Mockito.verify(categoryService).impartUserDefaultCategories(created);
    Mockito.verify(accountService).create(eq(2L), anyString(), eq(BigDecimal.ZERO), any(), eq(false), isNull());
    Mockito.verify(ledgerService).createNewLedger(2L, "General", "personal");
  }

  @Test
  void register_conflictUsername_returns400() throws Exception {
    Mockito.when(userService.findByUsername("bob")).thenReturn(Optional.of(new User()));

    var req = new RegisterRequest();
    req.setUsername("bob");
    req.setEmail("b@example.com");
    req.setPassword("passbob");

    mvc.perform(post("/api/auth/register")
        .contentType(MediaType.APPLICATION_JSON)
        .content(om.writeValueAsString(req)))
        .andExpect(status().isBadRequest());
  }

  @Test
  void login_invalidPassword_returns401() throws Exception {
    User u = user(1L, "alice", "a@example.com");
    Mockito.when(userService.findByEmail("a@example.com")).thenReturn(Optional.of(u));
    Mockito.when(userService.userPasswordMatches(u, "wrong")).thenReturn(false);

    var req = new LoginRequest();
    req.setEmail("a@example.com");
    req.setPassword("wrong");

    mvc.perform(post("/api/auth/login")
        .contentType(MediaType.APPLICATION_JSON)
        .content(om.writeValueAsString(req)))
        .andExpect(status().isUnauthorized());
  }

  @Test
  void register_conflictEmail_returns400() throws Exception {
    Mockito.when(userService.findByUsername("bob")).thenReturn(Optional.empty());
    Mockito.when(userService.findByEmail("b@example.com")).thenReturn(Optional.of(new User()));

    var req = new RegisterRequest();
    req.setUsername("bob");
    req.setEmail("b@example.com");
    req.setPassword("passbob");

    mvc.perform(post("/api/auth/register")
        .contentType(MediaType.APPLICATION_JSON)
        .content(om.writeValueAsString(req)))
        .andExpect(status().isBadRequest());
  }

  @Test
  void register_adminUser_createsAdmin() throws Exception {
    Mockito.when(userService.findByUsername("admin")).thenReturn(Optional.empty());
    Mockito.when(userService.findByEmail("admin@example.com")).thenReturn(Optional.empty());

    User created = user(3L, "admin", "admin@example.com");
    created.setRole(com.elec5619p5g1.finance_tracker.Enum.Role.ADMIN);
    Mockito.when(userService.createAdminUser("admin", "admin@example.com", "adminpass")).thenReturn(created);

    var req = new RegisterRequest();
    req.setUsername("admin");
    req.setEmail("admin@example.com");
    req.setPassword("adminpass");
    req.setAdmin(true);

    mvc.perform(post("/api/auth/register")
        .contentType(MediaType.APPLICATION_JSON)
        .content(om.writeValueAsString(req)))
        .andExpect(status().isCreated())
        .andExpect(jsonPath("$.username").value("admin"));

    verify(categoryService, never()).impartUserDefaultCategories(any());
    verify(accountService, never()).create(anyLong(), anyString(), any(), any(), anyBoolean(), any());
    verify(ledgerService, never()).createNewLedger(anyLong(), anyString(), anyString());
  }

  @Test
  void refreshToken_success_returnsNewAccessToken() throws Exception {
    User u = user(1L, "alice", "a@example.com");
    Mockito.when(jwtUtil.isTokenValid("valid-refresh-token")).thenReturn(true);
    Mockito.when(jwtUtil.extractUsername("valid-refresh-token")).thenReturn("alice");
    Mockito.when(userService.findByUsername("alice")).thenReturn(Optional.of(u));
    Mockito.when(jwtUtil.generateToken(u)).thenReturn("new-access-token");

    mvc.perform(post("/api/auth/refresh")
        .header("Authorization", "Bearer valid-refresh-token"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.accessToken").value("new-access-token"))
        .andExpect(jsonPath("$.tokenType").value("Bearer"));
  }

  @Test
  void refreshToken_invalidToken_returns401() throws Exception {
    Mockito.when(jwtUtil.isTokenValid("invalid-token")).thenReturn(false);

    mvc.perform(post("/api/auth/refresh")
        .header("Authorization", "Bearer invalid-token"))
        .andExpect(status().isUnauthorized());
  }

  @Test
  void refreshToken_userNotFound_returns401() throws Exception {
    Mockito.when(jwtUtil.isTokenValid("valid-token")).thenReturn(true);
    Mockito.when(jwtUtil.extractUsername("valid-token")).thenReturn("nonexistent");
    Mockito.when(userService.findByUsername("nonexistent")).thenReturn(Optional.empty());

    mvc.perform(post("/api/auth/refresh")
        .header("Authorization", "Bearer valid-token"))
        .andExpect(status().isUnauthorized());
  }

  @Test
  void validateToken_validToken_returnsTrue() throws Exception {
    Mockito.when(jwtUtil.isTokenValid("valid-token")).thenReturn(true);
    Mockito.when(jwtUtil.extractUsername("valid-token")).thenReturn("alice");
    Mockito.when(jwtUtil.extractUserId("valid-token")).thenReturn(1L);
    Mockito.when(jwtUtil.extractRole("valid-token")).thenReturn("USER");

    mvc.perform(post("/api/auth/validate")
        .header("Authorization", "Bearer valid-token"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.valid").value(true))
        .andExpect(jsonPath("$.username").value("alice"))
        .andExpect(jsonPath("$.userId").value(1L))
        .andExpect(jsonPath("$.role").value("USER"));
  }

  @Test
  void validateToken_invalidToken_returnsFalse() throws Exception {
    Mockito.when(jwtUtil.isTokenValid("invalid-token")).thenReturn(false);

    mvc.perform(post("/api/auth/validate")
        .header("Authorization", "Bearer invalid-token"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.valid").value(false));
  }

  @Test
  void validateToken_withException_returnsFalse() throws Exception {
    Mockito.when(jwtUtil.isTokenValid("error-token")).thenThrow(new RuntimeException("Token error"));

    mvc.perform(post("/api/auth/validate")
        .header("Authorization", "Bearer error-token"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.valid").value(false));
  }
}