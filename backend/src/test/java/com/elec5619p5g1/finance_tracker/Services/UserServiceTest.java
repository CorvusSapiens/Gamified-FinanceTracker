package com.elec5619p5g1.finance_tracker.Services;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.elec5619p5g1.finance_tracker.DTO.Theme.UserThemeDTO;
import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.Theme;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserCategoryAvailability;
import com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus;
import com.elec5619p5g1.finance_tracker.Enum.LedgerPermissionType;
import com.elec5619p5g1.finance_tracker.Enum.Role;
import com.elec5619p5g1.finance_tracker.Repository.ThemeRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;

@ExtendWith(MockitoExtension.class)
public class UserServiceTest {
    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private ThemeRepository themeRepository;

    @InjectMocks
    private UserService userService;

    private User testUser;

    @BeforeEach
    void setUp() {
        testUser = new User();
        testUser.setId(1L);
        testUser.setUsername("testuser");
        testUser.setEmail("test@test.com");
        testUser.setPassword("encodedPassword");
        testUser.setDefaultCurrencyType(CurrencyType.USD);
    }

    @Test
    void testCreateUser() {
        String username = "test";
        String email = "test@test.com";
        String password = "test";

        when(passwordEncoder.encode(password)).thenReturn("encoded");
        when(userRepository.save(any(User.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        User testUser = userService.createUser(username, email, password);

        assertEquals(username, testUser.getUsername());
        assertEquals(email, testUser.getEmail());
        verify(userRepository).save(any(User.class));
        verify(passwordEncoder).encode(password);
    }

    @Test
    void testCreateAdminUser() {
        String username = "admin";
        String email = "admin@admin.com";
        String password = "admin";

        when(passwordEncoder.encode(password)).thenReturn("encoded");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        User testAdminUser = userService.createAdminUser(username, email, password);
        assertEquals(Role.ADMIN, testAdminUser.getRole());
    }

    @Test
    void testUserPasswordMatches() {
        when(passwordEncoder.matches("password", "encodedPassword")).thenReturn(true);
        assertTrue(userService.userPasswordMatches(testUser, "password"));
        verify(passwordEncoder).matches("password", "encodedPassword");
    }

    @Test
    void testFindById() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        Optional<User> result = userService.findById(1L);
        assertTrue(result.isPresent());
        assertEquals("testuser", result.get().getUsername());
    }

    @Test
    void testFindByUsername() {
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        Optional<User> result = userService.findByUsername("testuser");
        assertTrue(result.isPresent());
        assertEquals("testuser", result.get().getUsername());
    }

    @Test
    void testFindByEmail() {
        when(userRepository.findByEmail("test@test.com")).thenReturn(Optional.of(testUser));
        Optional<User> result = userService.findByEmail("test@test.com");
        assertTrue(result.isPresent());
        assertEquals("test@test.com", result.get().getEmail());
    }

    @Test
    void testGetUserAccounts() {
        List<Account> accounts = new ArrayList<>();
        Account account = new Account();
        account.setId(1L);
        accounts.add(account);
        testUser.setAccounts(accounts);

        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        List<Account> result = userService.getUserAccounts(1L);
        assertEquals(1, result.size());
    }

    @Test
    void testGetUserCurrencies() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        List<CurrencyType> result = userService.getUserCurrencies(1L);
        assertNotNull(result);
        assertTrue(result.size() > 0);
        assertEquals(CurrencyType.USD, result.get(0));
    }

    @Test
    void testGetUserAccessibleCategories() {
        List<UserCategoryAvailability> availabilities = new ArrayList<>();
        UserCategoryAvailability availability = new UserCategoryAvailability();
        Category category = new Category();
        category.setId(1L);
        availability.setCategory(category);
        availabilities.add(availability);
        testUser.setCategoryAvailabilities(availabilities);

        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        List<Category> result = userService.getUserAccessibleCategories(1L);
        assertEquals(1, result.size());
    }

    @Test
    void testGetUserEditableLedgers() {
        List<Ledger> ownedLedgers = new ArrayList<>();
        Ledger ledger = new Ledger();
        ledger.setId(1L);
        ownedLedgers.add(ledger);
        testUser.setOwnedLedgers(ownedLedgers);
        testUser.setUserLedgerPermissions(new ArrayList<>());

        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        List<Ledger> result = userService.getUserEditableLedgers(1L);
        assertTrue(result.size() >= 1);
    }

    @Test
    void testGetUserCollaboratedEditableLedgers() {
        List<UserLedgerPermission> permissions = new ArrayList<>();
        UserLedgerPermission permission = new UserLedgerPermission();
        Ledger ledger = new Ledger();
        ledger.setId(1L);
        permission.setLedger(ledger);
        permission.setPermissionType(LedgerPermissionType.EDITABLE);
        permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE);
        permissions.add(permission);
        testUser.setUserLedgerPermissions(permissions);

        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        List<Ledger> result = userService.getUserCollaboratedEditableLedgers(1L);
        assertEquals(1, result.size());
    }

    @Test
    void testGetUserCollaboratedReadableLedgers() {
        List<UserLedgerPermission> permissions = new ArrayList<>();
        UserLedgerPermission permission = new UserLedgerPermission();
        Ledger ledger = new Ledger();
        ledger.setId(1L);
        permission.setLedger(ledger);
        permission.setPermissionType(LedgerPermissionType.READONLY);
        permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE);
        permissions.add(permission);
        testUser.setUserLedgerPermissions(permissions);

        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        List<Ledger> result = userService.getUserCollaboratedReadableLedgers(1L);
        assertEquals(1, result.size());
    }

    @Test
    void testGetUserName() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        String result = userService.getUserName(1L);
        assertEquals("testuser", result);
    }

    @Test
    void testGetUsernames() {
        List<User> users = new ArrayList<>();
        users.add(testUser);
        User user2 = new User();
        user2.setUsername("user2");
        users.add(user2);

        List<String> result = userService.getUsernames(users);
        assertEquals(2, result.size());
        assertTrue(result.contains("testuser"));
        assertTrue(result.contains("user2"));
    }

    @Test
    void testGetUserOwnedLedgers() {
        List<Ledger> ledgers = new ArrayList<>();
        Ledger ledger = new Ledger();
        ledger.setId(1L);
        ledgers.add(ledger);
        testUser.setOwnedLedgers(ledgers);

        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        List<Ledger> result = userService.getUserOwnedLedgers(1L);
        assertEquals(1, result.size());
    }

    @Test
    void testSetUserTokenBalance() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> {
            User user = invocation.getArgument(0);
            user.setTokenBalance(500L);
            return user;
        });

        long result = userService.setUserTokenBalance(1L, 500L);
        assertEquals(500L, result);
        verify(userRepository).save(any(User.class));
    }

    @Test
    void testGetUserTokenBalance() {
        testUser.setTokenBalance(1000L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        long result = userService.getUserTokenBalance(1L);
        assertEquals(1000L, result);
    }

    @Test
    void testGetUserSelectedTheme_WithTheme() {
        Theme theme = new Theme();
        theme.setId(1L);
        theme.setName("Test Theme");
        testUser.setSelectedTheme(theme);

        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        UserThemeDTO result = userService.getUserSelectedTheme(1L);
        assertNotNull(result);
        assertEquals(1L, result.getId());
    }

    @Test
    void testGetUserSelectedTheme_WithoutTheme() {
        testUser.setSelectedTheme(null);
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        UserThemeDTO result = userService.getUserSelectedTheme(1L);
        assertNotNull(result);
    }

    @Test
    void testSetUserSelectedTheme_WithThemeId() {
        Theme theme = new Theme();
        theme.setId(1L);
        theme.setName("Test Theme");

        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(themeRepository.findById(1L)).thenReturn(Optional.of(theme));
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> {
            User user = invocation.getArgument(0);
            user.setSelectedTheme(theme);
            return user;
        });

        UserThemeDTO result = userService.setUserSelectedTheme(1L, 1L);
        assertNotNull(result);
        verify(themeRepository).findById(1L);
    }

    @Test
    void testSetUserSelectedTheme_WithZeroThemeId() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        UserThemeDTO result = userService.setUserSelectedTheme(1L, 0L);
        assertNotNull(result);
        verify(themeRepository, never()).findById(anyLong());
    }

    @Test
    void testUpdateUserEmail_Success() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(userRepository.existsByEmail("newemail@test.com")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        User result = userService.updateUserEmail(1L, "newemail@test.com");
        assertEquals("newemail@test.com", result.getEmail());
    }

    @Test
    void testUpdateUserEmail_SameEmail() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(userRepository.existsByEmail("test@test.com")).thenReturn(true);
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        User result = userService.updateUserEmail(1L, "test@test.com");
        assertNotNull(result);
    }

    @Test
    void testUpdateUserEmail_EmailExists() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(userRepository.existsByEmail("existing@test.com")).thenReturn(true);

        assertThrows(IllegalArgumentException.class, () -> 
            userService.updateUserEmail(1L, "existing@test.com"));
    }

    @Test
    void testChangeUserPassword_Success() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(passwordEncoder.matches("oldpass", "encodedPassword")).thenReturn(true);
        when(passwordEncoder.encode("newpass123")).thenReturn("newEncoded");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        User result = userService.changeUserPassword(1L, "oldpass", "newpass123");
        assertNotNull(result);
        verify(passwordEncoder).encode("newpass123");
    }

    @Test
    void testChangeUserPassword_WrongCurrentPassword() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(passwordEncoder.matches("wrongpass", "encodedPassword")).thenReturn(false);

        assertThrows(IllegalArgumentException.class, () -> 
            userService.changeUserPassword(1L, "wrongpass", "newpass123"));
    }

    @Test
    void testChangeUserPassword_TooShort() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(passwordEncoder.matches("oldpass", "encodedPassword")).thenReturn(true);

        assertThrows(IllegalArgumentException.class, () -> 
            userService.changeUserPassword(1L, "oldpass", "short"));
    }

    @Test
    void testChangeUserPassword_NullPassword() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(passwordEncoder.matches("oldpass", "encodedPassword")).thenReturn(true);

        assertThrows(IllegalArgumentException.class, () -> 
            userService.changeUserPassword(1L, "oldpass", null));
    }
}
