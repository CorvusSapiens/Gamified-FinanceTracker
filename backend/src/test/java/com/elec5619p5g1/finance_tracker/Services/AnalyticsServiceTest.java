package com.elec5619p5g1.finance_tracker.Services;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

import com.elec5619p5g1.finance_tracker.DTO.Analytics.CustomReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.MonthlyReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.WeeklyIncomeReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.WeeklyReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.YearlyReportDTO;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;

@ExtendWith(MockitoExtension.class)
class AnalyticsServiceTest {

    @Mock
    private TransactionRepository transactionRepository;

    @Mock
    private LedgerService ledgerService;

    @InjectMocks
    private AnalyticsService analyticsService;

    private Ledger ledger;

    @BeforeEach
    void setUp() {
        ledger = new Ledger();
        ledger.setId(1L);
        ledger.setBudget(BigDecimal.valueOf(1000));
    }

    @Test
    void testGetWeeklyExpenseTrend() {
        LocalDate today = LocalDate.now();
        LocalDate startOfWeek = today.with(java.time.DayOfWeek.MONDAY);
        
        List<Object[]> rows = new ArrayList<>();
        rows.add(new Object[]{startOfWeek, BigDecimal.valueOf(100)});
        
        when(transactionRepository.findDailyExpensesByLedgerAndDateRange(anyLong(), any(), any()))
                .thenReturn(rows);
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));

        WeeklyReportDTO result = analyticsService.getWeeklyExpenseTrend(1L);

        assertNotNull(result);
        assertEquals(7, result.getDaily().size());
    }

    @Test
    void testGetWeeklyIncomeTrend() {
        LocalDate today = LocalDate.now();
        LocalDate startOfWeek = today.with(java.time.DayOfWeek.MONDAY);
        
        List<Object[]> rows = new ArrayList<>();
        rows.add(new Object[]{startOfWeek, BigDecimal.valueOf(200)});
        
        when(transactionRepository.findDailyIncomesByLedgerAndDateRange(anyLong(), any(), any()))
                .thenReturn(rows);

        WeeklyIncomeReportDTO result = analyticsService.getWeeklyIncomeTrend(1L);

        assertNotNull(result);
        assertEquals(7, result.getDaily().size());
    }

    @Test
    void testGetMonthlyExpenseTrend() {
        int year = 2024;
        int month = 1;
        LocalDate startOfMonth = LocalDate.of(year, month, 1);
        
        List<Object[]> rows = new ArrayList<>();
        rows.add(new Object[]{startOfMonth, BigDecimal.valueOf(50)});
        
        when(transactionRepository.findDailyExpensesByLedgerAndMonth(anyLong(), any(), any()))
                .thenReturn(rows);
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));

        MonthlyReportDTO result = analyticsService.getMonthlyExpenseTrend(1L, year, month);

        assertNotNull(result);
        assertTrue(result.getDaily().size() > 0);
    }

    @Test
    void testGetYearlyExpenseTrend() {
        int year = 2024;
        
        List<Object[]> rows = new ArrayList<>();
        rows.add(new Object[]{1, BigDecimal.valueOf(100)});
        rows.add(new Object[]{2, BigDecimal.valueOf(150)});
        
        when(transactionRepository.findMonthlyExpensesByLedgerAndYear(anyLong(), anyInt()))
                .thenReturn(rows);
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));

        YearlyReportDTO result = analyticsService.getYearlyExpenseTrend(1L, year);

        assertNotNull(result);
        assertEquals(12, result.getMonthly().size());
    }

    @Test
    void testGetCustomRangeExpenseTrend() {
        LocalDate startDate = LocalDate.of(2024, 1, 1);
        LocalDate endDate = LocalDate.of(2024, 1, 5);
        
        List<Object[]> rows = new ArrayList<>();
        rows.add(new Object[]{startDate, BigDecimal.valueOf(30)});
        
        when(transactionRepository.findDailyExpensesByLedgerAndCustomRange(anyLong(), any(), any()))
                .thenReturn(rows);
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));

        CustomReportDTO result = analyticsService.getCustomRangeExpenseTrend(1L, startDate, endDate);

        assertNotNull(result);
        assertEquals(5, result.getDaily().size());
    }

    @Test
    void testGetWeeklyExpenseTrend_ZeroBudget() {
        ledger.setBudget(BigDecimal.ZERO);
        LocalDate today = LocalDate.now();
        
        List<Object[]> rows = new ArrayList<>();
        when(transactionRepository.findDailyExpensesByLedgerAndDateRange(anyLong(), any(), any()))
                .thenReturn(rows);
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));

        WeeklyReportDTO result = analyticsService.getWeeklyExpenseTrend(1L);

        assertNotNull(result);
    }

    @Test
    void testGetCustomRangeExpenseTrend_EmptyData() {
        LocalDate startDate = LocalDate.of(2024, 1, 1);
        LocalDate endDate = LocalDate.of(2024, 1, 3);
        
        when(transactionRepository.findDailyExpensesByLedgerAndCustomRange(anyLong(), any(), any()))
                .thenReturn(new ArrayList<>());
        when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));

        CustomReportDTO result = analyticsService.getCustomRangeExpenseTrend(1L, startDate, endDate);

        assertNotNull(result);
        assertEquals(3, result.getDaily().size());
    }
}

