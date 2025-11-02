package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Accounts.CreateAccountRequest;
import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;
import com.elec5619p5g1.finance_tracker.Services.AccountService;
import com.elec5619p5g1.finance_tracker.Services.UserService;
import com.elec5619p5g1.finance_tracker.Utility.DataUtils;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.MockedStatic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AccountController.class)
@AutoConfigureMockMvc(addFilters = false)
class AccountControllerTest {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private AccountService accountService;

    @MockBean
    private UserService userService;

    @MockBean
    private DataUtils dataUtils;

    private Account account;
    private User user;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setId(1L);

        account = new Account("Test Account", user);
        account.setId(1L);
        account.setBalance(BigDecimal.valueOf(1000));
        account.setCurrency(CurrencyType.AUD);
        account.setActive(true);
    }

    @Test
    void testCreateAccount_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateAccountRequest request = new CreateAccountRequest();
            request.setName("New Account");
            request.setCurrency("au");
            request.setBalance("500");

            when(accountService.ifUserOwnedAccountWithNameExists(1L, "New Account")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("500")).thenReturn(true);
            when(dataUtils.parseAmount("500")).thenReturn(BigDecimal.valueOf(500));
            when(accountService.create(anyLong(), anyString(), any(), any(), anyBoolean(), isNull()))
                    .thenReturn(account);
            when(accountService.save(any(Account.class))).thenReturn(account);

            mvc.perform(post("/api/account/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.name").value("Test Account"));
        }
    }

    @Test
    void testCreateAccount_DuplicateName() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateAccountRequest request = new CreateAccountRequest();
            request.setName("Existing Account");
            request.setCurrency("au");

            when(accountService.ifUserOwnedAccountWithNameExists(1L, "Existing Account")).thenReturn(true);

            mvc.perform(post("/api/account/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testGetAccountsList() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<Account> accounts = new ArrayList<>();
            accounts.add(account);

            when(userService.getUserAccounts(1L)).thenReturn(accounts);
            when(dataUtils.getCurrencySymbol(CurrencyType.AUD)).thenReturn("AU$");

            mvc.perform(get("/api/account/"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.accountsList").isArray());
        }
    }

    @Test
    void testToggleActivation_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(accountService.setActive(1L, false)).thenReturn(false);

            mvc.perform(put("/api/account/toggleActivation")
                    .param("accountId", "1"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$").value(false));
        }
    }

    @Test
    void testToggleActivation_Forbidden() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(2L);

            Account otherAccount = new Account("Other", new User());
            otherAccount.setId(1L);
            User otherUser = new User();
            otherUser.setId(99L);
            otherAccount.setOwner(otherUser);

            when(accountService.findById(1L)).thenReturn(Optional.of(otherAccount));

            mvc.perform(put("/api/account/toggleActivation")
                    .param("accountId", "1"))
                    .andExpect(status().isForbidden());
        }
    }

    @Test
    void testPrecreationContext() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<CurrencyType> currencies = new ArrayList<>();
            currencies.add(CurrencyType.AUD);
            currencies.add(CurrencyType.USD);

            when(userService.getUserCurrencies(1L)).thenReturn(currencies);

            mvc.perform(get("/api/account/create-context"))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testCreateAccount_InvalidCurrency() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateAccountRequest request = new CreateAccountRequest();
            request.setName("New Account");
            request.setCurrency("invalid");

            when(accountService.ifUserOwnedAccountWithNameExists(1L, "New Account")).thenReturn(false);
            when(dataUtils.getCurrencyType("invalid")).thenThrow(new IllegalArgumentException());

            mvc.perform(post("/api/account/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateAccount_InvalidBalance() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateAccountRequest request = new CreateAccountRequest();
            request.setName("New Account");
            request.setCurrency("au");
            request.setBalance("invalid");

            when(accountService.ifUserOwnedAccountWithNameExists(1L, "New Account")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("invalid")).thenReturn(false);

            mvc.perform(post("/api/account/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateAccount_WithCard_InvalidCardNumber() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateAccountRequest request = new CreateAccountRequest();
            request.setName("New Account");
            request.setCurrency("au");
            request.setBalance("500");
            request.setCard(true);
            request.setCardNumber("123"); // Invalid card number

            when(accountService.ifUserOwnedAccountWithNameExists(1L, "New Account")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("500")).thenReturn(true);
            when(dataUtils.parseAmount("500")).thenReturn(BigDecimal.valueOf(500));
            when(dataUtils.isValidCardNumber("123")).thenReturn(false);

            mvc.perform(post("/api/account/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateAccount_WithCard_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateAccountRequest request = new CreateAccountRequest();
            request.setName("Credit Card Account");
            request.setCurrency("au");
            request.setBalance("0");
            request.setCard(true);
            request.setCardNumber("4532-1234-5678-9010");

            Account cardAccount = new Account("Credit Card Account", user);
            cardAccount.setId(2L);
            cardAccount.setCard(true);
            cardAccount.setCardNumber("4532-1234-5678-9010");

            when(accountService.ifUserOwnedAccountWithNameExists(1L, "Credit Card Account")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("0")).thenReturn(true);
            when(dataUtils.parseAmount("0")).thenReturn(BigDecimal.ZERO);
            when(dataUtils.isValidCardNumber("4532-1234-5678-9010")).thenReturn(true);
            when(accountService.create(anyLong(), anyString(), any(), any(), anyBoolean(), isNull()))
                    .thenReturn(cardAccount);
            when(accountService.save(any(Account.class))).thenReturn(cardAccount);

            mvc.perform(post("/api/account/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.card").value(true));
        }
    }

    @Test
    void testCreateAccount_BalanceNull() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateAccountRequest request = new CreateAccountRequest();
            request.setName("New Account");
            request.setCurrency("au");
            request.setBalance(null);

            when(accountService.ifUserOwnedAccountWithNameExists(1L, "New Account")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(accountService.create(anyLong(), anyString(), any(), any(), anyBoolean(), isNull()))
                    .thenReturn(account);
            when(accountService.save(any(Account.class))).thenReturn(account);

            mvc.perform(post("/api/account/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testCreateAccount_WithoutCard() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateAccountRequest request = new CreateAccountRequest();
            request.setName("Regular Account");
            request.setCurrency("au");
            request.setBalance("1000");
            request.setCard(false);

            when(accountService.ifUserOwnedAccountWithNameExists(1L, "Regular Account")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("1000")).thenReturn(true);
            when(dataUtils.parseAmount("1000")).thenReturn(BigDecimal.valueOf(1000));
            when(accountService.create(anyLong(), anyString(), any(), any(), anyBoolean(), isNull()))
                    .thenReturn(account);
            when(accountService.save(any(Account.class))).thenReturn(account);

            mvc.perform(post("/api/account/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.card").value(false));
        }
    }

    @Test
    void testCreateAccount_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateAccountRequest request = new CreateAccountRequest();
            request.setName("New Account");
            request.setCurrency("au");
            request.setBalance("500");

            when(accountService.ifUserOwnedAccountWithNameExists(1L, "New Account")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("500")).thenReturn(true);
            when(dataUtils.parseAmount("500")).thenReturn(BigDecimal.valueOf(500));
            when(accountService.create(anyLong(), anyString(), any(), any(), anyBoolean(), isNull()))
                    .thenThrow(new RuntimeException("Database error"));

            mvc.perform(post("/api/account/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testPrecreationContext_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(userService.getUserCurrencies(1L)).thenThrow(new RuntimeException("Database error"));

            mvc.perform(get("/api/account/create-context"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testGetAccountsList_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(userService.getUserAccounts(1L)).thenThrow(new RuntimeException("Database error"));

            mvc.perform(get("/api/account/"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testToggleActivation_NoSuchElementException() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(accountService.findById(1L)).thenReturn(Optional.empty());

            mvc.perform(put("/api/account/toggleActivation")
                    .param("accountId", "1"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testToggleActivation_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(accountService.setActive(1L, false)).thenThrow(new RuntimeException("Database error"));

            mvc.perform(put("/api/account/toggleActivation")
                    .param("accountId", "1"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testCreateAccount_WithCard_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateAccountRequest request = new CreateAccountRequest();
            request.setName("Credit Card Account");
            request.setCurrency("au");
            request.setBalance("0");
            request.setCard(true);
            request.setCardNumber("4532-1234-5678-9010");

            when(accountService.ifUserOwnedAccountWithNameExists(1L, "Credit Card Account")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("0")).thenReturn(true);
            when(dataUtils.parseAmount("0")).thenReturn(BigDecimal.ZERO);
            when(dataUtils.isValidCardNumber("4532-1234-5678-9010")).thenReturn(true);
            when(accountService.create(anyLong(), anyString(), any(), any(), anyBoolean(), isNull()))
                    .thenReturn(account);
            when(accountService.save(any(Account.class)))
                    .thenThrow(new RuntimeException("Database error"));

            mvc.perform(post("/api/account/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isInternalServerError());
        }
    }
}

