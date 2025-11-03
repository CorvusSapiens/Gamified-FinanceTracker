package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission;
import com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus;
import com.elec5619p5g1.finance_tracker.Enum.LedgerPermissionType;
import com.elec5619p5g1.finance_tracker.Enum.LedgerType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Exceptions.InvalidInvitedUserException;
import com.elec5619p5g1.finance_tracker.Exceptions.UserPermissionDenied;
import com.elec5619p5g1.finance_tracker.Repository.LedgerRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserLedgerPermissionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;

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

    public List<LedgersCollaboratorsItem> getAllCollaborators(long userId, long ledgerId) {
        Ledger ledger = ledgerRepository.findById(ledgerId).orElseThrow();
        List<LedgersCollaboratorsItem> collaborators = new ArrayList<>();
        List<UserLedgerPermission> userLedgerPermissions = ledger.getUserPermissions();

        User owner = ledger.getOwner();
        boolean canEditCollaborators = owner.getId() == userId;

        collaborators.add(new LedgersCollaboratorsItem(owner.getAvatarUrl(), owner.getUsername(), "Owner", "", false));
        userLedgerPermissions.sort(Comparator.comparing(a -> a.getUser().getUsername()));

        if (owner.getId() != userId) {
            User selfUser = userService.findById(userId).orElseThrow();
            collaborators.add(new LedgersCollaboratorsItem(selfUser.getAvatarUrl(), selfUser.getUsername(), "Me", "ACTIVE", false));
        }

        for (UserLedgerPermission permission : userLedgerPermissions) {
            if(permission.getUser().getId() == owner.getId()) continue;
            if(!permission.getInvitationStatus().equals(LedgerInvitationStatus.ACTIVE) && owner.getId() != userId) continue;
            if(permission.getUser().getId() == userId) continue;
            if(permission.getInvitationStatus().equals(LedgerInvitationStatus.REVOKED)) continue;

            collaborators.add(new LedgersCollaboratorsItem(permission.getUser().getAvatarUrl(), permission.getUser().getUsername(), permission.getPermissionType().name(), permission.getInvitationStatus().name(), canEditCollaborators));
        }

        return collaborators;
    }

    public String checkEmailToInviteForLedgerAvailable(String email, long ledgerId, long userId) {
        User user = userService.findByEmail(email).orElseThrow(InvalidInvitedUserException::new);
        Ledger ledger = ledgerRepository.findById(ledgerId).orElseThrow();

        if (ledger.getOwner().getId() != userId) {
            throw new UserPermissionDenied();
        }

        if (email.equals("admin@admin.com") || user.getId() == userId) {
            throw new InvalidInvitedUserException();
        }

        List<UserLedgerPermission> userLedgerPermissions = ledger.getUserPermissions();
        if (userLedgerPermissions.stream().anyMatch(permission -> permission.getUser().getEmail().equals(email) && !permission.getInvitationStatus().equals(LedgerInvitationStatus.REVOKED))) {
            throw new InvalidInvitedUserException();
        }

        return user.getEmail();
    }

    @Transactional
    public Boolean inviteUsersForExistingLedger(long userId, long ledgerId, List<String> emails) {
        log.debug("Invited emails: {}", emails);

        Ledger ledger = ledgerRepository.findById(ledgerId).orElseThrow();
        if (ledger.getLedgerType().equals(LedgerType.PERSONAL)) throw new UserPermissionDenied();

        if (ledger.getOwner().getId() != userId) {
            throw new UserPermissionDenied();
        }

        for (String email : emails) {
            User invitedUser = userService.findByEmail(email).orElseThrow(InvalidInvitedUserException::new);
            Optional<UserLedgerPermission> existingPermission = userLedgerPermissionRepository.findByUserIdAndLedgerId(invitedUser.getId(), ledgerId);

            if (existingPermission.isPresent()){
                UserLedgerPermission permission = existingPermission.get();
                log.debug("Ledger {} Permission Invitation Status: {}, id: {}, Status Ordinal: {}, Invited User Id: {}", permission.getLedger().getId(), permission.getInvitationStatus(), permission.getId(), permission.getInvitationStatus().ordinal(), invitedUser.getId());

                if (permission.getInvitationStatus().equals(LedgerInvitationStatus.REVOKED)) {
                    permission.setInvitationStatus(LedgerInvitationStatus.PENDING);
                    userLedgerPermissionRepository.save(permission);

                    continue;
                }

                throw new InvalidInvitedUserException();
            }

            createUserLedgerPermission(userId, invitedUser.getId(), ledgerId);
        }

        return true;
    }

    public LedgersCollaboratorsItem updateLedgerCollaboratorInvitation(long ledgerId, long userId, String username, String operation) {
        Ledger ledger = ledgerRepository.findById(ledgerId).orElseThrow();
        User invitedUser = userService.findByUsername(username).orElseThrow(InvalidInvitedUserException::new);
        if (ledger.getOwner().getId() != userId) {
            throw new UserPermissionDenied();
        }

        if (invitedUser.getId() == userId) {
            throw new InvalidInvitedUserException();
        }

        UserLedgerPermission permission = userLedgerPermissionRepository.findByUserIdAndLedgerId(invitedUser.getId(), ledgerId).orElseThrow();

        switch (operation) {
            case "REVOKE":
                permission.setInvitationStatus(LedgerInvitationStatus.REVOKED);
                break;
            case "RETRY":
                if (permission.getInvitationStatus().equals(LedgerInvitationStatus.DECLINE)) {
                    permission.setInvitationStatus(LedgerInvitationStatus.PENDING);
                } else {
                    throw new IllegalArgumentException();
                }
                break;
            default:
                throw new IllegalArgumentException();
        }
        userLedgerPermissionRepository.save(permission);

        return new LedgersCollaboratorsItem(invitedUser.getAvatarUrl(), invitedUser.getUsername(), permission.getPermissionType().name(), permission.getInvitationStatus().name(), ledger.getOwner().getId() == userId);
    }

    public LedgersCollaboratorsItem alterLedgerCollaborationPermission(long ledgerId, long userId, String username, int newPermissionType) {
        Ledger ledger = ledgerRepository.findById(ledgerId).orElseThrow();
        User invitedUser = userService.findByUsername(username).orElseThrow(InvalidInvitedUserException::new);
        if (ledger.getOwner().getId() != userId) {
            throw new UserPermissionDenied();
        }

        if (invitedUser.getId() == userId) {
            throw new InvalidInvitedUserException();
        }

        UserLedgerPermission permission = userLedgerPermissionRepository.findByUserIdAndLedgerId(invitedUser.getId(), ledgerId).orElseThrow();

        if (!permission.getInvitationStatus().equals(LedgerInvitationStatus.ACTIVE) && !permission.getInvitationStatus().equals(LedgerInvitationStatus.PENDING)) {
            throw new InvalidInvitedUserException();
        }

        switch (newPermissionType) {
            case 0:
                permission.setPermissionType(LedgerPermissionType.READONLY);
                break;
            case 1:
                permission.setPermissionType(LedgerPermissionType.EDITABLE);
                break;
            default:
                throw new IllegalArgumentException();
        }
        userLedgerPermissionRepository.save(permission);

        return new LedgersCollaboratorsItem(invitedUser.getAvatarUrl(), invitedUser.getUsername(), permission.getPermissionType().name(), permission.getInvitationStatus().name(), ledger.getOwner().getId() == userId);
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

    public List<User> getActiveCollaboratedUsers(long ledgerId) {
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
