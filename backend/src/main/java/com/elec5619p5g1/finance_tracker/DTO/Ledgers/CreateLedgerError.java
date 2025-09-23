package com.elec5619p5g1.finance_tracker.DTO.Ledgers;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateLedgerError {
    String field;
    String message;

    public CreateLedgerError(String field, String message) {
        this.field = field;
        this.message = message;
    }
}
