package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.TransactionTemplate;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;
import com.elec5619p5g1.finance_tracker.Repository.TransactionTemplateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class RecurringTransactionService {
    @Autowired
    TransactionRepository transactionRepository;

    @Autowired
    TransactionTemplateRepository transactionTemplateRepository;

    @Scheduled(cron="0 0 0 * * ?")
    public void processRecurringTransactions() {
        LocalDate today = LocalDate.now();
        List<TransactionTemplate> templates = transactionTemplateRepository.findTransactionTemplatesByExecutionDate(today);

        //TODO: Execute transaction creation and next-execution-date updating
    }

    //TODO: createTransactionFromTemplate

    //TODO: updateNextExecutionDate

    //TODO: calculateNextExecutionDate
}
