package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.Theme.UserThemeDTO;
import com.elec5619p5g1.finance_tracker.Entity.*;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus;
import com.elec5619p5g1.finance_tracker.Enum.LedgerPermissionType;
import com.elec5619p5g1.finance_tracker.Enum.Role;
import com.elec5619p5g1.finance_tracker.Repository.ThemeRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserGoodsPurchaseRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RequiredArgsConstructor
@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    private UserGoodsPurchaseRepository userGoodsPurchaseRepository;

    @Autowired
    private ThemeRepository themeRepository;

    public User createUser(String username, String email, String password) {
        User newUser = new User();
        newUser.setUsername(username);
        newUser.setEmail(email);
        newUser.setPassword(passwordEncoder.encode(password));

        return userRepository.save(newUser);
    }

    public User createAdminUser(String username, String email, String password) {
        User newUser = createUser(username, email, password);
        newUser.setRole(Role.ADMIN);

        return userRepository.save(newUser);
    }

    public boolean userPasswordMatches(User user, String requestPassword) {
        return passwordEncoder.matches(requestPassword, user.getPassword());
    }

    private User updateUser(User user) {
        return userRepository.save(user);
    }

    public Optional<User> findById(long id) {
        return userRepository.findById(id);
    }

    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public List<Account> getUserAccounts(long id) {
        User user = userRepository.findById(id).orElseThrow();

        return user.getAccounts();
    }

    public List<CurrencyType> getUserCurrencies(long id) {
        User user = userRepository.findById(id).orElseThrow();

        List<CurrencyType> currencies = new ArrayList<>();
        CurrencyType userDefaultCurrencyType = user.getDefaultCurrencyType();

        currencies.add(userDefaultCurrencyType);
        for(CurrencyType currencyType : CurrencyType.values()) {
            if(!currencyType.equals(userDefaultCurrencyType))  {
                currencies.add(currencyType);
            }
        }

        return currencies;
    }

    public List<Category> getUserAccessibleCategories(long id) {
        User user = userRepository.findById(id).orElseThrow();

        List<UserCategoryAvailability> availability = user.getCategoryAvailabilities();
        List<Category> categories = new ArrayList<>();

        for(UserCategoryAvailability avail : availability) {
            categories.add(avail.getCategory());
        }

        return categories;
    }

    public List<Ledger> getUserEditableLedgers(long id) {
        List<Ledger> ledgers = new ArrayList<>();

        ledgers.addAll(getUserOwnedLedgers(id));
        ledgers.addAll(getUserCollaboratedEditableLedgers(id));

        return ledgers;
    }

    public List<Ledger> getUserCollaboratedEditableLedgers(long id) {
        User user = userRepository.findById(id).orElseThrow();

        List<UserLedgerPermission> permissions = user.getUserLedgerPermissions();
        List<Ledger> ledgers = new ArrayList<>();
        for(UserLedgerPermission permission : permissions) {
            if(permission.getPermissionType() == LedgerPermissionType.EDITABLE && permission.getInvitationStatus() == LedgerInvitationStatus.ACTIVE) {
                ledgers.add(permission.getLedger());
            }
        }

        return ledgers;
    }

    public List<Ledger> getUserCollaboratedReadableLedgers(long id) {
        User user = userRepository.findById(id).orElseThrow();

        List<UserLedgerPermission> permissions = user.getUserLedgerPermissions();
        List<Ledger> ledgers = new ArrayList<>();
        for(UserLedgerPermission permission : permissions) {
            if(permission.getPermissionType() == LedgerPermissionType.READONLY && permission.getInvitationStatus() == LedgerInvitationStatus.ACTIVE) {
                ledgers.add(permission.getLedger());
            }
        }

        return ledgers;
    }

    public String getUserName(long id) {
        User user = userRepository.findById(id).orElseThrow();

        return user.getUsername();
    }

    public List<String> getUsernames(List<User> userList) {
        List<String> usernames = new ArrayList<>();
        for(User user : userList) {
            usernames.add(user.getUsername());
        }

        return usernames;
    }

    public List<Ledger> getUserOwnedLedgers(long id) {
        User user = userRepository.findById(id).orElseThrow();

        return user.getOwnedLedgers();
    }

    public long setUserTokenBalance(long id, long tokenBalance) {
        User user = userRepository.findById(id).orElseThrow();
        user.setTokenBalance(tokenBalance);
        return userRepository.save(user).getTokenBalance();
    }

    public long getUserTokenBalance(long id) {
        User user = userRepository.findById(id).orElseThrow();
        return user.getTokenBalance();
    }

    public UserThemeDTO getUserSelectedTheme(long userId) {
        User user = userRepository.findById(userId).orElseThrow();
        Theme theme = user.getSelectedTheme();
        UserThemeDTO userThemeDTO = new UserThemeDTO();
        if(theme != null) {
            BeanUtils.copyProperties(theme, userThemeDTO);
            userThemeDTO.setId(theme.getId());
        }
        return userThemeDTO;
    }

    public UserThemeDTO setUserSelectedTheme(long userId, long themeId) {
        User user = userRepository.findById(userId).orElseThrow();
        if (themeId == 0) {
            user.setSelectedTheme(null);
        } else {
            Theme theme = themeRepository.findById(themeId).orElseThrow();
            user.setSelectedTheme(theme);
        }
        return getUserSelectedTheme(userRepository.save(user).getId());
    }
}
