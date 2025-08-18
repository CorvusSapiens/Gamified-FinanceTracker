package com.elec5619p5g1.finance_tracker.Enum;

public enum RecurrenceType {
    DAILY("Daily"),
    WEEKLY("Weekly"),
    MONTLY("Monthly"),
    YEARLY("Yearly"),
    CUSTOM("Custom");

    private String description;

    RecurrenceType(String description) {
        this.description = description;
    }

    public String getDescription() {
        return description;
    }
}
