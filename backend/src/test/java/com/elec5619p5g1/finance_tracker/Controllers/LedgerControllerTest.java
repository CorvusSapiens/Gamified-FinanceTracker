package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Ledgers.CreateLedgerRequest;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.LedgerType;
import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;
import com.elec5619p5g1.finance_tracker.Services.LedgerService;
import com.elec5619p5g1.finance_tracker.Services.UserService;
import com.elec5619p5g1.finance_tracker.Utility.DataUtils;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.MockedStatic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(LedgerController.class)
@AutoConfigureMockMvc(addFilters = false)
class LedgerControllerTest {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private LedgerService ledgerService;

    @MockBean
    private UserService userService;

    @MockBean
    private DataUtils dataUtils;

    private User user;
    private Ledger ledger;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setId(1L);
        user.setUsername("testuser");

        ledger = new Ledger("Test Ledger", LedgerType.PERSONAL, user);
        ledger.setId(1L);
        ledger.setBalance(BigDecimal.valueOf(1000));
    }

    @Test
    void testCreateLedger_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("New Ledger");
            request.setCurrency("au");
            request.setType("personal");
            request.setBudget("500");

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "New Ledger")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("500")).thenReturn(true);
            when(dataUtils.parseAmount("500")).thenReturn(BigDecimal.valueOf(500));
            when(ledgerService.createNewLedger(anyLong(), anyString(), anyString())).thenReturn(ledger);
            when(ledgerService.save(any(Ledger.class))).thenReturn(ledger);

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.name").value("Test Ledger"));
        }
    }

    @Test
    void testGetLedgersList() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<Ledger> ownedLedgers = new ArrayList<>();
            ownedLedgers.add(ledger);
            List<Ledger> collaboratedLedgers = new ArrayList<>();

            when(userService.getUserOwnedLedgers(1L)).thenReturn(ownedLedgers);
            when(userService.getUserCollaboratedEditableLedgers(1L)).thenReturn(collaboratedLedgers);
            when(userService.getUserCollaboratedReadableLedgers(1L)).thenReturn(collaboratedLedgers);
            when(userService.getUserName(1L)).thenReturn("testuser");
            when(ledgerService.getActiveCollaboratedUsers(1L)).thenReturn(new ArrayList<>());
            when(dataUtils.getCurrencySymbol(CurrencyType.AUD)).thenReturn("AU$");

            mvc.perform(get("/api/ledger/"))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testToggleActivation_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.findById(1L)).thenReturn(Optional.of(ledger));
            when(ledgerService.setActive(1L, false)).thenReturn(false);

            mvc.perform(put("/api/ledger/toggleActivation")
                    .param("ledgerId", "1"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$").value(false));
        }
    }

    @Test
    void testCheckUserAvailable_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            User requestedUser = new User();
            requestedUser.setId(2L);
            requestedUser.setEmail("other@test.com");

            when(userService.findByEmail("other@test.com")).thenReturn(Optional.of(requestedUser));

            mvc.perform(get("/api/ledger/check-user-available")
                    .param("email", "other@test.com"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.email").value("other@test.com"));
        }
    }

    @Test
    void testCheckUserAvailable_NotFound() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(userService.findByEmail("notfound@test.com")).thenReturn(Optional.empty());

            mvc.perform(get("/api/ledger/check-user-available")
                    .param("email", "notfound@test.com"))
                    .andExpect(status().isNotFound());
        }
    }

    @Test
    void testPrecreationContext() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<CurrencyType> currencies = new ArrayList<>();
            currencies.add(CurrencyType.AUD);
            currencies.add(CurrencyType.USD);

            when(userService.getUserCurrencies(1L)).thenReturn(currencies);

            mvc.perform(get("/api/ledger/create-context"))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testGetInvitations() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission> invitations = new ArrayList<>();
            com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission permission = new com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission();
            permission.setId(1L);
            User inviter = new User();
            inviter.setUsername("inviter");
            permission.setInvitedBy(inviter);
            permission.setLedger(ledger);
            permission.setInvitedAt(java.time.LocalDateTime.now());
            permission.setPermissionType(com.elec5619p5g1.finance_tracker.Enum.LedgerPermissionType.EDITABLE);
            permission.setInvitationStatus(com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus.PENDING);
            invitations.add(permission);

            when(ledgerService.getUserReceivedLedgerPermissions(1L)).thenReturn(invitations);

            mvc.perform(get("/api/ledger/invitations"))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testGetUnrespondedInvitationBadge() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission> invitations = new ArrayList<>();
            invitations.add(new com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission());

            when(ledgerService.getUserReceivedLedgerPermissionsWithStatus(eq(1L), any(com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus.class)))
                    .thenReturn(invitations);

            mvc.perform(get("/api/ledger/invitation-badge"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$").value(1));
        }
    }

    @Test
    void testRespondToInvitation_Accept() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.setInvitationStatus(1L, 1L, true))
                    .thenReturn(com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus.ACTIVE);

            mvc.perform(put("/api/ledger/respond-to-invitations")
                    .param("invitationId", "1")
                    .param("isAccept", "true"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$").value("ACCEPTED"));
        }
    }

    @Test
    void testGetLedgerCollaborators_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem> collaborators = new ArrayList<>();
            collaborators.add(new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem(
                    "avatar", "user", "EDITABLE", "ACTIVE", false));

            when(ledgerService.getAllCollaborators(1L, 1L)).thenReturn(collaborators);

            mvc.perform(get("/api/ledger/1/collaborators"))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testGetLedgerCollaboratorsByEmail_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.checkEmailToInviteForLedgerAvailable("test@test.com", 1L, 1L))
                    .thenReturn("test@test.com");

            mvc.perform(get("/api/ledger/1/collaborators/test@test.com"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$").value("test@test.com"));
        }
    }

    @Test
    void testInviteCollaborators_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<String> emails = new ArrayList<>();
            emails.add("user@test.com");

            when(ledgerService.inviteUsersForExistingLedger(1L, 1L, emails)).thenReturn(true);

            mvc.perform(post("/api/ledger/1/collaborators")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(emails)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$").value(true));
        }
    }

    @Test
    void testCreateLedger_DuplicateName() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("Existing Ledger");
            request.setCurrency("au");
            request.setType("personal");

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "Existing Ledger")).thenReturn(true);

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateLedger_InvalidCurrency() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("New Ledger");
            request.setCurrency("invalid");
            request.setType("personal");

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "New Ledger")).thenReturn(false);
            when(dataUtils.getCurrencyType("invalid")).thenThrow(new IllegalArgumentException());

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateLedger_InvalidBudget() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("New Ledger");
            request.setCurrency("au");
            request.setType("personal");
            request.setBudget("invalid");

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "New Ledger")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("invalid")).thenReturn(false);

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateLedger_WithCollabInvitations() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("Collab Ledger");
            request.setCurrency("au");
            request.setType("collab");
            request.setBudget("500");
            String[] invitedUsers = new String[]{"user2@test.com"};
            request.setInvitedUsers(invitedUsers);

            Ledger collabLedger = new Ledger("Collab Ledger", LedgerType.COLLAB, user);
            collabLedger.setId(2L);

            User invitedUser = new User();
            invitedUser.setId(2L);
            invitedUser.setEmail("user2@test.com");

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "Collab Ledger")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("500")).thenReturn(true);
            when(dataUtils.parseAmount("500")).thenReturn(BigDecimal.valueOf(500));
            when(ledgerService.createNewLedger(anyLong(), anyString(), eq("collab"))).thenReturn(collabLedger);
            when(ledgerService.save(any(Ledger.class))).thenReturn(collabLedger);
            when(userService.findByEmail("user2@test.com")).thenReturn(Optional.of(invitedUser));
            when(ledgerService.createUserLedgerPermission(anyLong(), anyLong(), anyLong()))
                    .thenReturn(new com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission());

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testCreateLedger_CollabWithInvalidInvitedUser() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("Collab Ledger");
            request.setCurrency("au");
            request.setType("collab");
            request.setBudget("500");
            String[] invitedUsers = new String[]{"invalid@test.com"};
            request.setInvitedUsers(invitedUsers);

            Ledger collabLedger = new Ledger("Collab Ledger", LedgerType.COLLAB, user);
            collabLedger.setId(2L);

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "Collab Ledger")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("500")).thenReturn(true);
            when(dataUtils.parseAmount("500")).thenReturn(BigDecimal.valueOf(500));
            when(ledgerService.createNewLedger(anyLong(), anyString(), eq("collab"))).thenReturn(collabLedger);
            when(ledgerService.save(any(Ledger.class))).thenReturn(collabLedger);
            when(userService.findByEmail("invalid@test.com")).thenReturn(Optional.empty());
            doNothing().when(ledgerService).deleteLedger(2L);

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testToggleActivation_Forbidden() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(2L);

            User otherUser = new User();
            otherUser.setId(99L);
            Ledger otherLedger = new Ledger("Other Ledger", LedgerType.PERSONAL, otherUser);
            otherLedger.setId(1L);

            when(ledgerService.findById(1L)).thenReturn(Optional.of(otherLedger));

            mvc.perform(put("/api/ledger/toggleActivation")
                    .param("ledgerId", "1"))
                    .andExpect(status().isForbidden());
        }
    }

    @Test
    void testRespondToInvitation_Reject() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.setInvitationStatus(1L, 1L, false))
                    .thenReturn(com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus.DECLINE);

            mvc.perform(put("/api/ledger/respond-to-invitations")
                    .param("invitationId", "1")
                    .param("isAccept", "false"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$").value("DECLINE"));
        }
    }

    @Test
    void testRespondToInvitation_IllegalArgumentException() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.setInvitationStatus(1L, 1L, true))
                    .thenThrow(new IllegalArgumentException("Invalid invitation"));

            mvc.perform(put("/api/ledger/respond-to-invitations")
                    .param("invitationId", "1")
                    .param("isAccept", "true"))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testGetLedgerCollaboratorsByEmail_InvalidInvitedUserException() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.checkEmailToInviteForLedgerAvailable("invalid@test.com", 1L, 1L))
                    .thenThrow(new com.elec5619p5g1.finance_tracker.Exceptions.InvalidInvitedUserException());

            mvc.perform(get("/api/ledger/1/collaborators/invalid@test.com"))
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$").value("Invalid Invitation Email"));
        }
    }

    @Test
    void testGetLedgerCollaboratorsByEmail_UserPermissionDenied() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.checkEmailToInviteForLedgerAvailable("test@test.com", 1L, 1L))
                    .thenThrow(new com.elec5619p5g1.finance_tracker.Exceptions.UserPermissionDenied());

            mvc.perform(get("/api/ledger/1/collaborators/test@test.com"))
                    .andExpect(status().isForbidden());
        }
    }

    @Test
    void testInviteCollaborators_UserPermissionDenied() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<String> emails = new ArrayList<>();
            emails.add("user@test.com");

            when(ledgerService.inviteUsersForExistingLedger(1L, 1L, emails))
                    .thenThrow(new com.elec5619p5g1.finance_tracker.Exceptions.UserPermissionDenied());

            mvc.perform(post("/api/ledger/1/collaborators")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(emails)))
                    .andExpect(status().isForbidden());
        }
    }

    @Test
    void testUpdateInvitation_REVOKE() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest request = 
                new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest();
            request.setOperation("REVOKE");

            com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem item = 
                new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem("", "user", "EDITABLE", "REVOKED", false);

            when(ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "testuser", "REVOKE"))
                    .thenReturn(item);

            mvc.perform(post("/api/ledger/1/collaborators/testuser")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testUpdateInvitation_SET() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest request = 
                new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest();
            request.setOperation("SET");
            request.setPermission(0); // 0 = READONLY, 1 = EDITABLE

            com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem item = 
                new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem("", "user", "READABLE", "ACTIVE", false);

            when(ledgerService.alterLedgerCollaborationPermission(1L, 1L, "testuser", 0))
                    .thenReturn(item);

            mvc.perform(post("/api/ledger/1/collaborators/testuser")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testUpdateInvitation_RETRY() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest request = 
                new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest();
            request.setOperation("RETRY");

            com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem item = 
                new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem("", "user", "EDITABLE", "PENDING", false);

            when(ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "testuser", "RETRY"))
                    .thenReturn(item);

            mvc.perform(post("/api/ledger/1/collaborators/testuser")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testUpdateInvitation_InvalidOperation() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest request = 
                new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest();
            request.setOperation("INVALID");

            mvc.perform(post("/api/ledger/1/collaborators/testuser")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testUpdateInvitation_InvalidCollaborationEntry() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest request = 
                new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest();
            request.setOperation("REVOKE");

            when(ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "testuser", "REVOKE"))
                    .thenThrow(new com.elec5619p5g1.finance_tracker.Exceptions.InvalidInvitedUserException());

            mvc.perform(post("/api/ledger/1/collaborators/testuser")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$").value("Invalid Collaboration Entry"));
        }
    }

    @Test
    void testInviteCollaborators_InvalidInvitedUserException() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<String> emails = new ArrayList<>();
            emails.add("invalid@test.com");

            when(ledgerService.inviteUsersForExistingLedger(1L, 1L, emails))
                    .thenThrow(new com.elec5619p5g1.finance_tracker.Exceptions.InvalidInvitedUserException());

            mvc.perform(post("/api/ledger/1/collaborators")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(emails)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testInviteCollaborators_NoSuchElementException() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<String> emails = new ArrayList<>();
            emails.add("user@test.com");

            when(ledgerService.inviteUsersForExistingLedger(1L, 1L, emails))
                    .thenThrow(new java.util.NoSuchElementException());

            mvc.perform(post("/api/ledger/1/collaborators")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(emails)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testGetLedgerCollaborators_NoSuchElementException() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.getAllCollaborators(1L, 1L))
                    .thenThrow(new java.util.NoSuchElementException());

            mvc.perform(get("/api/ledger/1/collaborators"))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testGetLedgerCollaboratorsByEmail_NoSuchElementException() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.checkEmailToInviteForLedgerAvailable("test@test.com", 1L, 1L))
                    .thenThrow(new java.util.NoSuchElementException());

            mvc.perform(get("/api/ledger/1/collaborators/test@test.com"))
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$").value("Ledger not found"));
        }
    }

    @Test
    void testCreateLedger_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("New Ledger");
            request.setCurrency("au");
            request.setType("personal");

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "New Ledger")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenThrow(new RuntimeException("Unexpected error"));

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testGetLedgersList_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(userService.getUserOwnedLedgers(1L)).thenThrow(new RuntimeException("Database error"));

            mvc.perform(get("/api/ledger/"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testCheckUserAvailable_SelfEmail() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(userService.findByEmail("self@test.com")).thenReturn(Optional.of(user));

            mvc.perform(get("/api/ledger/check-user-available")
                    .param("email", "self@test.com"))
                    .andExpect(status().isNotFound());
        }
    }

    @Test
    void testCheckUserAvailable_AdminEmail() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            User adminUser = new User();
            adminUser.setId(999L);
            adminUser.setEmail("admin@admin.com");

            when(userService.findByEmail("admin@admin.com")).thenReturn(Optional.of(adminUser));

            mvc.perform(get("/api/ledger/check-user-available")
                    .param("email", "admin@admin.com"))
                    .andExpect(status().isNotFound());
        }
    }

    @Test
    void testCreateLedger_BudgetNull() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("New Ledger");
            request.setCurrency("au");
            request.setType("personal");
            request.setBudget(null);

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "New Ledger")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(ledgerService.createNewLedger(anyLong(), anyString(), anyString())).thenReturn(ledger);
            when(ledgerService.save(any(Ledger.class))).thenReturn(ledger);

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testCreateLedger_CollabWithSelfInvitation() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("Collab Ledger");
            request.setCurrency("au");
            request.setType("collab");
            request.setBudget("500");
            String[] invitedUsers = new String[]{"self@test.com"};
            request.setInvitedUsers(invitedUsers);

            Ledger collabLedger = new Ledger("Collab Ledger", LedgerType.COLLAB, user);
            collabLedger.setId(2L);
            user.setEmail("self@test.com");

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "Collab Ledger")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("500")).thenReturn(true);
            when(dataUtils.parseAmount("500")).thenReturn(BigDecimal.valueOf(500));
            when(ledgerService.createNewLedger(anyLong(), anyString(), eq("collab"))).thenReturn(collabLedger);
            when(ledgerService.save(any(Ledger.class))).thenReturn(collabLedger);
            when(userService.findByEmail("self@test.com")).thenReturn(Optional.of(user));
            doNothing().when(ledgerService).deleteLedger(2L);

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateLedger_CollabWithAdminInvitation() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("Collab Ledger");
            request.setCurrency("au");
            request.setType("collab");
            request.setBudget("500");
            String[] invitedUsers = new String[]{"admin@admin.com"};
            request.setInvitedUsers(invitedUsers);

            Ledger collabLedger = new Ledger("Collab Ledger", LedgerType.COLLAB, user);
            collabLedger.setId(2L);

            User adminUser = new User();
            adminUser.setId(999L);
            adminUser.setEmail("admin@admin.com");

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "Collab Ledger")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("500")).thenReturn(true);
            when(dataUtils.parseAmount("500")).thenReturn(BigDecimal.valueOf(500));
            when(ledgerService.createNewLedger(anyLong(), anyString(), eq("collab"))).thenReturn(collabLedger);
            when(ledgerService.save(any(Ledger.class))).thenReturn(collabLedger);
            when(userService.findByEmail("admin@admin.com")).thenReturn(Optional.of(adminUser));
            doNothing().when(ledgerService).deleteLedger(2L);

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testCreateLedger_CollabWithEmptyInvitations() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            CreateLedgerRequest request = new CreateLedgerRequest();
            request.setName("Collab Ledger");
            request.setCurrency("au");
            request.setType("collab");
            request.setBudget("500");
            request.setInvitedUsers(new String[]{});

            Ledger collabLedger = new Ledger("Collab Ledger", LedgerType.COLLAB, user);
            collabLedger.setId(2L);

            when(ledgerService.ifUserOwnedLedgerWithNameExists(1L, "Collab Ledger")).thenReturn(false);
            when(dataUtils.getCurrencyType("au")).thenReturn(CurrencyType.AUD);
            when(dataUtils.isValidNumber("500")).thenReturn(true);
            when(dataUtils.parseAmount("500")).thenReturn(BigDecimal.valueOf(500));
            when(ledgerService.createNewLedger(anyLong(), anyString(), eq("collab"))).thenReturn(collabLedger);
            when(ledgerService.save(any(Ledger.class))).thenReturn(collabLedger);

            mvc.perform(post("/api/ledger/create")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testGetLedgersList_WithCollaboratedLedgers() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<Ledger> ownedLedgers = new ArrayList<>();
            List<Ledger> collaboratedEditableLedgers = new ArrayList<>();
            Ledger collabLedger = new Ledger("Collaborated Ledger", LedgerType.COLLAB, user);
            collabLedger.setId(2L);
            collabLedger.setBalance(BigDecimal.valueOf(2000));
            collaboratedEditableLedgers.add(collabLedger);

            List<Ledger> collaboratedReadableLedgers = new ArrayList<>();
            Ledger readableLedger = new Ledger("Readable Ledger", LedgerType.COLLAB, user);
            readableLedger.setId(3L);
            collaboratedReadableLedgers.add(readableLedger);

            when(userService.getUserOwnedLedgers(1L)).thenReturn(ownedLedgers);
            when(userService.getUserCollaboratedEditableLedgers(1L)).thenReturn(collaboratedEditableLedgers);
            when(userService.getUserCollaboratedReadableLedgers(1L)).thenReturn(collaboratedReadableLedgers);
            when(userService.getUserName(1L)).thenReturn("testuser");
            when(dataUtils.getCurrencySymbol(CurrencyType.AUD)).thenReturn("AU$");

            mvc.perform(get("/api/ledger/"))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testToggleActivation_NoSuchElementException() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.findById(1L)).thenReturn(Optional.empty());

            mvc.perform(put("/api/ledger/toggleActivation")
                    .param("ledgerId", "1"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testGetInvitations_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.getUserReceivedLedgerPermissions(1L))
                    .thenThrow(new RuntimeException("Database error"));

            mvc.perform(get("/api/ledger/invitations"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testGetUnrespondedInvitationBadge_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.getUserReceivedLedgerPermissionsWithStatus(eq(1L), any(com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus.class)))
                    .thenThrow(new RuntimeException("Database error"));

            mvc.perform(get("/api/ledger/invitation-badge"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testRespondToInvitation_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.setInvitationStatus(1L, 1L, true))
                    .thenThrow(new RuntimeException("Unexpected error"));

            mvc.perform(put("/api/ledger/respond-to-invitations")
                    .param("invitationId", "1")
                    .param("isAccept", "true"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testGetLedgerCollaborators_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.getAllCollaborators(1L, 1L))
                    .thenThrow(new RuntimeException("Unexpected error"));

            mvc.perform(get("/api/ledger/1/collaborators"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testGetLedgerCollaboratorsByEmail_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(ledgerService.checkEmailToInviteForLedgerAvailable("test@test.com", 1L, 1L))
                    .thenThrow(new RuntimeException("Unexpected error"));

            mvc.perform(get("/api/ledger/1/collaborators/test@test.com"))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testInviteCollaborators_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<String> emails = new ArrayList<>();
            emails.add("user@test.com");

            when(ledgerService.inviteUsersForExistingLedger(1L, 1L, emails))
                    .thenThrow(new RuntimeException("Unexpected error"));

            mvc.perform(post("/api/ledger/1/collaborators")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(emails)))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testUpdateInvitation_UserPermissionDenied() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest request = 
                new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest();
            request.setOperation("REVOKE");

            when(ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "testuser", "REVOKE"))
                    .thenThrow(new com.elec5619p5g1.finance_tracker.Exceptions.UserPermissionDenied());

            mvc.perform(post("/api/ledger/1/collaborators/testuser")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isForbidden());
        }
    }

    @Test
    void testUpdateInvitation_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest request = 
                new com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgerCollaboratorInvitationUpdateRequest();
            request.setOperation("REVOKE");

            when(ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "testuser", "REVOKE"))
                    .thenThrow(new RuntimeException("Unexpected error"));

            mvc.perform(post("/api/ledger/1/collaborators/testuser")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isInternalServerError());
        }
    }

    @Test
    void testPrecreationContext_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(userService.getUserCurrencies(1L)).thenThrow(new RuntimeException("Database error"));

            mvc.perform(get("/api/ledger/create-context"))
                    .andExpect(status().isInternalServerError());
        }
    }
}

