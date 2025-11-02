package com.elec5619p5g1.finance_tracker.seed;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;
import org.springframework.test.util.ReflectionTestUtils;

import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.CategoryBudget;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.Transaction;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryBudgetRepository;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;
import com.elec5619p5g1.finance_tracker.Services.AccountService;
import com.elec5619p5g1.finance_tracker.Services.CategoryService;
import com.elec5619p5g1.finance_tracker.Services.LedgerService;
import com.elec5619p5g1.finance_tracker.Services.UserService;

@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
class SeedDataGeneratorTest {

    @Mock
    private UserService userService;

    @Mock
    private CategoryService categoryService;

    @Mock
    private LedgerService ledgerService;

    @Mock
    private AccountService accountService;

    @Mock
    private TransactionRepository transactionRepository;

    @Mock
    private CategoryBudgetRepository categoryBudgetRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private SeedDataGenerator seedDataGenerator;

    private User demoUser;
    private Category expenseCategory;
    private Category incomeCategory;

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(seedDataGenerator, "demoUsername", "demo");

        // Set the default category arrays on CategoryService mock
        ReflectionTestUtils.setField(categoryService, "expenseDefaultCategories", 
            new String[]{"Shopping", "Entertainment", "Grocery", "Food", "Rent", "Loan", "Debt", "Others"});
        ReflectionTestUtils.setField(categoryService, "incomeDefaultCategories", 
            new String[]{"Salary", "Scholarship", "Bonus", "Investment", "Others"});

        demoUser = new User();
        demoUser.setId(1L);
        demoUser.setUsername("demo");
        demoUser.setEmail("demo@demo.com");

        expenseCategory = new Category();
        expenseCategory.setId(1L);
        expenseCategory.setName("Food");
        expenseCategory.setTransactionType(TransactionType.EXPENSE);

        incomeCategory = new Category();
        incomeCategory.setId(2L);
        incomeCategory.setName("Salary");
        incomeCategory.setTransactionType(TransactionType.INCOME);
    }

    @Test
    void testGenerateSeedData_Success() {
        when(userService.findByUsername("demo")).thenReturn(Optional.empty());
        when(userService.createUser("demo", "demo@demo.com", "demo123")).thenReturn(demoUser);
        when(userRepository.save(any(User.class))).thenReturn(demoUser);
        doNothing().when(categoryService).impartUserDefaultCategories(any(User.class));

        // Mock category finding for all default expense and income categories
        for (String name : categoryService.expenseDefaultCategories) {
            when(categoryService.findByNameAndTransactionType(name, TransactionType.EXPENSE))
                    .thenReturn(Optional.of(expenseCategory));
        }
        for (String name : categoryService.incomeDefaultCategories) {
            when(categoryService.findByNameAndTransactionType(name, TransactionType.INCOME))
                    .thenReturn(Optional.of(incomeCategory));
        }

        // Create 3 accounts as SeedDataGenerator expects
        Account savingsAccount = new Account();
        savingsAccount.setId(1L);
        savingsAccount.setBalance(java.math.BigDecimal.valueOf(5000));

        Account checkingAccount = new Account();
        checkingAccount.setId(2L);
        checkingAccount.setBalance(java.math.BigDecimal.valueOf(1200));

        Account creditCard = new Account();
        creditCard.setId(3L);
        creditCard.setBalance(java.math.BigDecimal.ZERO);
        creditCard.setCard(true);

        // Mock accountService.create to return different accounts for each call
        when(accountService.create(eq(1L), eq("Savings Account"), any(), any(), eq(false), isNull()))
                .thenReturn(savingsAccount);
        when(accountService.create(eq(1L), eq("Checking Account"), any(), any(), eq(false), isNull()))
                .thenReturn(checkingAccount);
        when(accountService.create(eq(1L), eq("Credit Card"), any(), any(), eq(true), anyString()))
                .thenReturn(creditCard);

        Ledger ledger = new Ledger();
        ledger.setId(1L);
        when(ledgerService.createNewLedger(anyLong(), anyString(), anyString())).thenReturn(ledger);
        when(ledgerService.save(any(Ledger.class))).thenReturn(ledger);

        when(transactionRepository.save(any(Transaction.class))).thenAnswer(invocation -> invocation.getArgument(0));
        // Use lenient stubbing for categoryBudgetRepository to avoid UnnecessaryStubbingException
        org.mockito.Mockito.lenient().when(categoryBudgetRepository.save(any(CategoryBudget.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        assertDoesNotThrow(() -> seedDataGenerator.generateSeedData());

        verify(userService).createUser("demo", "demo@demo.com", "demo123");
        verify(categoryService).impartUserDefaultCategories(any(User.class));
    }

    @Test
    void testGenerateSeedData_UserAlreadyExists() {
        when(userService.findByUsername("demo")).thenReturn(Optional.of(demoUser));

        IllegalStateException exception = assertThrows(IllegalStateException.class, () -> 
            seedDataGenerator.generateSeedData());

        assertEquals("Demo user already exists. Cannot generate seed data.", exception.getMessage());
        verify(userService, never()).createUser(anyString(), anyString(), anyString());
    }

    @Test
    void testGenerateSeedData_ExceptionDuringCreation() {
        when(userService.findByUsername("demo")).thenReturn(Optional.empty());
        when(userService.createUser("demo", "demo@demo.com", "demo123"))
                .thenThrow(new RuntimeException("Database error"));

        RuntimeException exception = assertThrows(RuntimeException.class, () -> 
            seedDataGenerator.generateSeedData());

        assertTrue(exception.getMessage().contains("Failed to generate seed data"));
    }
}

