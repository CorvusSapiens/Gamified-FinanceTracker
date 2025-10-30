package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserCategoryAvailability;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserCategoryAvailabilityRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@Slf4j
@RequiredArgsConstructor
public class CategoryService {
    private final CategoryRepository categoryRepository;
    private final UserCategoryAvailabilityRepository userCategoryAvailabilityRepository;

    public String[] expenseDefaultCategories = new String[]{"Shopping", "Entertainment", "Grocery", "Food", "Rent", "Loan", "Debt", "Others"};
    public String[] incomeDefaultCategories = new String[]{"Salary", "Scholarship", "Bonus", "Investment", "Others"};

    public Optional<Category> findByName(String name) {
        return categoryRepository.findByName(name);
    }

    public Optional<Category> findByNameAndTransactionType(String name, TransactionType transactionType) { return categoryRepository.findByNameAndTransactionType(name, transactionType); }

    public Category findById(Long id) {
        return categoryRepository.findById(id).orElse(null);
    }

    public Category findOrCreateByNameAndType(String name, TransactionType transactionType) {
        Optional<Category> category = findByNameAndTransactionType(name, transactionType);
        if (category.isEmpty()) {
            log.info("Category named {} not exist, creating one!", name);

            Category newCategory = new Category(name);
            newCategory.setTransactionType(transactionType);
            categoryRepository.save(newCategory);

            return newCategory;
        }

        return category.get();
    }

    public void setCategoryType(Category category, TransactionType type) {
        category.setTransactionType(type);
        categoryRepository.save(category);
    }

    public void setCategoryActive(Category category, boolean active) {
        category.setActive(active);
        categoryRepository.save(category);
    }

    public void impartUserDefaultCategories(User user) {
        for (String categoryName : expenseDefaultCategories) {
            UserCategoryAvailability userCategoryAvailability = new UserCategoryAvailability();
            userCategoryAvailability.setUser(user);
            userCategoryAvailability.setCategory(findByNameAndTransactionType(categoryName, TransactionType.EXPENSE).orElseThrow());

            userCategoryAvailabilityRepository.save(userCategoryAvailability);
        }

        for (String categoryName : incomeDefaultCategories) {
            UserCategoryAvailability userCategoryAvailability = new UserCategoryAvailability();
            userCategoryAvailability.setUser(user);
            userCategoryAvailability.setCategory(findByNameAndTransactionType(categoryName, TransactionType.INCOME).orElseThrow());

            userCategoryAvailabilityRepository.save(userCategoryAvailability);
        }
    }
}
