package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.*;
import com.elec5619p5g1.finance_tracker.Entity.*;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryRepository;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;
import com.elec5619p5g1.finance_tracker.Utility.DataUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import com.elec5619p5g1.finance_tracker.Services.AchievementService;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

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

    @Autowired
    private AchievementService achievementService;

    public CreateTransactionDTO createTransaction(long userId, String name, Category category,
                                              Account account, TransactionType type,
                                              CurrencyType currency, BigDecimal amount,
                                              LocalDate date, Ledger ledger) {
        User user = userService.findById(userId).orElseThrow();

        CreateTransactionDTO dto;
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
            ledgerService.updateMoney(ledger, amount, type);
            accountService.updateMoney(account, amount, type);

            dto = new CreateTransactionDTO(
                    userId,
                    transaction.getId(),
                    ledger.getId(),
                    name,
                    type.name(),
                    category.getName(),
                    date,
                    LocalDateTime.now()
            );

        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid transaction arguments", e);
        }

        // achievement check
        try {
            achievementService.checkFirstTransaction(userId, true);
        } catch (Exception ex) {
            System.err.println("Achievement check failed: " + ex.getMessage());
        }

        return dto;
    }

    public TransactionLogDTO listTransactionLog(long userId, TransactionLogRequest transactionLogRequest) {
        LocalDate beginDate = transactionLogRequest.getBeginDate();
        LocalDate endDate = transactionLogRequest.getEndDate();
        Integer accountId = transactionLogRequest.getSelectedAccountId();
        Integer ledgerId = transactionLogRequest.getCurrentLedgerId();
//        boolean asc = transactionLogRequest.getAsc() != null && transactionLogRequest.getAsc();
        boolean asc = true;
        Sort sort = Sort.by(asc ? Sort.Direction.ASC : Sort.Direction.DESC, "transactionDate");
        List<TransactionLogVO> list =
                transactionRepository.transactionLog(userId, beginDate, endDate, accountId, ledgerId, sort);

        return new TransactionLogDTO(list.size(), list);
    }

    public List<TransactionSummary> getExpenseSummaryByDateRange(long userId, LocalDate startDate, LocalDate endDate, long ledgerId) {
        return transactionRepository.expenseSummaryByDateRange(userId, startDate, endDate, ledgerId);
    }
}