package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.CreateRecurrentTransactionDTO;
import com.elec5619p5g1.finance_tracker.DTO.CreateTransactionDTO;
import com.elec5619p5g1.finance_tracker.DTO.CreateTransactionRequest;
import com.elec5619p5g1.finance_tracker.Services.RecurringTransactionService;
import com.elec5619p5g1.finance_tracker.Services.TransactionService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController
@RequestMapping("/api/transaction")

public class TransactionController {
    @Autowired
    TransactionService transactionService;

    @Autowired
    RecurringTransactionService recurringTransactionService;

    @PostMapping("/create")
    public ResponseEntity<?> createTransaction(@RequestBody CreateTransactionRequest createTransactionRequest) {
        long userId = 0;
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
}
