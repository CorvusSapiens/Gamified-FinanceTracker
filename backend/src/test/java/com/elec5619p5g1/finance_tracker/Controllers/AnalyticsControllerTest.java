package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Analytics.*;
import com.elec5619p5g1.finance_tracker.Services.AnalyticsService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AnalyticsController.class)
@AutoConfigureMockMvc(addFilters = false)
class AnalyticsControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private AnalyticsService analyticsService;

    @Test
    void testGetWeeklyReport() throws Exception {
        WeeklyReportDTO dto = new WeeklyReportDTO(
                "2024-01-15",
                BigDecimal.valueOf(0.5),
                BigDecimal.valueOf(100),
                new java.util.ArrayList<>()
        );

        when(analyticsService.getWeeklyExpenseTrend(1L)).thenReturn(dto);

        mockMvc.perform(get("/api/analytics/barchart/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.reportDate").value("2024-01-15"));
    }

    @Test
    void testGetWeeklyIncomeTrend() throws Exception {
        WeeklyIncomeReportDTO dto = new WeeklyIncomeReportDTO(
                "2024-01-15",
                BigDecimal.valueOf(500),
                new java.util.ArrayList<>()
        );

        when(analyticsService.getWeeklyIncomeTrend(1L)).thenReturn(dto);

        mockMvc.perform(get("/api/analytics/spendtrend/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.reportDate").value("2024-01-15"));
    }

    @Test
    void testGetMonthlyReport() throws Exception {
        MonthlyReportDTO dto = new MonthlyReportDTO(
                "2024-01-01",
                BigDecimal.valueOf(0.2),
                BigDecimal.valueOf(100),
                new java.util.ArrayList<>()
        );

        when(analyticsService.getMonthlyExpenseTrend(1L, 2024, 1)).thenReturn(dto);

        mockMvc.perform(get("/api/analytics/monthly/1")
                        .param("year", "2024")
                        .param("month", "1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.reportDate").value("2024-01-01"));
    }

    @Test
    void testGetYearlyReport() throws Exception {
        YearlyReportDTO dto = new YearlyReportDTO(
                "2024",
                BigDecimal.valueOf(0.1),
                BigDecimal.valueOf(1000),
                new java.util.ArrayList<>()
        );

        when(analyticsService.getYearlyExpenseTrend(1L, 2024)).thenReturn(dto);

        mockMvc.perform(get("/api/analytics/yearly/1")
                        .param("year", "2024"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.reportDate").value("2024"));
    }

    @Test
    void testGetCustomRangeReport() throws Exception {
        CustomReportDTO dto = new CustomReportDTO(
                "2024-01-01",
                BigDecimal.valueOf(0.3),
                BigDecimal.valueOf(100),
                new java.util.ArrayList<>()
        );

        when(analyticsService.getCustomRangeExpenseTrend(eq(1L), any(), any())).thenReturn(dto);

        mockMvc.perform(get("/api/analytics/custom/1")
                        .param("startDate", "2024-01-01")
                        .param("endDate", "2024-01-05"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.reportDate").value("2024-01-01"));
    }
}

