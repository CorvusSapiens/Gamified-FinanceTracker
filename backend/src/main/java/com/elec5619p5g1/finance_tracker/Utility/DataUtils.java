package com.elec5619p5g1.finance_tracker.Utility;

import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.RecurrenceIntervalUnit;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.WeekFields;

@Component
public class DataUtils {
    public CurrencyType getCurrencyType(String currencyCode) {
        switch (currencyCode) {
            case "us":
                return CurrencyType.USD;
            case "au":
                return CurrencyType.AUD;
            case "cn":
                return CurrencyType.CNY;
            default:
                throw new IllegalArgumentException("Invalid currency code");
        }
    }

    public RecurrenceIntervalUnit getRecurrenceType(String recurrenceType) {
        switch (recurrenceType) {
            case "0":
                return RecurrenceIntervalUnit.DAILY;
            case "1":
                return RecurrenceIntervalUnit.WEEKLY;
            case "2":
                return RecurrenceIntervalUnit.MONTHLY;
            case "3":
                return RecurrenceIntervalUnit.YEARLY;
            case "4":
                return RecurrenceIntervalUnit.DECADELY;
            default:
                throw new IllegalArgumentException("Invalid recurrence type");
        }
    }

    public TransactionType getTransactionType(String transactionType) {
        switch (transactionType) {
            case "Expense":
                return TransactionType.EXPENSE;
            case "Income":
                return TransactionType.INCOME;
            default:
                throw new IllegalArgumentException("Invalid transaction type");
        }
    }

    public long parseId(String id) {
        try {
            return Long.parseLong(id);
        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid ID");
        }
    }

    public int parseInt(String id) {
        try {
            return Integer.parseInt(id);
        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid number");
        }
    }

    public BigDecimal parseAmount(String amount) {
        try {
            return new BigDecimal(amount);
        }  catch (Exception e) {
            throw new IllegalArgumentException("Invalid amount");
        }
    }

    public boolean isValidNumber(String number) {
        return number.matches("^-?\\d*\\.?\\d*$");
    }

    public String getCurrencySymbol(CurrencyType currencyType) {
        switch (currencyType) {
            case USD:
                return "US$";
            case AUD:
                return "AU$";
            case CNY:
                return "CN¥";
            default:
                throw new IllegalArgumentException("Invalid currency type");
        }
    }

    public boolean isValidCardNumber(String cardNumber) {
        return cardNumber.matches("^(?:[0-9]{16}|[0-9]{19})$");
    }

   public LocalDate getEndDate(String week) {
    try {
        if (week == null || week.isEmpty()) {
            return LocalDate.now().with(DayOfWeek.SUNDAY);
        }

        int currentYear = LocalDate.now().getYear();
        String formattedWeek = week.startsWith("W") ? week.substring(1) : week; 
        int weekNumber = Integer.parseInt(formattedWeek);

        WeekFields weekFields = WeekFields.ISO;
        LocalDate startOfWeek = LocalDate
                .now()
                .withYear(currentYear)
                .with(weekFields.weekOfWeekBasedYear(), weekNumber)
                .with(weekFields.dayOfWeek(), 1); // Monday

        return startOfWeek.plusDays(6); // Sunday
    } catch (Exception e) {
        e.printStackTrace();
        return LocalDate.now().with(DayOfWeek.SUNDAY);
    }
    }




}
