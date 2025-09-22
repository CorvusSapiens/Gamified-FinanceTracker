package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AccountService {
    @Autowired
    private AccountRepository accountRepository;

    public Optional<Account> findById(Long id) {
        return accountRepository.findById(id);
    }

    //TODO: Create account

//    public List<Account>
}
