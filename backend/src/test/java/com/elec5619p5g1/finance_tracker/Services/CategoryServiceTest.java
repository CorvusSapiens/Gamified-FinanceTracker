package com.elec5619p5g1.finance_tracker.Services;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.atLeastOnce;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserCategoryAvailability;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserCategoryAvailabilityRepository;

@ExtendWith(MockitoExtension.class)
class CategoryServiceTest {

    @Mock
    private CategoryRepository categoryRepository;

    @Mock
    private UserCategoryAvailabilityRepository userCategoryAvailabilityRepository;

    @InjectMocks
    private CategoryService categoryService;

    private Category category;
    private User user;

    @BeforeEach
    void setUp() {
        category = new Category("Food");
        category.setId(1L);
        category.setTransactionType(TransactionType.EXPENSE);
        category.setActive(true);

        user = new User();
        user.setId(1L);
        user.setUsername("testuser");
    }

    @Test
    void testFindByName() {
        when(categoryRepository.findByName("Food")).thenReturn(Optional.of(category));

        Optional<Category> result = categoryService.findByName("Food");

        assertTrue(result.isPresent());
        assertEquals(category, result.get());
    }

    @Test
    void testFindByNameAndTransactionType() {
        when(categoryRepository.findByNameAndTransactionType("Food", TransactionType.EXPENSE))
                .thenReturn(Optional.of(category));

        Optional<Category> result = categoryService.findByNameAndTransactionType("Food", TransactionType.EXPENSE);

        assertTrue(result.isPresent());
        assertEquals(category, result.get());
    }

    @Test
    void testFindById() {
        when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));

        Category result = categoryService.findById(1L);

        assertEquals(category, result);
    }

    @Test
    void testFindById_NotFound() {
        when(categoryRepository.findById(1L)).thenReturn(Optional.empty());

        Category result = categoryService.findById(1L);

        assertNull(result);
    }

    @Test
    void testFindOrCreateByNameAndType_Exists() {
        when(categoryRepository.findByNameAndTransactionType("Food", TransactionType.EXPENSE))
                .thenReturn(Optional.of(category));

        Category result = categoryService.findOrCreateByNameAndType("Food", TransactionType.EXPENSE);

        assertEquals(category, result);
        verify(categoryRepository, never()).save(any(Category.class));
    }

    @Test
    void testFindOrCreateByNameAndType_CreatesNew() {
        when(categoryRepository.findByNameAndTransactionType("New Category", TransactionType.EXPENSE))
                .thenReturn(Optional.empty());
        when(categoryRepository.save(any(Category.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Category result = categoryService.findOrCreateByNameAndType("New Category", TransactionType.EXPENSE);

        assertNotNull(result);
        assertEquals("New Category", result.getName());
        assertEquals(TransactionType.EXPENSE, result.getTransactionType());
        verify(categoryRepository).save(any(Category.class));
    }

    @Test
    void testSetCategoryType() {
        when(categoryRepository.save(category)).thenReturn(category);

        categoryService.setCategoryType(category, TransactionType.INCOME);

        assertEquals(TransactionType.INCOME, category.getTransactionType());
        verify(categoryRepository).save(category);
    }

    @Test
    void testSetCategoryActive() {
        when(categoryRepository.save(category)).thenReturn(category);

        categoryService.setCategoryActive(category, false);

        assertFalse(category.isActive());
        verify(categoryRepository).save(category);
    }

    @Test
    void testImpartUserDefaultCategories() {
        // Mock all expense default categories
        String[] expenseCategories = {"Shopping", "Entertainment", "Grocery", "Food", "Rent", "Loan", "Debt", "Others"};
        for (String name : expenseCategories) {
            Category category = new Category(name);
            category.setTransactionType(TransactionType.EXPENSE);
            when(categoryRepository.findByNameAndTransactionType(name, TransactionType.EXPENSE))
                    .thenReturn(Optional.of(category));
        }

        // Mock all income default categories
        String[] incomeCategories = {"Salary", "Scholarship", "Bonus", "Investment", "Others"};
        for (String name : incomeCategories) {
            Category category = new Category(name);
            category.setTransactionType(TransactionType.INCOME);
            when(categoryRepository.findByNameAndTransactionType(name, TransactionType.INCOME))
                    .thenReturn(Optional.of(category));
        }

        when(userCategoryAvailabilityRepository.save(any(UserCategoryAvailability.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        categoryService.impartUserDefaultCategories(user);

        verify(userCategoryAvailabilityRepository, atLeastOnce()).save(any(UserCategoryAvailability.class));
    }
}

