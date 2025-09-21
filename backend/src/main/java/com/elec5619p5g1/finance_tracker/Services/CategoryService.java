package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CategoryService {
    @Autowired
    private CategoryRepository categoryRepository;

    public Category findByName(String name) {
        return categoryRepository.findByName(name);
    }

    public Category findById(Long id) {
        return categoryRepository.findById(id).orElse(null);
    }

    public Category findOrCreateByName(String name) {
        Category category = findByName(name);
        if (category == null) {
            category = new Category(name);
        }

        return category;
    }
}
