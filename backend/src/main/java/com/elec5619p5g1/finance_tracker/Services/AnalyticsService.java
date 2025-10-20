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

import com.elec5619p5g1.finance_tracker.DTO.Analytics.CustomPeriodReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.CustomReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.DailyReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.MonthlyDataDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.MonthlyReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.WeeklyReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.YearlyReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.DailyIncomeReportDTO;
import com.elec5619p5g1.finance_tracker.DTO.Analytics.WeeklyIncomeReportDTO;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class  AnalyticsService {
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


    public WeeklyIncomeReportDTO getWeeklyIncomeTrend(Long ledgerId) {
        LocalDate today = LocalDate.now();
        LocalDate startOfWeek = today.with(DayOfWeek.MONDAY);
        LocalDate endOfWeek = startOfWeek.plusDays(6);

        List<Object[]> rows = transactionRepository.findDailyIncomesByLedgerAndDateRange(
                ledgerId, startOfWeek, endOfWeek
        );

        Map<LocalDate, BigDecimal> incomeByDate = new HashMap<>();
        for (Object[] row : rows) {

            incomeByDate.put((LocalDate) row[0], (BigDecimal) row[1]);
        }

        BigDecimal totalIncome = BigDecimal.ZERO;
        List<DailyIncomeReportDTO> daily = new ArrayList<>();

        for (int i = 0; i < 7; i++) {
            LocalDate date = startOfWeek.plusDays(i);
            BigDecimal income = incomeByDate.getOrDefault(date, BigDecimal.ZERO);
            totalIncome = totalIncome.add(income);


            daily.add(new DailyIncomeReportDTO(
                    date.format(DateTimeFormatter.ISO_DATE),
                    date.getDayOfWeek().name().substring(0, 3),
                    income
            ));
        }


        return new WeeklyIncomeReportDTO(
                today.format(DateTimeFormatter.ISO_DATE),
                totalIncome,
                daily
        );
    }

    public MonthlyReportDTO getMonthlyExpenseTrend(Long ledgerId, int year, int month) {
        LocalDate startOfMonth = LocalDate.of(year, month, 1);
        LocalDate endOfMonth = startOfMonth.withDayOfMonth(startOfMonth.lengthOfMonth());

        List<Object[]> rows = transactionRepository.findDailyExpensesByLedgerAndMonth(
                ledgerId, startOfMonth, endOfMonth
        );

        Map<LocalDate, BigDecimal> spentByDate = new HashMap<>();
        for (Object[] row : rows) {
            spentByDate.put((LocalDate) row[0], (BigDecimal) row[1]);
        }

        Ledger ledger = ledgerService.findById(ledgerId)
                .orElseThrow(() -> new RuntimeException("Ledger not found"));
        BigDecimal monthlyBudget = ledger.getBudget();
        int daysInMonth = startOfMonth.lengthOfMonth();
        BigDecimal dailyBudget = monthlyBudget.divide(
                BigDecimal.valueOf(daysInMonth), 2, RoundingMode.HALF_UP);

        BigDecimal totalSpent = BigDecimal.ZERO;
        List<DailyReportDTO> daily = new ArrayList<>();

        for (int i = 1; i <= daysInMonth; i++) {
            LocalDate date = startOfMonth.withDayOfMonth(i);
            BigDecimal spent = spentByDate.getOrDefault(date, BigDecimal.ZERO);
            totalSpent = totalSpent.add(spent);

            BigDecimal ratio = dailyBudget.compareTo(BigDecimal.ZERO) > 0
                    ? spent.divide(dailyBudget, 2, RoundingMode.HALF_UP)
                    : BigDecimal.ONE;

            daily.add(new DailyReportDTO(
                    date.format(DateTimeFormatter.ISO_DATE),
                    String.valueOf(i),
                    spent,
                    ratio
            ));
        }

        BigDecimal monthlyFloat = monthlyBudget.compareTo(BigDecimal.ZERO) > 0
                ? totalSpent.subtract(monthlyBudget)
                .divide(monthlyBudget, 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        return new MonthlyReportDTO(
                startOfMonth.format(DateTimeFormatter.ISO_DATE),
                monthlyFloat,
                dailyBudget,
                daily
        );
    }

    public YearlyReportDTO getYearlyExpenseTrend(Long ledgerId, int year) {
        List<Object[]> rows = transactionRepository.findMonthlyExpensesByLedgerAndYear(ledgerId, year);

        Map<Integer, BigDecimal> spentByMonth = new HashMap<>();
        for (Object[] row : rows) {
            spentByMonth.put((Integer) row[0], (BigDecimal) row[1]);
        }

        Ledger ledger = ledgerService.findById(ledgerId)
                .orElseThrow(() -> new RuntimeException("Ledger not found"));
        BigDecimal yearlyBudget = ledger.getBudget();
        BigDecimal monthlyBudget = yearlyBudget.divide(BigDecimal.valueOf(12), 2, RoundingMode.HALF_UP);

        BigDecimal totalSpent = BigDecimal.ZERO;
        List<MonthlyDataDTO> monthly = new ArrayList<>();
        String[] monthNames = {"Jan", "Feb", "Mar", "Apr", "May", "Jun",
                              "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"};

        for (int i = 1; i <= 12; i++) {
            BigDecimal spent = spentByMonth.getOrDefault(i, BigDecimal.ZERO);
            totalSpent = totalSpent.add(spent);

            BigDecimal ratio = monthlyBudget.compareTo(BigDecimal.ZERO) > 0
                    ? spent.divide(monthlyBudget, 2, RoundingMode.HALF_UP)
                    : BigDecimal.ONE;

            monthly.add(new MonthlyDataDTO(
                    monthNames[i - 1],
                    spent,
                    ratio
            ));
        }

        BigDecimal yearlyFloat = yearlyBudget.compareTo(BigDecimal.ZERO) > 0
                ? totalSpent.subtract(yearlyBudget)
                .divide(yearlyBudget, 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        return new YearlyReportDTO(
                String.valueOf(year),
                yearlyFloat,
                monthlyBudget,
                monthly
        );
    }

    public CustomReportDTO getCustomRangeExpenseTrend(Long ledgerId, LocalDate startDate, LocalDate endDate) {
        List<Object[]> rows = transactionRepository.findDailyExpensesByLedgerAndCustomRange(
                ledgerId, startDate, endDate
        );

        Map<LocalDate, BigDecimal> spentByDate = new HashMap<>();
        for (Object[] row : rows) {
            spentByDate.put((LocalDate) row[0], (BigDecimal) row[1]);
        }

        Ledger ledger = ledgerService.findById(ledgerId)
                .orElseThrow(() -> new RuntimeException("Ledger not found"));
        BigDecimal monthlyBudget = ledger.getBudget();
        int daysInMonth = LocalDate.now().lengthOfMonth();
        BigDecimal dailyBudget = monthlyBudget.divide(
                BigDecimal.valueOf(daysInMonth), 2, RoundingMode.HALF_UP);

        BigDecimal totalSpent = BigDecimal.ZERO;
        List<CustomPeriodReportDTO> daily = new ArrayList<>();

        LocalDate currentDate = startDate;
        while (!currentDate.isAfter(endDate)) {
            BigDecimal spent = spentByDate.getOrDefault(currentDate, BigDecimal.ZERO);
            totalSpent = totalSpent.add(spent);

            BigDecimal ratio = dailyBudget.compareTo(BigDecimal.ZERO) > 0
                    ? spent.divide(dailyBudget, 2, RoundingMode.HALF_UP)
                    : BigDecimal.ONE;

            daily.add(new CustomPeriodReportDTO(
                    currentDate.format(DateTimeFormatter.ISO_DATE),
                    currentDate.format(DateTimeFormatter.ofPattern("MMM dd")),
                    spent,
                    ratio
            ));

            currentDate = currentDate.plusDays(1);
        }

        BigDecimal customFloat = dailyBudget.compareTo(BigDecimal.ZERO) > 0
                ? totalSpent.subtract(dailyBudget.multiply(BigDecimal.valueOf(daily.size())))
                .divide(dailyBudget.multiply(BigDecimal.valueOf(daily.size())), 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        return new CustomReportDTO(
                startDate.format(DateTimeFormatter.ISO_DATE),
                customFloat,
                dailyBudget,
                daily
        );
    }
}
