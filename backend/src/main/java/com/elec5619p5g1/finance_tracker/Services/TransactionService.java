package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateTransactionDTO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateTransactionRequest;
import com.elec5619p5g1.finance_tracker.Entity.*;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryRepository;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;
import com.elec5619p5g1.finance_tracker.Utility.DataUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
public class TransactionService {
    @Autowired
    TransactionRepository transactionRepository;

    @Autowired
    CategoryService categoryService;

    @Autowired
    LedgerService ledgerService;

    @Autowired
    UserService userService;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private AccountService accountService;

    @Autowired
    private DataUtils dataUtils;

    public CreateTransactionDTO createTransaction(long userId, String name, Category category,
                                                  Account account, TransactionType type,
                                                  CurrencyType currency, BigDecimal amount,
                                                  LocalDate date, Ledger ledger) {
        User user = userService.findById(userId).orElseThrow();

        try {
            Transaction transaction = new Transaction(
                    type,
                    name,
                    amount,
                    currency,
                    date,
                    user,
                    ledger,
                    category,
                    account
            );
            transactionRepository.save(transaction);
            CreateTransactionDTO dto = new CreateTransactionDTO(
                    userId,
                    transaction.getId(),
                    ledger.getId(),
                    name,
                    type.name(),
                    category.getName(),
                    date,
                    LocalDateTime.now()
            );

            return dto;
        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid transaction arguments");
        }
    }
}
