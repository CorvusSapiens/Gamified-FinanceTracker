package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.Budget.CategoryBudgetDTO;
import com.elec5619p5g1.finance_tracker.Entity.CategoryBudget;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.Transaction;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryBudgetRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Slf4j
@Service
public class BudgetService {
    @Autowired
    private LedgerService ledgerService;
    @Autowired
    private CategoryBudgetRepository categoryBudgetRepository;

    public BigDecimal getMonthlyBudget(Long ledgerId) {
        Ledger ledger = ledgerService.findById(ledgerId).orElseThrow();
        return ledger.getBudget();
    }

    public void updateBudget(Long ledgerId, BigDecimal newBudget) {
        Ledger ledger = ledgerService.findById(ledgerId).orElseThrow();
        ledger.setBudget(newBudget);
        ledgerService.save(ledger);
    }

    public List<CategoryBudgetDTO> getCategoryBudgets(Long ledgerId) {
        Ledger ledger = ledgerService.findById(ledgerId).orElseThrow();

        Map<String, BigDecimal> spentByCategory = ledger.getTransactions().stream()
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .collect(Collectors.groupingBy(
                        t -> t.getCategory() != null ? t.getCategory().getName() : "Uncategorized",
                        Collectors.mapping(Transaction::getAmount,
                                Collectors.reducing(BigDecimal.ZERO, BigDecimal::add))
                ));

        List<CategoryBudget> budgets = categoryBudgetRepository.findByLedgerId(ledgerId);

        return budgets.stream()
                .map(b -> new CategoryBudgetDTO(
                        b.getCategory().getName(),
                        b.getBudget(),
                        spentByCategory.getOrDefault(b.getCategory().getName(), BigDecimal.ZERO)
                ))
                .toList();
    }
    public void updateCategoryBudget(Long ledgerId, String categoryName, BigDecimal newBudget) {
        CategoryBudget categoryBudget = categoryBudgetRepository
                .findByLedgerIdAndCategory_Name(ledgerId, categoryName)
                .orElseThrow();

        categoryBudget.setBudget(newBudget);
        categoryBudgetRepository.save(categoryBudget);
    }
}
