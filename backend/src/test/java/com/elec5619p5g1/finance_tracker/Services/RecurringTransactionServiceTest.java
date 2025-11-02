package com.elec5619p5g1.finance_tracker.Services;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.atLeastOnce;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateRecurrentTransactionDTO;
import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.Transaction;
import com.elec5619p5g1.finance_tracker.Entity.TransactionTemplate;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.RecurrenceIntervalUnit;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;
import com.elec5619p5g1.finance_tracker.Repository.TransactionTemplateRepository;

@ExtendWith(MockitoExtension.class)
class RecurringTransactionServiceTest {

    @Mock
    private TransactionRepository transactionRepository;

    @Mock
    private TransactionTemplateRepository transactionTemplateRepository;

    @Mock
    private UserService userService;

    @InjectMocks
    private RecurringTransactionService recurringTransactionService;

    private User user;
    private Ledger ledger;
    private Category category;
    private Account account;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setId(1L);
        user.setUsername("testuser");

        ledger = new Ledger();
        ledger.setId(1L);

        category = new Category();
        category.setId(1L);
        category.setName("Food");

        account = new Account();
        account.setId(1L);
    }

    @Test
    void testNewRecurrentTransactionTemplate_WithEndDate() {
        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(transactionTemplateRepository.save(any(TransactionTemplate.class)))
                .thenAnswer(invocation -> {
                    TransactionTemplate template = invocation.getArgument(0);
                    template.setId(1L);
                    return template;
                });

        // Use past date to trigger transaction creation
        LocalDate startDate = LocalDate.now().minusDays(1);
        LocalDate endDate = LocalDate.now().plusMonths(1);
        
        when(transactionRepository.save(any(Transaction.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        CreateRecurrentTransactionDTO result = recurringTransactionService.newRecurrentTransactionTemplate(
                1L, "Test Transaction", ledger, category, account,
                TransactionType.EXPENSE, CurrencyType.USD, BigDecimal.valueOf(100),
                RecurrenceIntervalUnit.DAILY, 1, startDate, true, endDate
        );

        assertNotNull(result);
        assertEquals(1L, result.getUserId());
        assertEquals(1L, result.getTemplateId());
        verify(transactionTemplateRepository, atLeastOnce()).save(any(TransactionTemplate.class));
    }

    @Test
    void testNewRecurrentTransactionTemplate_WithoutEndDate() {
        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(transactionTemplateRepository.save(any(TransactionTemplate.class)))
                .thenAnswer(invocation -> {
                    TransactionTemplate template = invocation.getArgument(0);
                    template.setId(1L);
                    return template;
                });

        // Use past date to trigger transaction creation
        LocalDate startDate = LocalDate.now().minusDays(1);
        
        when(transactionRepository.save(any(Transaction.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        CreateRecurrentTransactionDTO result = recurringTransactionService.newRecurrentTransactionTemplate(
                1L, "Test Transaction", ledger, category, account,
                TransactionType.EXPENSE, CurrencyType.USD, BigDecimal.valueOf(100),
                RecurrenceIntervalUnit.WEEKLY, 1, startDate, false, null
        );

        assertNotNull(result);
        verify(transactionTemplateRepository, atLeastOnce()).save(any(TransactionTemplate.class));
    }

    @Test
    void testCreateTransactionFromTemplate_Active() {
        TransactionTemplate template = new TransactionTemplate();
        template.setActive(true);
        template.setType(TransactionType.EXPENSE);
        template.setName("Test");
        template.setAmount(BigDecimal.valueOf(100));
        template.setCurrencyType(CurrencyType.USD);
        template.setNextExecutionDate(LocalDate.now());
        template.setUser(user);
        template.setLedger(ledger);
        template.setCategory(category);
        template.setAccount(account);

        when(transactionRepository.save(any(Transaction.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Transaction result = recurringTransactionService.createTransactionFromTemplate(template);

        assertNotNull(result);
        verify(transactionRepository).save(any(Transaction.class));
    }

    @Test
    void testCreateTransactionFromTemplate_Inactive() {
        TransactionTemplate template = new TransactionTemplate();
        template.setActive(false);

        Transaction result = recurringTransactionService.createTransactionFromTemplate(template);

        assertNull(result);
        verify(transactionRepository, never()).save(any(Transaction.class));
    }

    @Test
    void testUpdateNextExecutionDate() {
        TransactionTemplate template = new TransactionTemplate();
        template.setNextExecutionDate(LocalDate.of(2024, 1, 1));
        template.setIntervalUnit(RecurrenceIntervalUnit.DAILY);
        template.setRecurrenceInterval(1);

        when(transactionTemplateRepository.save(any(TransactionTemplate.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        TransactionTemplate result = recurringTransactionService.updateNextExecutionDate(template);

        assertNotNull(result);
        assertEquals(LocalDate.of(2024, 1, 2), result.getNextExecutionDate());
        verify(transactionTemplateRepository).save(template);
    }

    @Test
    void testCalculateNextExecutionDate_Daily() {
        LocalDate currentDate = LocalDate.of(2024, 1, 1);
        LocalDate result = recurringTransactionService.calculateNextExecutionDate(
                currentDate, RecurrenceIntervalUnit.DAILY, 1
        );
        assertEquals(LocalDate.of(2024, 1, 2), result);
    }

    @Test
    void testCalculateNextExecutionDate_Weekly() {
        LocalDate currentDate = LocalDate.of(2024, 1, 1);
        LocalDate result = recurringTransactionService.calculateNextExecutionDate(
                currentDate, RecurrenceIntervalUnit.WEEKLY, 1
        );
        assertEquals(LocalDate.of(2024, 1, 8), result);
    }

    @Test
    void testCalculateNextExecutionDate_Monthly() {
        LocalDate currentDate = LocalDate.of(2024, 1, 1);
        LocalDate result = recurringTransactionService.calculateNextExecutionDate(
                currentDate, RecurrenceIntervalUnit.MONTHLY, 1
        );
        assertEquals(LocalDate.of(2024, 2, 1), result);
    }

    @Test
    void testCalculateNextExecutionDate_Yearly() {
        LocalDate currentDate = LocalDate.of(2024, 1, 1);
        LocalDate result = recurringTransactionService.calculateNextExecutionDate(
                currentDate, RecurrenceIntervalUnit.YEARLY, 1
        );
        assertEquals(LocalDate.of(2025, 1, 1), result);
    }

    @Test
    void testCalculateNextExecutionDate_Decadely() {
        LocalDate currentDate = LocalDate.of(2024, 1, 1);
        LocalDate result = recurringTransactionService.calculateNextExecutionDate(
                currentDate, RecurrenceIntervalUnit.DECADELY, 1
        );
        assertEquals(LocalDate.of(2034, 1, 1), result);
    }

    @Test
    void testProcessRecurringTransactions() {
        LocalDate today = LocalDate.now();
        TransactionTemplate template = new TransactionTemplate();
        template.setId(1L);
        template.setActive(true);
        template.setType(TransactionType.EXPENSE);
        template.setName("Test");
        template.setAmount(BigDecimal.valueOf(100));
        template.setCurrencyType(CurrencyType.USD);
        template.setNextExecutionDate(today);
        template.setUser(user);
        template.setLedger(ledger);
        template.setCategory(category);
        template.setAccount(account);
        template.setIntervalUnit(RecurrenceIntervalUnit.DAILY);
        template.setRecurrenceInterval(1);

        List<TransactionTemplate> templates = new ArrayList<>();
        templates.add(template);

        when(transactionTemplateRepository.findTransactionTemplatesByExecutionDate(today))
                .thenReturn(templates);
        when(transactionRepository.save(any(Transaction.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
        when(transactionTemplateRepository.save(any(TransactionTemplate.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        recurringTransactionService.processRecurringTransactions();

        verify(transactionRepository, atLeastOnce()).save(any(Transaction.class));
        verify(transactionTemplateRepository, atLeastOnce()).save(any(TransactionTemplate.class));
    }
}

