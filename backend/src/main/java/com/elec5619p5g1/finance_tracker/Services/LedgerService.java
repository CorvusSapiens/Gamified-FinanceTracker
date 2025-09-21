package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Repository.LedgerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class LedgerService {

    @Autowired
    private LedgerRepository ledgerRepository;

    public Optional<Ledger> findById(long id) {
        return ledgerRepository.findById(id);
    }
}
