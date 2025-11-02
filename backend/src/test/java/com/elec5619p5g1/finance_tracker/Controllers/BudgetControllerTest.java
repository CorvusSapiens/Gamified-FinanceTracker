package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Budget.BudgetResponseDTO;
import com.elec5619p5g1.finance_tracker.DTO.Budget.CategoryBudgetDTO;
import com.elec5619p5g1.finance_tracker.Services.BudgetService;
import com.elec5619p5g1.finance_tracker.Services.LedgerService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(BudgetController.class)
@AutoConfigureMockMvc(addFilters = false)
class BudgetControllerTest {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private BudgetService budgetService;

    @MockBean
    private LedgerService ledgerService;

    @Test
    void testGetBudget() throws Exception {
        BudgetResponseDTO response = new BudgetResponseDTO();
        response.setMonthlyBudget(BigDecimal.valueOf(3000));
        response.setTotalSpent(BigDecimal.valueOf(500));

        when(budgetService.getBudget(1L)).thenReturn(response);

        mvc.perform(get("/api/budget/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.monthlyBudget").value(3000))
                .andExpect(jsonPath("$.totalSpent").value(500));
    }

    @Test
    void testUpdateBudget() throws Exception {
        doNothing().when(budgetService).updateBudget(1L, BigDecimal.valueOf(5000));

        mvc.perform(put("/api/budget/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content("5000"))
                .andExpect(status().isOk());

        verify(budgetService).updateBudget(1L, BigDecimal.valueOf(5000));
    }

    @Test
    void testGetCategoryBudgets() throws Exception {
        List<CategoryBudgetDTO> budgets = new ArrayList<>();
        CategoryBudgetDTO dto = new CategoryBudgetDTO();
        dto.setCategoryName("Food");
        dto.setBudget(BigDecimal.valueOf(1000));
        budgets.add(dto);

        when(budgetService.getCategoryBudgets(1L)).thenReturn(budgets);

        mvc.perform(get("/api/budget/1/category"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].categoryName").value("Food"));
    }

    @Test
    void testSetCategoryBudget() throws Exception {
        com.elec5619p5g1.finance_tracker.DTO.Budget.CategoryBudgetRequest request = 
            new com.elec5619p5g1.finance_tracker.DTO.Budget.CategoryBudgetRequest();
        request.setLedgerId(1L);
        request.setCategoryId(10L);
        request.setBudget("1000");

        doNothing().when(budgetService).setCategoryBudget(1L, 10L, BigDecimal.valueOf(1000));

        mvc.perform(post("/api/budget/1/categories/10")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());

        verify(budgetService).setCategoryBudget(1L, 10L, BigDecimal.valueOf(1000));
    }

    @Test
    void testDeleteCategoryBudget() throws Exception {
        doNothing().when(budgetService).deleteCategoryBudget(1L, 10L);

        mvc.perform(delete("/api/budget/1/categories/10"))
                .andExpect(status().isNoContent());

        verify(budgetService).deleteCategoryBudget(1L, 10L);
    }
}

