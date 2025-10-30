package com.elec5619p5g1.finance_tracker.Controllers;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.RestController;

import com.elec5619p5g1.finance_tracker.DTO.Budget.CategoryDTO;
import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Services.UserService;
import com.elec5619p5g1.finance_tracker.Services.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;
    private final CategoryService categoryService;

    @GetMapping("/{userId}/categories")
    public List<CategoryDTO> getUserCategories(
            @PathVariable Long userId,
            @RequestParam(required = false) TransactionType type) {

        List<Category> categories = userService.getUserAccessibleCategories(userId);

        if (type != null) {
            categories = categories.stream()
                    .filter(c -> c.getTransactionType() == type)
                    .collect(Collectors.toList());
        }

        return categories.stream()
                .map(c -> new CategoryDTO(c.getId(), c.getName(), c.getTransactionType()))
                .collect(Collectors.toList());
    }

}
