package com.elec5619p5g1.finance_tracker.Services;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.elec5619p5g1.finance_tracker.DTO.Analytics.DailyReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.WeeklyReportDTO;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AnalyticsService {
    private final TransactionRepository transactionRepository;
    private final LedgerService ledgerService;

    public WeeklyReportDTO getWeeklyExpenseTrend(Long ledgerId) {
        LocalDate today = LocalDate.now();
        LocalDate startOfWeek = today.with(DayOfWeek.MONDAY);
        LocalDate endOfWeek = startOfWeek.plusDays(6);

        List<Object[]> rows = transactionRepository.findDailyExpensesByLedgerAndDateRange(
                ledgerId, startOfWeek, endOfWeek
        );

        Map<LocalDate, BigDecimal> spentByDate = new HashMap<>();
        for (Object[] row : rows) {
            spentByDate.put((LocalDate) row[0], (BigDecimal) row[1]);
        }

        Ledger ledger = ledgerService.findById(ledgerId)
                .orElseThrow(() -> new RuntimeException("Ledger not found"));
        BigDecimal monthlyBudget = ledger.getBudget();

        LocalDate now = LocalDate.now();
        int daysInMonth = now.lengthOfMonth();

        BigDecimal dailyBudget = monthlyBudget.divide(
                BigDecimal.valueOf(daysInMonth), 2, RoundingMode.HALF_UP);
        BigDecimal totalBudget = dailyBudget.multiply(BigDecimal.valueOf(7));
        BigDecimal totalSpent = BigDecimal.ZERO;


        List<DailyReportDTO> daily = new ArrayList<>();
        for (int i = 0; i < 7; i++) {
            LocalDate date = startOfWeek.plusDays(i);
            BigDecimal spent = spentByDate.getOrDefault(date, BigDecimal.ZERO);
            totalSpent = totalSpent.add(spent);

            BigDecimal ratio = dailyBudget.compareTo(BigDecimal.ZERO) > 0
                    ? spent.divide(dailyBudget, 2, RoundingMode.HALF_UP)
                    : BigDecimal.ONE;

            daily.add(new DailyReportDTO(
                    date.format(DateTimeFormatter.ISO_DATE),
                    date.getDayOfWeek().name().substring(0, 3),
                    spent,
                    ratio
            ));
        }

        BigDecimal weeklyFloat = totalBudget.compareTo(BigDecimal.ZERO) > 0
                ? totalSpent.subtract(totalBudget)
                .divide(totalBudget, 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        return new WeeklyReportDTO(
                today.format(DateTimeFormatter.ISO_DATE),
                weeklyFloat,
                dailyBudget,
                daily
        );
    }
}
