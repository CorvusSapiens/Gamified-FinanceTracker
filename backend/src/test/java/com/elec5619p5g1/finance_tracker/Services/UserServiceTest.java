package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.Role;
import com.elec5619p5g1.finance_tracker.Repository.CategoryRepository;
import com.elec5619p5g1.finance_tracker.Repository.ThemeRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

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

    @Test
    void testCreateUser() {
        String username = "test";
        String email = "test@test.com";
        String password = "test";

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

        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        User testAdminUser = userService.createAdminUser(username, email, password);
        assertEquals(Role.ADMIN, testAdminUser.getRole());
    }

    @Test
    void createUser() {
    }

    @Test
    void createAdminUser() {
    }

    @Test
    void userPasswordMatches() {
    }

    @Test
    void findById() {
    }

    @Test
    void findByUsername() {
    }

    @Test
    void findByEmail() {
    }

    @Test
    void getUserAccounts() {
    }

    @Test
    void getUserCurrencies() {
    }

    @Test
    void getUserAccessibleCategories() {
    }

    @Test
    void getUserEditableLedgers() {
    }

    @Test
    void getUserCollaboratedEditableLedgers() {
    }

    @Test
    void getUserCollaboratedReadableLedgers() {
    }

    @Test
    void getUserName() {
    }

    @Test
    void getUsernames() {
    }

    @Test
    void getUserOwnedLedgers() {
    }

    @Test
    void setUserTokenBalance() {
    }

    @Test
    void getUserTokenBalance() {
    }

    @Test
    void getUserSelectedTheme() {
    }

    @Test
    void setUserSelectedTheme() {
    }

    @Test
    void testCreateUser1() {
    }

    @Test
    void testCreateAdminUser1() {
    }

    @Test
    void testUserPasswordMatches() {
    }

    @Test
    void testFindById() {
    }

    @Test
    void testFindByUsername() {
    }

    @Test
    void testFindByEmail() {
    }

    @Test
    void testGetUserAccounts() {
    }

    @Test
    void testGetUserCurrencies() {
    }

    @Test
    void testGetUserAccessibleCategories() {
    }

    @Test
    void testGetUserEditableLedgers() {
    }

    @Test
    void testGetUserCollaboratedEditableLedgers() {
    }

    @Test
    void testGetUserCollaboratedReadableLedgers() {
    }

    @Test
    void testGetUserName() {
    }

    @Test
    void testGetUsernames() {
    }

    @Test
    void testGetUserOwnedLedgers() {
    }

    @Test
    void testSetUserTokenBalance() {
    }

    @Test
    void testGetUserTokenBalance() {
    }

    @Test
    void testGetUserSelectedTheme() {
    }

    @Test
    void testSetUserSelectedTheme() {
    }
}
