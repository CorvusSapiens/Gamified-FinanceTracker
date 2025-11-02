package com.elec5619p5g1.finance_tracker.Services;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.AccountRepository;

@ExtendWith(MockitoExtension.class)
class AccountServiceTest {

    @Mock
    private AccountRepository accountRepository;

    @Mock
    private UserService userService;

    @InjectMocks
    private AccountService accountService;

    private User user;
    private Account account;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setId(1L);
        user.setUsername("testuser");

        account = new Account("Test Account", user);
        account.setId(1L);
        account.setBalance(BigDecimal.valueOf(1000));
        account.setCurrency(CurrencyType.AUD);
        account.setExpense(BigDecimal.ZERO);
        account.setIncome(BigDecimal.ZERO);
        account.setActive(true);
    }

    @Test
    void testFindById() {
        when(accountRepository.findById(1L)).thenReturn(Optional.of(account));

        Optional<Account> result = accountService.findById(1L);

        assertTrue(result.isPresent());
        assertEquals(account, result.get());
    }

    @Test
    void testCreate() {
        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(accountRepository.save(any(Account.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Account result = accountService.create(1L, "New Account", BigDecimal.valueOf(500), CurrencyType.USD, false, null);

        assertNotNull(result);
        assertEquals("New Account", result.getName());
        assertEquals(BigDecimal.valueOf(500), result.getBalance());
        assertEquals(CurrencyType.USD, result.getCurrency());
        verify(accountRepository).save(any(Account.class));
    }

    @Test
    void testCreate_WithCard() {
        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(accountRepository.save(any(Account.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Account result = accountService.create(1L, "Card Account", BigDecimal.ZERO, CurrencyType.AUD, true, "1234567890123456");

        assertNotNull(result);
        assertTrue(result.isCard());
        assertEquals("1234567890123456", result.getCardNumber());
    }

    @Test
    void testFindByIdAndUserId() {
        when(accountRepository.findByIdAndOwnerId(1L, 1L)).thenReturn(Optional.of(account));

        Optional<Account> result = accountService.findByIdAndUserId(1L, 1L);

        assertTrue(result.isPresent());
        assertEquals(account, result.get());
    }

    @Test
    void testIfUserOwnedAccountWithNameExists_Exists() {
        List<Account> accounts = new ArrayList<>();
        accounts.add(account);
        when(userService.getUserAccounts(1L)).thenReturn(accounts);

        boolean exists = accountService.ifUserOwnedAccountWithNameExists(1L, "Test Account");

        assertTrue(exists);
    }

    @Test
    void testIfUserOwnedAccountWithNameExists_NotExists() {
        List<Account> accounts = new ArrayList<>();
        accounts.add(account);
        when(userService.getUserAccounts(1L)).thenReturn(accounts);

        boolean exists = accountService.ifUserOwnedAccountWithNameExists(1L, "Non-existent");

        assertFalse(exists);
    }

    @Test
    void testDeleteAccount() {
        accountService.deleteAccount(1L);

        verify(accountRepository).deleteById(1L);
    }

    @Test
    void testSave() {
        when(accountRepository.save(account)).thenReturn(account);

        Account result = accountService.save(account);

        assertEquals(account, result);
        verify(accountRepository).save(account);
    }

    @Test
    void testUpdateMoney_Expense() {
        when(accountRepository.save(any(Account.class))).thenAnswer(invocation -> invocation.getArgument(0));

        accountService.updateMoney(account, BigDecimal.valueOf(100), TransactionType.EXPENSE);

        assertEquals(BigDecimal.valueOf(900), account.getBalance());
        assertEquals(BigDecimal.valueOf(100), account.getExpense());
        verify(accountRepository).save(account);
    }

    @Test
    void testUpdateMoney_Income() {
        when(accountRepository.save(any(Account.class))).thenAnswer(invocation -> invocation.getArgument(0));

        accountService.updateMoney(account, BigDecimal.valueOf(200), TransactionType.INCOME);

        assertEquals(BigDecimal.valueOf(1200), account.getBalance());
        assertEquals(BigDecimal.valueOf(200), account.getIncome());
        verify(accountRepository).save(account);
    }

    @Test
    void testSetActive_True() {
        when(accountRepository.findById(1L)).thenReturn(Optional.of(account));
        when(accountRepository.save(any(Account.class))).thenAnswer(invocation -> invocation.getArgument(0));

        boolean result = accountService.setActive(1L, true);

        assertTrue(result);
        assertTrue(account.isActive());
        verify(accountRepository).save(account);
    }

    @Test
    void testSetActive_False() {
        when(accountRepository.findById(1L)).thenReturn(Optional.of(account));
        when(accountRepository.save(any(Account.class))).thenAnswer(invocation -> invocation.getArgument(0));

        boolean result = accountService.setActive(1L, false);

        assertFalse(result);
        assertFalse(account.isActive());
        verify(accountRepository).save(account);
    }
}

