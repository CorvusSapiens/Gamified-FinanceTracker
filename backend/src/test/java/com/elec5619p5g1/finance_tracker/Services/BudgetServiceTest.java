package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.Budget.BudgetResponseDTO;
import com.elec5619p5g1.finance_tracker.DTO.Budget.CategoryBudgetDTO;
import com.elec5619p5g1.finance_tracker.Entity.*;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryBudgetRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import java.math.BigDecimal;
import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for BudgetService
 * using JUnit 5 + Mockito
 */
public class BudgetServiceTest {

    @Mock
    private LedgerService ledgerService;

    @Mock
    private CategoryService categoryService;

    @Mock
    private CategoryBudgetRepository categoryBudgetRepository;

    @InjectMocks
    private BudgetService budgetService;

    private Ledger ledger;
    private Category category;
    private Transaction transaction;
    private CategoryBudget categoryBudget;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);

        // mock Ledger
        ledger = new Ledger();
        ledger.setId(1L);
        ledger.setBudget(BigDecimal.valueOf(3000));

        // mock Category
        category = new Category();
        category.setId(10L);
        category.setName("Food");

        // mock Transaction (Expense)
        transaction = new Transaction();
        transaction.setAmount(BigDecimal.valueOf(500));
        transaction.setType(TransactionType.EXPENSE);
        transaction.setCategory(category);

        ledger.setTransactions(List.of(transaction));

        // mock CategoryBudget
        categoryBudget = new CategoryBudget();
        categoryBudget.setCategory(category);
        categoryBudget.setLedger(ledger);
        categoryBudget.setBudget(BigDecimal.valueOf(1000));
    }


    // getBudget()

    @Test
    void testGetBudget_Success() {
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
        when(categoryBudgetRepository.findByLedgerId(1L)).thenReturn(List.of(categoryBudget));

        BudgetResponseDTO result = budgetService.getBudget(1L);

        assertEquals(BigDecimal.valueOf(3000), result.getMonthlyBudget());
        assertEquals(BigDecimal.valueOf(500), result.getTotalSpent());
        assertEquals(1, result.getCategories().size());
        verify(ledgerService, times(2)).findById(1L);
    }


    // updateBudget()

    @Test
    void testUpdateBudget_Success() {
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));

        budgetService.updateBudget(1L, BigDecimal.valueOf(8000));

        assertEquals(BigDecimal.valueOf(8000), ledger.getBudget());
        verify(ledgerService).save(ledger);
    }

    @Test
    void testUpdateBudget_NotFound() {
        when(ledgerService.findById(2L)).thenReturn(Optional.empty());
        assertThrows(NoSuchElementException.class,
                () -> budgetService.updateBudget(2L, BigDecimal.TEN));
    }


    // getCategoryBudgets()

    @Test
    void testGetCategoryBudgets_ReturnsCombinedBudgets() {
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
        when(categoryBudgetRepository.findByLedgerId(1L)).thenReturn(List.of(categoryBudget));

        List<CategoryBudgetDTO> list = budgetService.getCategoryBudgets(1L);

        assertEquals(1, list.size());
        CategoryBudgetDTO dto = list.get(0);
        assertEquals("Food", dto.getCategoryName());
        assertEquals(BigDecimal.valueOf(1000), dto.getBudget());
        assertEquals(BigDecimal.valueOf(500), dto.getSpent());
    }


    // setCategoryBudget()

    @Test
    void testSetCategoryBudget_NewBudget() {
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
        when(categoryService.findById(10L)).thenReturn(category);
        when(categoryBudgetRepository.findByLedgerIdAndCategory_Id(1L, 10L))
                .thenReturn(Optional.empty());

        budgetService.setCategoryBudget(1L, 10L, BigDecimal.valueOf(2000));

        ArgumentCaptor<CategoryBudget> captor = ArgumentCaptor.forClass(CategoryBudget.class);
        verify(categoryBudgetRepository).save(captor.capture());
        CategoryBudget saved = captor.getValue();

        assertEquals(BigDecimal.valueOf(2000), saved.getBudget());
        assertEquals(category, saved.getCategory());
        assertEquals(ledger, saved.getLedger());
    }

    @Test
    void testSetCategoryBudget_UpdateExisting() {
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
        when(categoryService.findById(10L)).thenReturn(category);
        when(categoryBudgetRepository.findByLedgerIdAndCategory_Id(1L, 10L))
                .thenReturn(Optional.of(categoryBudget));

        budgetService.setCategoryBudget(1L, 10L, BigDecimal.valueOf(1500));

        verify(categoryBudgetRepository).save(categoryBudget);
        assertEquals(BigDecimal.valueOf(1500), categoryBudget.getBudget());
    }


    // deleteCategoryBudget()

    @Test
    void testDeleteCategoryBudget_Success() {
        when(categoryBudgetRepository.findByLedgerIdAndCategory_Id(1L, 10L))
                .thenReturn(Optional.of(categoryBudget));

        budgetService.deleteCategoryBudget(1L, 10L);

        verify(categoryBudgetRepository).delete(categoryBudget);
    }

    @Test
    void testDeleteCategoryBudget_NotFound() {
        when(categoryBudgetRepository.findByLedgerIdAndCategory_Id(1L, 10L))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () ->
                budgetService.deleteCategoryBudget(1L, 10L));
    }
}
