package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CategoryService {
    @Autowired
    private CategoryRepository categoryRepository;

    public String[] expenseDefaultCategories = new String[]{"Shopping", "Entertainment", "Grocery", "Food", "Rent", "Loan", "Debt", "Others"};
    public String[] incomeDefaultCategories = new String[]{"Salary", "Scholarship", "Bonus", "Investment", "Others"};

    public Optional<Category> findByName(String name) {
        return categoryRepository.findByName(name);
    }

    public Category findById(Long id) {
        return categoryRepository.findById(id).orElse(null);
    }

    public Category findOrCreateByName(String name) {
        Optional<Category> category = findByName(name);
        if (category.isEmpty()) {
            Category newCategory = new Category(name);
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
}
