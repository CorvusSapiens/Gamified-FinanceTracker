package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.AccountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@RequiredArgsConstructor
@Service
public class AccountService {
    private final AccountRepository accountRepository;
    private final UserService userService;

    public Optional<Account> findById(Long id) {
        return accountRepository.findById(id);
    }

    public Account create(long userId, String name, BigDecimal initialBalance, CurrencyType currencyType, boolean isCard, String cardNumber) {
        User user = userService.findById(userId).orElseThrow();

        Account account = new Account(name, user);
        account.setBalance(initialBalance);
        account.setCurrency(currencyType);
        account.setCard(isCard);
        account.setCardNumber(cardNumber);

        return accountRepository.save(account);
    }

    public Optional<Account> findByIdAndUserId(long id, long userId) {
        Optional<Account> account = accountRepository.findByIdAndOwnerId(id, userId);
        return account;
    }

    public boolean ifUserOwnedAccountWithNameExists(long userId, String name) {
        List<Account> accounts = userService.getUserAccounts(userId);

        return accounts.stream().anyMatch(account -> account.getName().equals(name));
    }

    public void deleteAccount(long accountId) {
        accountRepository.deleteById(accountId);
    }

    public Account save(Account account) {
        return accountRepository.save(account);
    }

    public void updateMoney(Account account, BigDecimal moneyAmount, TransactionType transactionType) {
        switch(transactionType){
            case EXPENSE:
                account.setExpense(account.getExpense().add(moneyAmount));
                account.setBalance(account.getBalance().subtract(moneyAmount));
                break;
            case INCOME:
                account.setIncome(account.getIncome().add(moneyAmount));
                account.setBalance(account.getBalance().add(moneyAmount));
                break;
            default:
                throw new IllegalArgumentException("Invalid transaction type");
        }

        accountRepository.save(account);
    }
    
    public boolean setActive(long accountId, boolean active) {
        Account account = accountRepository.findById(accountId).orElseThrow();
        account.setActive(active);
        accountRepository.save(account);
        return account.isActive();
    }
}
