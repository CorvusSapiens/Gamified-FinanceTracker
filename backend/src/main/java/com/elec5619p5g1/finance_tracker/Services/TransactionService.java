package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateTransactionDTO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateTransactionRequest;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogDTO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogRequest;
import com.elec5619p5g1.finance_tracker.Entity.*;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryRepository;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;
import com.elec5619p5g1.finance_tracker.Utility.DataUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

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

    public CreateTransactionDTO createTransaction(long userId, CreateTransactionRequest request) {
        User user = userService.findById(userId).orElseThrow();

        try {
            Ledger ledger = ledgerService.findById(dataUtils.parseId(request.getLedger())).orElseThrow();
            Category category = categoryService.findById(dataUtils.parseId(request.getCategory()));
            Account account = accountService.findById(dataUtils.parseId(request.getAccount())).orElseThrow();
            TransactionType type = dataUtils.getTransactionType(request.getType());
            CurrencyType currency = dataUtils.getCurrencyType(request.getCurrency());
            BigDecimal amount = dataUtils.parseAmount(request.getAmount());
            LocalDate date = LocalDate.parse(request.getDate());

            Transaction transaction = new Transaction(
                    type,
                    request.getName(),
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
                    request.getName(),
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

    public TransactionLogDTO listTransactionLog(TransactionLogRequest transactionLogRequest) {
        long userId = transactionLogRequest.getUserId();
        LocalDate beginDate = transactionLogRequest.getBeginDate();
        LocalDate endDate = transactionLogRequest.getEndDate();
//        boolean asc = transactionLogRequest.getAsc() != null && transactionLogRequest.getAsc();
        boolean asc = true;
        Sort sort = Sort.by(asc ? Sort.Direction.ASC : Sort.Direction.DESC, "transactionDate");

        List<Transaction> list =
                transactionRepository.findByUserIdAndTransactionDateBetween(userId, beginDate, endDate, sort);

        return new TransactionLogDTO(list.size(), list);
    }

}
