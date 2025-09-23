package com.elec5619p5g1.finance_tracker.Exceptions;

public class DuplicateLedgerNameException extends RuntimeException {
    public DuplicateLedgerNameException(String message) {
        super(message);
    }
}
