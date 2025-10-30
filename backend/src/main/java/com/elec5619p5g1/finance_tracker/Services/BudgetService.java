package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.Budget.BudgetResponseDTO;
import com.elec5619p5g1.finance_tracker.DTO.Budget.CategoryBudgetDTO;
import com.elec5619p5g1.finance_tracker.Entity.CategoryBudget;
import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.Transaction;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryBudgetRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class BudgetService {
    private final LedgerService ledgerService;
    private final CategoryService categoryService;
    private final CategoryBudgetRepository categoryBudgetRepository;


    public BudgetResponseDTO getBudget(Long ledgerId) {
        Ledger ledger = ledgerService.findById(ledgerId).orElseThrow();

        BigDecimal monthlyBudget = ledger.getBudget();

        BigDecimal totalSpent = ledger.getTransactions().stream()
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);



        List<CategoryBudgetDTO> categories = getCategoryBudgets(ledgerId);

        return new BudgetResponseDTO(
                ledgerId,
                monthlyBudget,
                totalSpent,
                categories
        );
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

        List<CategoryBudget> categoryBudgets = categoryBudgetRepository.findByLedgerId(ledgerId);
        Map<String, CategoryBudget> budgetMap = categoryBudgets.stream()
                .collect(Collectors.toMap(
                        b -> b.getCategory().getName(),
                        b -> b
                ));

        Set<String> allCategoryNames = new HashSet<>();
        allCategoryNames.addAll(spentByCategory.keySet());
        allCategoryNames.addAll(budgetMap.keySet());

        return allCategoryNames.stream()
                .map(categoryName -> {
                    BigDecimal spentAmount = spentByCategory.getOrDefault(categoryName, BigDecimal.ZERO);
                    CategoryBudget budgetEntity = budgetMap.get(categoryName);

                    Long categoryId = null;
                    BigDecimal budgetAmount = BigDecimal.ZERO;

                    if (budgetEntity != null) {
                        categoryId = budgetEntity.getCategory().getId();
                        budgetAmount = budgetEntity.getBudget();
                    } else if (!"Uncategorized".equals(categoryName)) {
                        categoryId = ledger.getTransactions().stream()
                                .filter(t -> t.getCategory() != null && t.getCategory().getName().equals(categoryName))
                                .map(t -> t.getCategory().getId())
                                .findFirst()
                                .orElse(null);
                    }

                    return new CategoryBudgetDTO(
                            categoryId,
                            categoryName,
                            budgetAmount,
                            spentAmount
                    );
                })
                .collect(Collectors.toList());
    }

    public void setCategoryBudget(Long ledgerId, Long categoryId, BigDecimal newBudget) {
        Ledger ledger = ledgerService.findById(ledgerId).orElseThrow();
        Category category = categoryService.findById(categoryId);

        CategoryBudget categoryBudget = categoryBudgetRepository
                .findByLedgerIdAndCategory_Id(ledgerId, categoryId)
                .orElse(new CategoryBudget());

        categoryBudget.setLedger(ledger);
        categoryBudget.setCategory(category);
        categoryBudget.setBudget(newBudget);

        categoryBudgetRepository.save(categoryBudget);
    }
    public void deleteCategoryBudget(Long ledgerId, Long categoryId) {
        CategoryBudget categoryBudget = categoryBudgetRepository
                .findByLedgerIdAndCategory_Id(ledgerId, categoryId)
                .orElseThrow(() -> new RuntimeException("Category budget not found"));

        categoryBudgetRepository.delete(categoryBudget);
    }


}
