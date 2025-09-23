package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Ledgers.*;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.LedgerType;
import com.elec5619p5g1.finance_tracker.Exceptions.InvalidInvitedUserException;
import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;
import com.elec5619p5g1.finance_tracker.Services.LedgerService;
import com.elec5619p5g1.finance_tracker.Services.UserService;
import com.elec5619p5g1.finance_tracker.Utility.DataUtils;
import lombok.extern.slf4j.Slf4j;
import org.apache.coyote.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@RestController
@Slf4j
@RequestMapping("/api/ledger")
public class LedgerController {
    @Autowired
    private LedgerService ledgerService;

    @Autowired
    private UserService userService;

    @Autowired
    private DataUtils dataUtils;

    @GetMapping("/check-user-available")
    public ResponseEntity<?> checkUserAvailable(@RequestParam String email) {
        long userId = SecurityUtils.getCurrentUserId();
        Optional<User> requestedUser = userService.findByEmail(email);
        if (requestedUser.isPresent() && requestedUser.get().getId() != userId && !email.equals("admin@admin.com")) {
            CheckInvitingUserAvailabilityResponse response = new CheckInvitingUserAvailabilityResponse();
            response.setEmail(email);

            return ResponseEntity.ok().body(response);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/create")
    public ResponseEntity<?> createLedger(@RequestBody CreateLedgerRequest createLedgerRequest) {
        long userId = SecurityUtils.getCurrentUserId();
        try {
            if(ledgerService.ifUserOwnedLedgerWithNameExists(userId, createLedgerRequest.getName())) {
                CreateLedgerError error = new CreateLedgerError("name", "Duplicate names of ledgers owned by yourself. ");
                return ResponseEntity.badRequest().body(error);
            }

            CurrencyType currency;
            try {
                currency = dataUtils.getCurrencyType(createLedgerRequest.getCurrency());
            } catch (IllegalArgumentException e) {
                CreateLedgerError error = new CreateLedgerError("currency", "Invalid currency unit. ");
                return ResponseEntity.badRequest().body(error);
            }

            BigDecimal budget;
            try {
                if(createLedgerRequest.getBudget() == null) {
                    budget = BigDecimal.ZERO;
                } else if (!dataUtils.isValidNumber(createLedgerRequest.getBudget())) {
                    throw new IllegalArgumentException();
                } else {
                    budget = dataUtils.parseAmount(createLedgerRequest.getBudget());
                }
            } catch (Exception e) {
                CreateLedgerError error = new CreateLedgerError("budget", "Invalid budget value. ");
                return ResponseEntity.badRequest().body(error);
            }

            Ledger newLedger = ledgerService.createNewLedger(userId, createLedgerRequest.getName(), createLedgerRequest.getType());
            newLedger.setBudget(budget);
            newLedger.setDefaultCurrency(currency);
            newLedger = ledgerService.save(newLedger);

            if (newLedger.getLedgerType() == LedgerType.COLLAB) {
                try {
                    for (String email : createLedgerRequest.getInvitedUsers()) {
                        User invitedUser = userService.findByEmail(email).orElseThrow();
                        if (invitedUser.getId() == userId || email.equals("admin@admin.com")) {
                            throw new InvalidInvitedUserException();
                        }
                        ledgerService.createUserLedgerPermission(userId, invitedUser.getId(), newLedger.getId());
                    }
                } catch (Exception e) {
                    ledgerService.deleteLedger(newLedger.getId());
                    CreateLedgerError error = new CreateLedgerError("invitedUser", "Invalid users to be invited. ");
                    return ResponseEntity.badRequest().body(error);
                }
            }

            CreateLedgerResponse response = new CreateLedgerResponse(newLedger.getId(), newLedger.getName(), newLedger.getLedgerType().name(), newLedger.getOwner().getId());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Unexpected error when creating ledger for {} with request: {}", userId, createLedgerRequest);
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/create-context")
    public ResponseEntity<?> precreationContext() {
        long userId = SecurityUtils.getCurrentUserId();
        try {
            List<CurrencyType> userCurrencyList = userService.getUserCurrencies(userId);
            PreCreateLedgerContextDTO dto = new PreCreateLedgerContextDTO();
            for(CurrencyType currency : userCurrencyList) {
                dto.addInfo(currency.getShortCode(), currency.name());
            }

            return ResponseEntity.ok().body(dto);
        } catch (Exception e) {
            log.error("Unexpected error when creating ledger context");
            return ResponseEntity.internalServerError().build();
        }
    }
}
