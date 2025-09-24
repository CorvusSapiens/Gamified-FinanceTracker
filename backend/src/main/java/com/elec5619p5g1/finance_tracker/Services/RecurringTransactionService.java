package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateRecurrentTransactionDTO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.CreateTransactionRequest;
import com.elec5619p5g1.finance_tracker.Entity.*;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.RecurrenceIntervalUnit;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;
import com.elec5619p5g1.finance_tracker.Repository.TransactionTemplateRepository;
import com.elec5619p5g1.finance_tracker.Utility.DataUtils;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@Service
public class RecurringTransactionService {
    @Autowired
    TransactionRepository transactionRepository;

    @Autowired
    TransactionTemplateRepository transactionTemplateRepository;

    @Autowired
    UserService userService;

    @Autowired
    LedgerService ledgerService;

    @Autowired
    AccountService accountService;

    @Autowired
    CategoryService categoryService;

    @Autowired
    DataUtils dataUtils;

    public CreateRecurrentTransactionDTO newRecurrentTransactionTemplate(long userId, String name,
                                                                         Ledger ledger, Category category,
                                                                         Account account, TransactionType type,
                                                                         CurrencyType currency, BigDecimal amount,
                                                                         RecurrenceIntervalUnit intervalUnit,
                                                                         int interval, LocalDate startDate,
                                                                         boolean isHasEndDate, LocalDate endDate) {
        User user = userService.findById(userId).orElseThrow();

        try {
            LocalDate nextExecutionDate = startDate;
            log.info("Creating recurrent transaction. Next execution date is : {}",  nextExecutionDate);
            TransactionTemplate template;
            if(isHasEndDate){
                template = new TransactionTemplate(
                        user,
                        name,
                        amount,
                        category,
                        type,
                        startDate,
                        endDate,
                        nextExecutionDate,
                        intervalUnit,
                        interval,
                        account,
                        ledger,
                        currency
                );
                template.setHasEndDate(true);
            } else {
                template = new TransactionTemplate(
                        user,
                        name,
                        amount,
                        category,
                        type,
                        startDate,
                        nextExecutionDate,
                        intervalUnit,
                        interval,
                        account,
                        ledger,
                        currency
                );
            }

            transactionTemplateRepository.save(template);

            while (!template.getNextExecutionDate().isAfter(LocalDate.now())) {
                if(template.isHasEndDate() && !template.getEndDate().isAfter(LocalDate.now())) {
                    template.setActive(false);
                    break;
                }
                Transaction transaction = createTransactionFromTemplate(template);
                log.info("Create transaction {}, from template {}", transaction.getId(), template.getId());
                updateNextExecutionDate(template);
                log.info("Next execution date is : {}", template.getNextExecutionDate());
            }

            CreateRecurrentTransactionDTO dto = new CreateRecurrentTransactionDTO(
                    userId,
                    template.getId(),
                    ledger.getId(),
                    name,
                    type.name(),
                    category.getName(),
                    LocalDateTime.now(),
                    startDate,
                    template.getNextExecutionDate()
            );

            return dto;
        } catch (Exception e) {
            log.error("Error creating recurrent transaction, {}, {}", e.getMessage(), e.getStackTrace());
            throw new IllegalArgumentException("Invalid transaction arguments");
        }
    }

    @Scheduled(cron="0 0 0 * * ?")
    public void processRecurringTransactions() {
        LocalDate today = LocalDate.now();
        List<TransactionTemplate> templates = transactionTemplateRepository.findTransactionTemplatesByExecutionDate(today);

        for (TransactionTemplate template : templates) {
            if(!template.isActive()) continue;

            createTransactionFromTemplate(template);
            updateNextExecutionDate(template);

            if(template.isHasEndDate() && template.getEndDate().isBefore(template.getNextExecutionDate())) {
                template.setActive(false);
            }

            transactionTemplateRepository.save(template);
        }
    }

    public Transaction createTransactionFromTemplate(TransactionTemplate template) {
        if(!template.isActive()) return null;

        Transaction transaction = new Transaction(
                template.getType(),
                template.getName(),
                template.getAmount(),
                template.getCurrencyType(),
                template.getNextExecutionDate(),
                template.getUser(),
                template.getLedger(),
                template.getCategory(),
                template.getAccount()
        );

        transaction.setTemplate(template);

        return transactionRepository.save(transaction);
    }

    public TransactionTemplate updateNextExecutionDate(TransactionTemplate template) {
        LocalDate currentExecutionDate = template.getNextExecutionDate();
        LocalDate newExecutionDate = calculateNextExecutionDate(currentExecutionDate, template.getIntervalUnit(), template.getRecurrenceInterval());
        template.setNextExecutionDate(newExecutionDate);

        return transactionTemplateRepository.save(template);
    }

    public LocalDate calculateNextExecutionDate(LocalDate currentExecutionDate, RecurrenceIntervalUnit unit, int interval ) {
        LocalDate nextExecutionDate;
        switch (unit) {
            case DAILY ->  nextExecutionDate = currentExecutionDate.plusDays(interval);
            case WEEKLY ->  nextExecutionDate = currentExecutionDate.plusWeeks(interval);
            case MONTHLY ->  nextExecutionDate = currentExecutionDate.plusMonths(interval);
            case YEARLY ->  nextExecutionDate = currentExecutionDate.plusYears(interval);
            case DECADELY ->  nextExecutionDate = currentExecutionDate.plusYears(interval * 10L);
            default -> nextExecutionDate = currentExecutionDate;
        }

        return nextExecutionDate;
    }
}
