package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.CreateRecurrentTransactionDTO;
import com.elec5619p5g1.finance_tracker.DTO.CreateTransactionDTO;
import com.elec5619p5g1.finance_tracker.DTO.CreateTransactionRequest;
import com.elec5619p5g1.finance_tracker.Entity.*;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.RecurrenceIntervalUnit;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;
import com.elec5619p5g1.finance_tracker.Repository.TransactionTemplateRepository;
import com.elec5619p5g1.finance_tracker.Utility.DataUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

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

    public CreateRecurrentTransactionDTO newRecurrentTransactionTemplate(long userId, CreateTransactionRequest request) {
        User user = userService.findById(userId).orElseThrow();

        try {
            Ledger ledger = ledgerService.findById(dataUtils.parseId(request.getLedger())).orElseThrow();
            Category category = categoryService.findById(dataUtils.parseId(request.getCategory()));
            Account account = accountService.findById(dataUtils.parseId(request.getAccount())).orElseThrow();
            TransactionType type = dataUtils.getTransactionType(request.getType());
            CurrencyType currency = dataUtils.getCurrencyType(request.getCurrency());
            BigDecimal amount = dataUtils.parseAmount(request.getAmount());
            RecurrenceIntervalUnit intervalUnit = dataUtils.getRecurrenceType(request.getUnit());
            int interval = dataUtils.parseInt(request.getInterval());
            LocalDate startDate = LocalDate.parse(request.getRecurStartDate());
            LocalDate endDate;
            LocalDate nextExecutionDate = startDate;
            TransactionTemplate template;
            if(request.isHasEndDate()){
                endDate = LocalDate.parse(request.getRecurEndDate());
                template = new TransactionTemplate(
                        user,
                        request.getName(),
                        amount,
                        category,
                        startDate,
                        endDate,
                        nextExecutionDate,
                        intervalUnit,
                        interval,
                        account,
                        ledger,
                        currency
                );
            } else {
                template = new TransactionTemplate(
                        user,
                        request.getName(),
                        amount,
                        category,
                        startDate,
                        nextExecutionDate,
                        intervalUnit,
                        interval,
                        account,
                        ledger,
                        currency
                );
            }

            while (!template.getNextExecutionDate().isAfter(LocalDate.now())) {
                if(template.isHasEndDate() && !template.getEndDate().isAfter(LocalDate.now())) {
                    template.setActive(false);
                    break;
                }
                createTransactionFromTemplate(template);
                updateNextExecutionDate(template);
            }

            transactionTemplateRepository.save(template);

            CreateRecurrentTransactionDTO dto = new CreateRecurrentTransactionDTO(
                    userId,
                    template.getId(),
                    ledger.getId(),
                    request.getName(),
                    type.name(),
                    category.getName(),
                    LocalDateTime.now(),
                    startDate,
                    template.getNextExecutionDate()
            );

            return dto;
        } catch (Exception e) {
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
        }
    }

    public void createTransactionFromTemplate(TransactionTemplate template) {
        if(!template.isActive()) return;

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

        transactionRepository.save(transaction);
    }

    public void updateNextExecutionDate(TransactionTemplate template) {
        LocalDate currentExecutionDate = template.getNextExecutionDate();
        LocalDate newExecutionDate = calculateNextExecutionDate(currentExecutionDate, template.getIntervalUnit(), template.getRecurrenceInterval());
        template.setNextExecutionDate(newExecutionDate);
    }

    public LocalDate calculateNextExecutionDate(LocalDate currentExecutionDate, RecurrenceIntervalUnit unit, int interval ) {
        LocalDate nextExecutionDate;
        switch (unit) {
            case DAILY ->  nextExecutionDate = LocalDate.now().plusDays(interval);
            case WEEKLY ->  nextExecutionDate = LocalDate.now().plusWeeks(interval);
            case MONTHLY ->  nextExecutionDate = LocalDate.now().plusMonths(interval);
            case YEARLY ->  nextExecutionDate = LocalDate.now().plusYears(interval);
            case DECADELY ->  nextExecutionDate = LocalDate.now().plusYears(interval * 10L);
            default -> nextExecutionDate = currentExecutionDate;
        }

        return nextExecutionDate;
    }
}
