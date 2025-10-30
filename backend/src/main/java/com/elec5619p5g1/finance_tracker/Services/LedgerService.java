package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission;
import com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus;
import com.elec5619p5g1.finance_tracker.Enum.LedgerPermissionType;
import com.elec5619p5g1.finance_tracker.Enum.LedgerType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.LedgerRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserLedgerPermissionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class LedgerService {
    private final LedgerRepository ledgerRepository;
    private final UserLedgerPermissionRepository userLedgerPermissionRepository;
    private final UserService userService;

    public Optional<Ledger> findById(long id) {
        return ledgerRepository.findById(id);
    }

    public Ledger createNewLedger(long userId, String name, String type) {
        User user = userService.findById(userId).orElseThrow();

        LedgerType ledgerType;
        switch(type){
            case "personal":
                ledgerType = LedgerType.PERSONAL;
                break;
            case "collab":
                ledgerType = LedgerType.COLLAB;
                break;
            default:
                throw new IllegalArgumentException("Invalid ledger type");
        }

        Ledger ledger = new Ledger(name, ledgerType, user);
        ledgerRepository.save(ledger);
        return ledger;
    }

    public boolean ifUserOwnedLedgerWithNameExists(long userId, String name) {
        List<Ledger> ledgers = userService.getUserOwnedLedgers(userId);

        return ledgers.stream().anyMatch(ledger -> ledger.getName().equals(name));
    }

    public UserLedgerPermission createUserLedgerPermission(long inviterId, long invitedId, long ledgerId) {
        User invitedUser = userService.findById(invitedId).orElseThrow();
        User invitedByUser = userService.findById(inviterId).orElseThrow();
        Ledger ledger = ledgerRepository.findById(ledgerId).orElseThrow();

        UserLedgerPermission userLedgerPermission = new UserLedgerPermission();
        userLedgerPermission.setUser(invitedUser);
        userLedgerPermission.setInvitedBy(invitedByUser);
        userLedgerPermission.setLedger(ledger);
        userLedgerPermission.setPermissionType(LedgerPermissionType.EDITABLE);
        userLedgerPermission.setInvitationStatus(LedgerInvitationStatus.PENDING);

        return userLedgerPermissionRepository.save(userLedgerPermission);
    }

    public List<UserLedgerPermission> getUserReceivedLedgerPermissions(long userId) {
        userService.findById(userId).orElseThrow();
        List<UserLedgerPermission> userLedgerPermissions = userLedgerPermissionRepository.findByUserIdOrderByInvitedAtDesc(userId);
        return userLedgerPermissions;
    }

    public List<UserLedgerPermission> getUserReceivedLedgerPermissionsWithStatus(long userId, LedgerInvitationStatus status) {
        userService.findById(userId).orElseThrow();
        List<UserLedgerPermission> userLedgerPermissions = userLedgerPermissionRepository.findByUserIdAndInvitationStatusOrderByInvitedAtDesc(userId, status);
        return userLedgerPermissions;
    }

    public LedgerInvitationStatus setInvitationStatus(long permissionId, long userId, boolean accept) {
        userService.findById(userId).orElseThrow();
        UserLedgerPermission permission = userLedgerPermissionRepository.findById(permissionId).orElseThrow();

        if(permission.getUser().getId() == userId && permission.getInvitationStatus().equals(LedgerInvitationStatus.PENDING)) {
            if (accept) {
                permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE);
                userLedgerPermissionRepository.save(permission);
            } else {
                permission.setInvitationStatus(LedgerInvitationStatus.DECLINE);
                userLedgerPermissionRepository.save(permission);
            }

            return permission.getInvitationStatus();
        }

        throw new IllegalArgumentException("Invalid invitation");
    }

    public void updateMoney(Ledger ledger, BigDecimal moneyAmount, TransactionType transactionType) {
        switch(transactionType){
            case EXPENSE:
                ledger.setExpense(ledger.getExpense().add(moneyAmount));
                ledger.setBalance(ledger.getBalance().subtract(moneyAmount));
                break;
            case INCOME:
                ledger.setIncome(ledger.getIncome().add(moneyAmount));
                ledger.setBalance(ledger.getBalance().add(moneyAmount));
                break;
            default:
                throw new IllegalArgumentException("Invalid transaction type");
        }

        ledgerRepository.save(ledger);
    }

    public List<User> getCollaboratedUsers(long ledgerId) {
        Ledger ledger = ledgerRepository.findById(ledgerId).orElseThrow();

        List<User> userList = new ArrayList<>();
        List<UserLedgerPermission> userLedgerPermissionList = ledger.getUserPermissions();
        for(UserLedgerPermission userLedgerPermission : userLedgerPermissionList){
            if (userLedgerPermission.getInvitationStatus() == LedgerInvitationStatus.ACTIVE) {
                userList.add(userService.findById(userLedgerPermission.getUser().getId()).orElseThrow());
            }
        }

        return userList;
    }

    public boolean setActive(long ledgerId, boolean active) {
        Ledger ledger = ledgerRepository.findById(ledgerId).orElseThrow();
        ledger.setActive(active);
        ledgerRepository.save(ledger);
        return ledger.isActive();
    }

    public void deleteLedger(long ledgerId) {
        ledgerRepository.deleteById(ledgerId);
    }

    public Ledger save(Ledger ledger) {
        return ledgerRepository.save(ledger);
    }
}
