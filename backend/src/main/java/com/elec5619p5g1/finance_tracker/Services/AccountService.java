package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Optional;

@Service
public class AccountService {
    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private UserService userService;

    public Optional<Account> findById(Long id) {
        return accountRepository.findById(id);
    }

    public Account create(long userId, String name, BigDecimal initialBalance, CurrencyType currencyType, boolean isCard) {
        User user = userService.findById(userId).orElseThrow();

        Account account = new Account(user);
        account.setName(name);
        account.setBalance(initialBalance);
        account.setCurrency(currencyType);
        account.setCard(isCard);

        return accountRepository.save(account);
    }

    public Optional<Account> findByIdAndUserId(long id, long userId) {
        Optional<Account> account = accountRepository.findByIdAndOwnerId(id, userId);
        return account;
    }
}
