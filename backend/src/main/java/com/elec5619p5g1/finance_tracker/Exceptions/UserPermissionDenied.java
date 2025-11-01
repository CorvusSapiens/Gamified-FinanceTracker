package com.elec5619p5g1.finance_tracker.Exceptions;

public class UserPermissionDenied extends RuntimeException {
    public UserPermissionDenied(String message) {
        super(message);
    }
    public UserPermissionDenied(){};
}
