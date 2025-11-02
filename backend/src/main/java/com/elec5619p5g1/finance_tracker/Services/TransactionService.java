package com.elec5619p5g1.finance_tracker.Services;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateTransactionDTO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogDTO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogRequest;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogVO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionSummary;
import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.Transaction;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Service
public class TransactionService {
    private final TransactionRepository transactionRepository;
    private final LedgerService ledgerService;
    private final UserService userService;
    private final AccountService accountService;
    private final AchievementService achievementService;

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

        // first transaction achievement check
        try {
            boolean hasTransaction = transactionRepository.existsByUserId(userId);
            achievementService.checkFirstTransaction(userId, hasTransaction);
        } catch (Exception ex) {
            System.err.println("Achievement check failed: " + ex.getMessage());
        }

        // big spender achievement check
        try {
            achievementService.checkBigSpender(userId, type.name(), amount.doubleValue());
        } catch (Exception ex) {
            System.err.println("Achievement check failed: " + ex.getMessage());
        }
        // small steps achievement check
        try {
            long transactionCount = transactionRepository.countByUserId(userId);
            achievementService.checkSmallSteps(userId, transactionCount);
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