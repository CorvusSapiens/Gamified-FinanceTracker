package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.LedgerType;
import com.elec5619p5g1.finance_tracker.Repository.LedgerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class LedgerService {

    @Autowired
    private LedgerRepository ledgerRepository;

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
}
