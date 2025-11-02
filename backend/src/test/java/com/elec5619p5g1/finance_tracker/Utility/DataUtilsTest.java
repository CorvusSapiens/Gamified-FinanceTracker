package com.elec5619p5g1.finance_tracker.Utility;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.RecurrenceIntervalUnit;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;

class DataUtilsTest {

    private DataUtils dataUtils;

    @BeforeEach
    void setUp() {
        dataUtils = new DataUtils();
    }

    @Test
    void testGetCurrencyType_USD() {
        assertEquals(CurrencyType.USD, dataUtils.getCurrencyType("us"));
    }

    @Test
    void testGetCurrencyType_AUD() {
        assertEquals(CurrencyType.AUD, dataUtils.getCurrencyType("au"));
    }

    @Test
    void testGetCurrencyType_CNY() {
        assertEquals(CurrencyType.CNY, dataUtils.getCurrencyType("cn"));
    }

    @Test
    void testGetCurrencyType_Invalid() {
        assertThrows(IllegalArgumentException.class, () -> dataUtils.getCurrencyType("invalid"));
    }

    @Test
    void testGetRecurrenceType_DAILY() {
        assertEquals(RecurrenceIntervalUnit.DAILY, dataUtils.getRecurrenceType("0"));
    }

    @Test
    void testGetRecurrenceType_WEEKLY() {
        assertEquals(RecurrenceIntervalUnit.WEEKLY, dataUtils.getRecurrenceType("1"));
    }

    @Test
    void testGetRecurrenceType_MONTHLY() {
        assertEquals(RecurrenceIntervalUnit.MONTHLY, dataUtils.getRecurrenceType("2"));
    }

    @Test
    void testGetRecurrenceType_YEARLY() {
        assertEquals(RecurrenceIntervalUnit.YEARLY, dataUtils.getRecurrenceType("3"));
    }

    @Test
    void testGetRecurrenceType_DECADELY() {
        assertEquals(RecurrenceIntervalUnit.DECADELY, dataUtils.getRecurrenceType("4"));
    }

    @Test
    void testGetRecurrenceType_Invalid() {
        assertThrows(IllegalArgumentException.class, () -> dataUtils.getRecurrenceType("5"));
    }

    @Test
    void testGetTransactionType_Expense() {
        assertEquals(TransactionType.EXPENSE, dataUtils.getTransactionType("Expense"));
    }

    @Test
    void testGetTransactionType_Income() {
        assertEquals(TransactionType.INCOME, dataUtils.getTransactionType("Income"));
    }

    @Test
    void testGetTransactionType_Invalid() {
        assertThrows(IllegalArgumentException.class, () -> dataUtils.getTransactionType("Invalid"));
    }

    @Test
    void testParseId_Valid() {
        assertEquals(123L, dataUtils.parseId("123"));
    }

    @Test
    void testParseId_Invalid() {
        assertThrows(IllegalArgumentException.class, () -> dataUtils.parseId("abc"));
    }

    @Test
    void testParseInt_Valid() {
        assertEquals(456, dataUtils.parseInt("456"));
    }

    @Test
    void testParseInt_Invalid() {
        assertThrows(IllegalArgumentException.class, () -> dataUtils.parseInt("xyz"));
    }

    @Test
    void testParseAmount_Valid() {
        assertEquals(new BigDecimal("100.50"), dataUtils.parseAmount("100.50"));
    }

    @Test
    void testParseAmount_Invalid() {
        assertThrows(IllegalArgumentException.class, () -> dataUtils.parseAmount("invalid"));
    }

    @Test
    void testIsValidNumber_ValidInteger() {
        assertTrue(dataUtils.isValidNumber("123"));
    }

    @Test
    void testIsValidNumber_ValidDecimal() {
        assertTrue(dataUtils.isValidNumber("123.45"));
    }

    @Test
    void testIsValidNumber_Negative() {
        assertTrue(dataUtils.isValidNumber("-123.45"));
    }

    @Test
    void testIsValidNumber_Invalid() {
        assertFalse(dataUtils.isValidNumber("abc"));
    }

    @Test
    void testGetCurrencySymbol_USD() {
        assertEquals("US$", dataUtils.getCurrencySymbol(CurrencyType.USD));
    }

    @Test
    void testGetCurrencySymbol_AUD() {
        assertEquals("AU$", dataUtils.getCurrencySymbol(CurrencyType.AUD));
    }

    @Test
    void testGetCurrencySymbol_CNY() {
        assertEquals("CN¥", dataUtils.getCurrencySymbol(CurrencyType.CNY));
    }

    @Test
    void testIsValidCardNumber_16Digits() {
        assertTrue(dataUtils.isValidCardNumber("1234567890123456"));
    }

    @Test
    void testIsValidCardNumber_19Digits() {
        assertTrue(dataUtils.isValidCardNumber("1234567890123456789"));
    }

    @Test
    void testIsValidCardNumber_Invalid() {
        assertFalse(dataUtils.isValidCardNumber("12345"));
    }

    @Test
    void testGetEndDate_NullWeek() {
        LocalDate result = dataUtils.getEndDate(null);
        assertNotNull(result);
    }

    @Test
    void testGetEndDate_EmptyWeek() {
        LocalDate result = dataUtils.getEndDate("");
        assertNotNull(result);
    }

    @Test
    void testGetEndDate_ValidWeek() {
        LocalDate result = dataUtils.getEndDate("W1");
        assertNotNull(result);
    }
}

