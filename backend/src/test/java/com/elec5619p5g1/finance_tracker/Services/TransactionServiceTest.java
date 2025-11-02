package com.elec5619p5g1.finance_tracker.Services;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Sort;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateTransactionDTO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogDTO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogRequest;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogVO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionSummary;
import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;

@ExtendWith(MockitoExtension.class)
class TransactionServiceTest {

    @Mock
    private TransactionRepository transactionRepository;

    @Mock
    private LedgerService ledgerService;

    @Mock
    private UserService userService;

    @Mock
    private AccountService accountService;

    @Mock
    private AchievementService achievementService;

    @InjectMocks
    private TransactionService transactionService;

    private User user;
    private Category category;
    private Account account;
    private Ledger ledger;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setId(1L);
        user.setUsername("testuser");

        category = new Category("Food");
        category.setId(1L);
        category.setTransactionType(TransactionType.EXPENSE);

        account = new Account("Test Account", user);
        account.setId(1L);
        account.setBalance(BigDecimal.valueOf(1000));

        ledger = new Ledger("Test Ledger", null, user);
        ledger.setId(1L);
        ledger.setBalance(BigDecimal.valueOf(5000));
    }

    @Test
    void testCreateTransaction_Expense() {
        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(transactionRepository.save(any())).thenAnswer(invocation -> {
            com.elec5619p5g1.finance_tracker.Entity.Transaction t = invocation.getArgument(0);
            t.setId(100L);
            return t;
        });
        when(transactionRepository.existsByUserId(1L)).thenReturn(true);
        when(transactionRepository.countByUserId(1L)).thenReturn(1L);

        CreateTransactionDTO result = transactionService.createTransaction(
                1L, "Test Transaction", category, account, TransactionType.EXPENSE,
                CurrencyType.AUD, BigDecimal.valueOf(100), LocalDate.now(), ledger
        );

        assertNotNull(result);
        assertEquals("Test Transaction", result.getName());
        verify(transactionRepository).save(any());
        verify(ledgerService).updateMoney(ledger, BigDecimal.valueOf(100), TransactionType.EXPENSE);
        verify(accountService).updateMoney(account, BigDecimal.valueOf(100), TransactionType.EXPENSE);
    }

    @Test
    void testCreateTransaction_Income() {
        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(transactionRepository.save(any())).thenAnswer(invocation -> {
            com.elec5619p5g1.finance_tracker.Entity.Transaction t = invocation.getArgument(0);
            t.setId(101L);
            return t;
        });
        when(transactionRepository.existsByUserId(1L)).thenReturn(false);
        when(transactionRepository.countByUserId(1L)).thenReturn(0L);

        CreateTransactionDTO result = transactionService.createTransaction(
                1L, "Salary", category, account, TransactionType.INCOME,
                CurrencyType.AUD, BigDecimal.valueOf(2000), LocalDate.now(), ledger
        );

        assertNotNull(result);
        verify(ledgerService).updateMoney(ledger, BigDecimal.valueOf(2000), TransactionType.INCOME);
        verify(accountService).updateMoney(account, BigDecimal.valueOf(2000), TransactionType.INCOME);
    }

    @Test
    void testListTransactionLog() {
        TransactionLogRequest request = new TransactionLogRequest();
        request.setBeginDate(LocalDate.now().minusDays(7));
        request.setEndDate(LocalDate.now());

        List<TransactionLogVO> logVOs = new ArrayList<>();
        TransactionLogVO vo = mock(TransactionLogVO.class);
        logVOs.add(vo);

        when(transactionRepository.transactionLog(eq(1L), any(LocalDate.class), any(LocalDate.class),
                any(), any(), any(Sort.class))).thenReturn(logVOs);

        TransactionLogDTO result = transactionService.listTransactionLog(1L, request);

        assertNotNull(result);
        assertEquals(1, result.getTotal());
        assertEquals(1, result.getTransactions().size());
    }

    @Test
    void testGetExpenseSummaryByDateRange() {
        List<TransactionSummary> summaries = new ArrayList<>();
        TransactionSummary summary = new TransactionSummary("Food", BigDecimal.valueOf(500));
        summaries.add(summary);

        when(transactionRepository.expenseSummaryByDateRange(eq(1L), any(LocalDate.class),
                any(LocalDate.class), anyLong())).thenReturn(summaries);

        List<TransactionSummary> result = transactionService.getExpenseSummaryByDateRange(
                1L, LocalDate.now().minusDays(7), LocalDate.now(), 1L
        );

        assertNotNull(result);
        assertEquals(1, result.size());
        assertEquals("Food", result.get(0).getCategory());
    }
}

