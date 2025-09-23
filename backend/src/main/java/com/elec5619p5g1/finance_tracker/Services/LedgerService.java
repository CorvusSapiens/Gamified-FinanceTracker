package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission;
import com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus;
import com.elec5619p5g1.finance_tracker.Enum.LedgerPermissionType;
import com.elec5619p5g1.finance_tracker.Enum.LedgerType;
import com.elec5619p5g1.finance_tracker.Repository.LedgerRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserLedgerPermissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LedgerService {

    @Autowired
    private LedgerRepository ledgerRepository;

    @Autowired
    private UserLedgerPermissionRepository userLedgerPermissionRepository;

    @Autowired
    private UserService userService;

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

    public void deleteLedger(long ledgerId) {
        ledgerRepository.deleteById(ledgerId);
    }

    public Ledger save(Ledger ledger) {
        return ledgerRepository.save(ledger);
    }
}
