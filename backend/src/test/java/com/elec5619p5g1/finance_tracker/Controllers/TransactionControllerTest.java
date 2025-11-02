package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateTransactionDTO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateTransactionRequest;
import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.LedgerType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;
import com.elec5619p5g1.finance_tracker.Services.*;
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
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(TransactionController.class)
@AutoConfigureMockMvc(addFilters = false)
class TransactionControllerTest {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private TransactionService transactionService;

    @MockBean
    private RecurringTransactionService recurringTransactionService;

    @MockBean
    private UserService userService;

    @MockBean
    private DataUtils dataUtils;

    @MockBean
    private LedgerService ledgerService;

    @MockBean
    private AccountService accountService;

    @MockBean
    private CategoryService categoryService;

    private Category category;
    private Account account;
    private Ledger ledger;

    @BeforeEach
    void setUp() {
        category = new Category("Food");
        category.setId(1L);
        category.setTransactionType(TransactionType.EXPENSE);

        User user = new User();
        user.setId(1L);

        account = new Account("Test Account", user);
        account.setId(1L);

        ledger = new Ledger("Test Ledger", LedgerType.PERSONAL, user);
        ledger.setId(1L);
    }

    @Test
    void testCreateTransaction_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Test Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setAccount("1");
            request.setLedger("1");
            request.setCurrency("au");
            request.setDate(LocalDate.now().toString());
            request.setRecurrent(false);

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            
            CreateTransactionDTO createDTO = new CreateTransactionDTO();
            createDTO.setTransactionId(100L);
            createDTO.setLedgerId(1L);
            createDTO.setName("Test Transaction");
            createDTO.setType("EXPENSE");
            createDTO.setCategory("Food");
            createDTO.setRecordDate(LocalDate.now());
            when(transactionService.createTransaction(eq(1L), eq("Test Transaction"), eq(category), eq(account), eq(TransactionType.EXPENSE), eq(CurrencyType.AUD), eq(BigDecimal.valueOf(100)), any(LocalDate.class), eq(ledger))).thenReturn(createDTO);

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testGetTransactionOptions() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<CurrencyType> currencies = new ArrayList<>();
            currencies.add(CurrencyType.AUD);
            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Account> accounts = new ArrayList<>();
            accounts.add(account);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(userService.getUserCurrencies(1L)).thenReturn(currencies);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(userService.getUserAccounts(1L)).thenReturn(accounts);
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);

            mvc.perform(get("/api/transaction/options"))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testCreateTransaction_InvalidCategory() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Test Transaction");
            request.setCategory("999");
            request.setType("Expense");

            when(dataUtils.parseId("999")).thenReturn(999L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(new ArrayList<>());

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateRecurrentTransaction_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Recurrent Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setAccount("1");
            request.setLedger("1");
            request.setCurrency("au");
            request.setRecurrent(true);
            request.setRecurStartDate(LocalDate.now().toString());
            request.setRecurEndDate(LocalDate.now().plusMonths(1).toString());
            request.setInterval("1");
            request.setUnit("DAILY");
            request.setHasEndDate(true);

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.getRecurrenceType("DAILY")).thenReturn(com.elec5619p5g1.finance_tracker.Enum.RecurrenceIntervalUnit.DAILY);

            com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateRecurrentTransactionDTO dto = 
                new com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateRecurrentTransactionDTO();
            dto.setTemplateId(1L);
            when(recurringTransactionService.newRecurrentTransactionTemplate(
                    eq(1L), eq("Recurrent Transaction"), eq(ledger), eq(category), eq(account),
                    eq(TransactionType.EXPENSE), eq(CurrencyType.AUD), eq(BigDecimal.valueOf(100)),
                    any(), eq(1), any(), eq(true), any()))
                    .thenReturn(dto);

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testListTransactionLog() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogRequest request = 
                new com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogRequest();
            
            com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogDTO dto = 
                new com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogDTO();

            when(transactionService.listTransactionLog(1L, request)).thenReturn(dto);

            mvc.perform(get("/api/transaction/list")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testGetExpenseSummary() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionSummary> summary = new ArrayList<>();
            summary.add(new com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionSummary("Food", BigDecimal.valueOf(100)));

            when(transactionService.getExpenseSummaryByDateRange(eq(1L), any(), any(), anyLong()))
                    .thenReturn(summary);

            mvc.perform(get("/api/transaction/summary")
                    .param("startDate", "2024-01-01")
                    .param("endDate", "2024-01-31")
                    .param("ledgerId", "1"))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testGetExpenseSummary_DefaultDateRange() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionSummary> summary = new ArrayList<>();
            summary.add(new com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionSummary("Food", BigDecimal.valueOf(100)));
            // ledgerId can be null, which becomes 0 when unboxed to primitive long
            when(transactionService.getExpenseSummaryByDateRange(eq(1L), any(java.time.LocalDate.class), any(java.time.LocalDate.class), anyLong()))
                    .thenReturn(summary);

            mvc.perform(get("/api/transaction/summary"))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testCreateTransaction_InvalidType() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Test Transaction");
            request.setCategory("1");
            request.setType("InvalidType");

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(new ArrayList<>());
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("InvalidType")).thenThrow(new IllegalArgumentException());

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateTransaction_InvalidAmount() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Test Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("invalid");

            List<Category> categories = new ArrayList<>();
            categories.add(category);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("invalid")).thenThrow(new IllegalArgumentException());

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateTransaction_InvalidLedger() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Test Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setLedger("999");

            List<Category> categories = new ArrayList<>();
            categories.add(category);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(new ArrayList<>());

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateTransaction_InvalidAccount() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Test Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setLedger("1");
            request.setAccount("999");

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(dataUtils.parseId("999")).thenReturn(999L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(999L, 1L)).thenReturn(Optional.empty());

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateTransaction_InvalidCurrency() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Test Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setLedger("1");
            request.setAccount("1");
            request.setCurrency("invalid");

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("invalid")).thenThrow(new IllegalArgumentException());

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateTransaction_InvalidDate() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Test Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setLedger("1");
            request.setAccount("1");
            request.setCurrency("au");
            request.setDate("invalid-date");
            request.setRecurrent(false);

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateRecurrentTransaction_InvalidRecurStartDate() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Recurrent Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setAccount("1");
            request.setLedger("1");
            request.setCurrency("au");
            request.setRecurrent(true);
            request.setRecurStartDate("invalid-date");
            request.setInterval("1");
            request.setUnit("DAILY");

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateRecurrentTransaction_InvalidInterval() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Recurrent Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setAccount("1");
            request.setLedger("1");
            request.setCurrency("au");
            request.setRecurrent(true);
            request.setRecurStartDate(LocalDate.now().toString());
            request.setInterval("invalid");
            request.setUnit("DAILY");

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateRecurrentTransaction_InvalidUnit() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Recurrent Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setAccount("1");
            request.setLedger("1");
            request.setCurrency("au");
            request.setRecurrent(true);
            request.setRecurStartDate(LocalDate.now().toString());
            request.setInterval("1");
            request.setUnit("INVALID");

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.getRecurrenceType("INVALID")).thenThrow(new IllegalArgumentException());

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateRecurrentTransaction_InvalidRecurEndDate() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Recurrent Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setAccount("1");
            request.setLedger("1");
            request.setCurrency("au");
            request.setRecurrent(true);
            request.setRecurStartDate(LocalDate.now().plusDays(5).toString()); // Future date
            request.setRecurEndDate(LocalDate.now().toString()); // Past date (before start)
            request.setInterval("1");
            request.setUnit("DAILY");
            request.setHasEndDate(true);

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateRecurrentTransaction_InvalidInterval_Zero() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Recurrent Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setAccount("1");
            request.setLedger("1");
            request.setCurrency("au");
            request.setRecurrent(true);
            request.setRecurStartDate(LocalDate.now().toString());
            request.setInterval("0"); // Zero interval
            request.setUnit("DAILY");

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateRecurrentTransaction_InvalidInterval_Negative() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Recurrent Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setAccount("1");
            request.setLedger("1");
            request.setCurrency("au");
            request.setRecurrent(true);
            request.setRecurStartDate(LocalDate.now().toString());
            request.setInterval("-5"); // Negative interval
            request.setUnit("DAILY");

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateRecurrentTransaction_WithoutEndDate() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Recurrent Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setAccount("1");
            request.setLedger("1");
            request.setCurrency("au");
            request.setRecurrent(true);
            request.setRecurStartDate(LocalDate.now().toString());
            request.setInterval("1");
            request.setUnit("DAILY");
            request.setHasEndDate(false);

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.getRecurrenceType("DAILY")).thenReturn(com.elec5619p5g1.finance_tracker.Enum.RecurrenceIntervalUnit.DAILY);

            com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateRecurrentTransactionDTO dto = 
                new com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateRecurrentTransactionDTO();
            dto.setTemplateId(1L);
            // When hasEndDate is false, recurEndDate is still LocalDate.now().plusDays(1) (default value)
            // The service method signature takes LocalDate, not LocalDate?, so we need to match the actual value
            LocalDate defaultEndDate = LocalDate.now().plusDays(1);
            when(recurringTransactionService.newRecurrentTransactionTemplate(
                    eq(1L), eq("Recurrent Transaction"), eq(ledger), eq(category), eq(account),
                    eq(TransactionType.EXPENSE), eq(CurrencyType.AUD), eq(BigDecimal.valueOf(100)),
                    any(), eq(1), any(), eq(false), any()))
                    .thenReturn(dto);

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testCreateTransaction_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateTransactionRequest request = new CreateTransactionRequest();
            request.setName("Test Transaction");
            request.setCategory("1");
            request.setType("Expense");
            request.setAmount("100");
            request.setAccount("1");
            request.setLedger("1");
            request.setCurrency("au");
            request.setDate(LocalDate.now().toString());
            request.setRecurrent(false);

            List<Category> categories = new ArrayList<>();
            categories.add(category);
            List<Ledger> ledgers = new ArrayList<>();
            ledgers.add(ledger);

            when(dataUtils.parseId("1")).thenReturn(1L);
            when(userService.getUserAccessibleCategories(1L)).thenReturn(categories);
            when(categoryService.findById(1L)).thenReturn(category);
            when(dataUtils.getTransactionType("Expense")).thenReturn(TransactionType.EXPENSE);
            when(dataUtils.parseAmount("100")).thenReturn(BigDecimal.valueOf(100));
            when(userService.getUserEditableLedgers(1L)).thenReturn(ledgers);
            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(accountService.findByIdAndUserId(1L, 1L)).thenReturn(Optional.of(account));
            when(accountService.findById(1L)).thenReturn(Optional.of(account));
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(transactionService.createTransaction(anyLong(), anyString(), any(), any(), any(), any(), any(), any(), any()))
                    .thenThrow(new RuntimeException("Database error"));

            mvc.perform(post("/api/transaction/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testGetTransactionOptions_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(userService.getUserCurrencies(1L)).thenThrow(new RuntimeException("Database error"));

            mvc.perform(get("/api/transaction/options"))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testListTransactionLog_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogRequest request = 
                new com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogRequest();

            when(transactionService.listTransactionLog(1L, request))
                    .thenThrow(new RuntimeException("Database error"));

            mvc.perform(get("/api/transaction/list")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }
}

