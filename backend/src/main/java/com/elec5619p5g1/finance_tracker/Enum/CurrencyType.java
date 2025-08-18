package com.elec5619p5g1.finance_tracker.Enum;

public enum CurrencyType {
    AUD("Australia Dollars"),
    CNY("Chinese Yuan"),
    USD("United States Dollars");

    private String description;

    CurrencyType(String description) {
        this.description = description;
    }

    public String getDescription() {
        return description;
    }
}
