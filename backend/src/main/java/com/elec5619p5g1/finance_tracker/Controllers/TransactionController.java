package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.*;
import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;
import com.elec5619p5g1.finance_tracker.Services.RecurringTransactionService;
import com.elec5619p5g1.finance_tracker.Services.TransactionService;
import com.elec5619p5g1.finance_tracker.Services.UserService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/transaction")

public class TransactionController {
    @Autowired
    TransactionService transactionService;

    @Autowired
    RecurringTransactionService recurringTransactionService;

    @Autowired
    private UserService userService;

    @PostMapping("/create")
    public ResponseEntity<?> createTransaction(@RequestBody CreateTransactionRequest createTransactionRequest) {
        long userId = SecurityUtils.getCurrentUserId();
        try {
            if(!createTransactionRequest.isRecurrent()) {
                CreateTransactionDTO dto = transactionService.createTransaction(userId, createTransactionRequest);
                log.info("Created transaction record for user {}, transaction id: {}", userId, dto.getTransactionId());
                return ResponseEntity.ok(dto);
            } else {
                CreateRecurrentTransactionDTO dto = recurringTransactionService.newRecurrentTransactionTemplate(userId, createTransactionRequest);
                log.info("Created recurrent  transaction record for user {}, template id: {}", userId, dto.getTemplateId());
                return ResponseEntity.ok(dto);
            }
        } catch (Exception e) {
            log.error("Error when creating transaction (isRecurrent:{}) for user {}: {}", createTransactionRequest.isRecurrent(), userId, e.getMessage());
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/options")
    public ResponseEntity<CreateTransactionOptionsDTO> getTransactionOptions() {
        long userId = SecurityUtils.getCurrentUserId();

        try {
            CreateTransactionOptionsDTO dto = new CreateTransactionOptionsDTO();

            List<CurrencyType> userCurrencies = userService.getUserCurrencies(userId);
            for (CurrencyType c : userCurrencies) {
                dto.addOptions(CreateTransactionOptionsDTO.OptionsType.Currency, c.getShortCode(), c.name());
            }

            List<Category> userCategories = userService.getUserAccessibleCategories(userId);
            for (Category c : userCategories) {
                if (c.getTransactionType() == TransactionType.EXPENSE) {
                    dto.addOptions(CreateTransactionOptionsDTO.OptionsType.ExpenseCategory, String.valueOf(c.getId()), c.getName());
                } else {
                    dto.addOptions(CreateTransactionOptionsDTO.OptionsType.IncomeCategory, String.valueOf(c.getId()), c.getName());
                }
            }

            List<Account> userAccounts = userService.getUserAccounts(userId);
            for (Account a : userAccounts) {
                dto.addOptions(CreateTransactionOptionsDTO.OptionsType.Account, String.valueOf(a.getId()), a.getName());
            }

            List<Ledger> userLedgers = userService.getUserEditableLedgers(userId);
            for (Ledger l : userLedgers) {
                dto.addOptions(CreateTransactionOptionsDTO.OptionsType.Ledger, String.valueOf(l.getId()), l.getName(), l.getLedgerType().getCode());
            }

            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            log.error("Error when getting transaction options for user {}: {}", userId, e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/list")
    public ResponseEntity<TransactionLogDTO> listTransactionLog(TransactionLogRequest transactionLogRequest) {
        long userId = SecurityUtils.getCurrentUserId();
        try {
            TransactionLogDTO dto = transactionService.listTransactionLog(transactionLogRequest);

            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            log.error("Error when getting transaction logs for user {}: {}", userId, e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }
}
