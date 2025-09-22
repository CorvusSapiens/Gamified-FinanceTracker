package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.*;
import com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus;
import com.elec5619p5g1.finance_tracker.Enum.LedgerPermissionType;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.security.Permission;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    UserRepository userRepository;

    public User createUser(String username, String email, String password) {
        User user = new User(username, email, password);

        //TODO: Give permission of public categories to user

        return userRepository.save(user);
    }

    private User updateUser(User user) {
        return userRepository.save(user);
    }

    public Optional<User> findById(long id) {
        return userRepository.findById(id);
    }

    public List<Account> getUserAccounts(long id) {
        User user = userRepository.findById(id).orElseThrow();

        return user.getAccounts();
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

    public List<Ledger> getUserAccessibleLedgers(long id) {
        User user = userRepository.findById(id).orElseThrow();

        List<UserLedgerPermission> permissions = user.getUserLedgerPermissions();
        List<Ledger> ledgers = new ArrayList<>();
        for(UserLedgerPermission permission : permissions) {
            if((permission.getLedger().getOwner().getId() == id) || (permission.getPermissionType() == LedgerPermissionType.EDITABLE && permission.getInvitationStatus() == LedgerInvitationStatus.ACTIVE)) {
                ledgers.add(permission.getLedger());
            }
        }

        return ledgers;
    }
}
