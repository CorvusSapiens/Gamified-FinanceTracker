package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Budget.BudgetResponseDTO;
import com.elec5619p5g1.finance_tracker.DTO.Budget.CategoryBudgetDTO;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Services.BudgetService;
import com.elec5619p5g1.finance_tracker.Services.LedgerService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/budget")
@RequiredArgsConstructor
@Slf4j
public class BudgetController {

    private final BudgetService budgetService;
    private final LedgerService ledgerService;


    @GetMapping("/{ledgerId}")
    public ResponseEntity<BudgetResponseDTO> getBudget(@PathVariable long ledgerId) {
        Ledger ledger = ledgerService.findById(ledgerId).orElseThrow();

        BigDecimal monthlyBudget = budgetService.getMonthlyBudget(ledgerId);
        List<CategoryBudgetDTO> categories = budgetService.getCategoryBudgets(ledgerId);

        BudgetResponseDTO response = new BudgetResponseDTO(
                ledger.getId(),
                monthlyBudget,
                ledger.getDefaultCurrency().name(),
                categories
        );

        return ResponseEntity.ok(response);
    }


    @PutMapping("/{ledgerId}")
    public ResponseEntity<?> updateBudget(@PathVariable long ledgerId,
                                          @RequestBody BigDecimal newBudget) {
        budgetService.updateBudget(ledgerId, newBudget);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{ledgerId}/category")
    public ResponseEntity<List<CategoryBudgetDTO>> getCategoryBudgets(@PathVariable long ledgerId){
        return ResponseEntity.ok(budgetService.getCategoryBudgets(ledgerId));
    }

    @PutMapping("/{ledgerId}/categories/{categoryName}")
    public ResponseEntity<?> updateCategoryBudget(
            @PathVariable long ledgerId,
            @PathVariable String categoryName,
            @RequestBody BigDecimal newBudget) {
        budgetService.updateCategoryBudget(ledgerId, categoryName, newBudget);
        return ResponseEntity.ok().build();
    }
}
