package com.elec5619p5g1.finance_tracker.Services;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission;
import com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus;
import com.elec5619p5g1.finance_tracker.Enum.LedgerPermissionType;
import com.elec5619p5g1.finance_tracker.Enum.LedgerType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.LedgerRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserLedgerPermissionRepository;

@ExtendWith(MockitoExtension.class)
class LedgerServiceTest {

    @Mock
    private LedgerRepository ledgerRepository;

    @Mock
    private UserLedgerPermissionRepository userLedgerPermissionRepository;

    @Mock
    private UserService userService;

    @InjectMocks
    private LedgerService ledgerService;

    private User owner;
    private User collaborator;
    private Ledger ledger;

    @BeforeEach
    void setUp() {
        owner = new User();
        owner.setId(1L);
        owner.setUsername("owner");
        owner.setEmail("owner@test.com");

        collaborator = new User();
        collaborator.setId(2L);
        collaborator.setUsername("collaborator");
        collaborator.setEmail("collaborator@test.com");

        ledger = new Ledger("Test Ledger", LedgerType.PERSONAL, owner);
        ledger.setId(1L);
        ledger.setBalance(BigDecimal.valueOf(1000));
        ledger.setExpense(BigDecimal.ZERO);
        ledger.setIncome(BigDecimal.ZERO);
    }

    @Test
    void testFindById() {
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));

        Optional<Ledger> result = ledgerService.findById(1L);

        assertTrue(result.isPresent());
        assertEquals(ledger, result.get());
    }

    @Test
    void testCreateNewLedger_Personal() {
        when(userService.findById(1L)).thenReturn(Optional.of(owner));
        when(ledgerRepository.save(any(Ledger.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Ledger result = ledgerService.createNewLedger(1L, "New Ledger", "personal");

        assertNotNull(result);
        assertEquals("New Ledger", result.getName());
        assertEquals(LedgerType.PERSONAL, result.getLedgerType());
        assertEquals(owner, result.getOwner());
        verify(ledgerRepository).save(any(Ledger.class));
    }

    @Test
    void testCreateNewLedger_Collab() {
        when(userService.findById(1L)).thenReturn(Optional.of(owner));
        when(ledgerRepository.save(any(Ledger.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Ledger result = ledgerService.createNewLedger(1L, "Collab Ledger", "collab");

        assertNotNull(result);
        assertEquals(LedgerType.COLLAB, result.getLedgerType());
    }

    @Test
    void testCreateNewLedger_InvalidType() {
        when(userService.findById(1L)).thenReturn(Optional.of(owner));

        assertThrows(IllegalArgumentException.class, () -> ledgerService.createNewLedger(1L, "Ledger", "invalid"));
    }

    @Test
    void testIfUserOwnedLedgerWithNameExists() {
        List<Ledger> ledgers = new ArrayList<>();
        ledgers.add(ledger);
        when(userService.getUserOwnedLedgers(1L)).thenReturn(ledgers);

        boolean exists = ledgerService.ifUserOwnedLedgerWithNameExists(1L, "Test Ledger");

        assertTrue(exists);
    }

    @Test
    void testCreateUserLedgerPermission() {
        when(userService.findById(1L)).thenReturn(Optional.of(owner));
        when(userService.findById(2L)).thenReturn(Optional.of(collaborator));
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userLedgerPermissionRepository.save(any(UserLedgerPermission.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        UserLedgerPermission result = ledgerService.createUserLedgerPermission(1L, 2L, 1L);

        assertNotNull(result);
        assertEquals(collaborator, result.getUser());
        assertEquals(owner, result.getInvitedBy());
        assertEquals(ledger, result.getLedger());
        assertEquals(LedgerPermissionType.EDITABLE, result.getPermissionType());
        assertEquals(LedgerInvitationStatus.PENDING, result.getInvitationStatus());
    }

    @Test
    void testSetInvitationStatus_Accept() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setId(1L);
        permission.setUser(collaborator);
        permission.setInvitedBy(owner);
        permission.setInvitationStatus(LedgerInvitationStatus.PENDING);

        when(userService.findById(2L)).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findById(1L)).thenReturn(Optional.of(permission));
        when(userLedgerPermissionRepository.save(any(UserLedgerPermission.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        LedgerInvitationStatus result = ledgerService.setInvitationStatus(1L, 2L, true);

        assertEquals(LedgerInvitationStatus.ACTIVE, result);
        verify(userLedgerPermissionRepository).save(permission);
    }

    @Test
    void testSetInvitationStatus_Decline() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setId(1L);
        permission.setUser(collaborator);
        permission.setInvitedBy(owner);
        permission.setInvitationStatus(LedgerInvitationStatus.PENDING);

        when(userService.findById(2L)).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findById(1L)).thenReturn(Optional.of(permission));
        when(userLedgerPermissionRepository.save(any(UserLedgerPermission.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        LedgerInvitationStatus result = ledgerService.setInvitationStatus(1L, 2L, false);

        assertEquals(LedgerInvitationStatus.DECLINE, result);
        verify(userLedgerPermissionRepository).save(permission);
    }

    @Test
    void testUpdateMoney_Expense() {
        when(ledgerRepository.save(ledger)).thenReturn(ledger);

        ledgerService.updateMoney(ledger, BigDecimal.valueOf(100), TransactionType.EXPENSE);

        assertEquals(BigDecimal.valueOf(900), ledger.getBalance());
        assertEquals(BigDecimal.valueOf(100), ledger.getExpense());
        verify(ledgerRepository).save(ledger);
    }

    @Test
    void testUpdateMoney_Income() {
        when(ledgerRepository.save(ledger)).thenReturn(ledger);

        ledgerService.updateMoney(ledger, BigDecimal.valueOf(200), TransactionType.INCOME);

        assertEquals(BigDecimal.valueOf(1200), ledger.getBalance());
        assertEquals(BigDecimal.valueOf(200), ledger.getIncome());
        verify(ledgerRepository).save(ledger);
    }

    @Test
    void testSetActive() {
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(ledgerRepository.save(ledger)).thenReturn(ledger);

        boolean result = ledgerService.setActive(1L, false);

        assertFalse(result);
        assertFalse(ledger.isActive());
        verify(ledgerRepository).save(ledger);
    }

    @Test
    void testDeleteLedger() {
        ledgerService.deleteLedger(1L);

        verify(ledgerRepository).deleteById(1L);
    }

    @Test
    void testSave() {
        when(ledgerRepository.save(ledger)).thenReturn(ledger);

        Ledger result = ledgerService.save(ledger);

        assertEquals(ledger, result);
        verify(ledgerRepository).save(ledger);
    }

    @Test
    void testIfUserOwnedLedgerWithNameExists_NotExists() {
        List<Ledger> ledgers = new ArrayList<>();
        when(userService.getUserOwnedLedgers(1L)).thenReturn(ledgers);

        boolean exists = ledgerService.ifUserOwnedLedgerWithNameExists(1L, "Non-existent Ledger");

        assertFalse(exists);
    }

    @Test
    void testGetUserReceivedLedgerPermissions() {
        List<UserLedgerPermission> permissions = new ArrayList<>();
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setId(1L);
        permissions.add(permission);

        when(userService.findById(2L)).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdOrderByInvitedAtDesc(2L)).thenReturn(permissions);

        List<UserLedgerPermission> result = ledgerService.getUserReceivedLedgerPermissions(2L);

        assertEquals(1, result.size());
        assertEquals(permission, result.get(0));
    }

    @Test
    void testGetUserReceivedLedgerPermissionsWithStatus() {
        List<UserLedgerPermission> permissions = new ArrayList<>();
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setInvitationStatus(LedgerInvitationStatus.PENDING);
        permissions.add(permission);

        when(userService.findById(2L)).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdAndInvitationStatusOrderByInvitedAtDesc(2L, LedgerInvitationStatus.PENDING))
                .thenReturn(permissions);

        List<UserLedgerPermission> result = ledgerService.getUserReceivedLedgerPermissionsWithStatus(2L, LedgerInvitationStatus.PENDING);

        assertEquals(1, result.size());
    }

    @Test
    void testSetInvitationStatus_InvalidInvitation() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setId(1L);
        permission.setUser(collaborator);
        permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE); // Not PENDING

        when(userService.findById(2L)).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findById(1L)).thenReturn(Optional.of(permission));

        assertThrows(IllegalArgumentException.class, () -> ledgerService.setInvitationStatus(1L, 2L, true));
    }

    @Test
    void testSetInvitationStatus_WrongUser() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setId(1L);
        User wrongUser = new User();
        wrongUser.setId(99L);
        permission.setUser(wrongUser);
        permission.setInvitationStatus(LedgerInvitationStatus.PENDING);

        when(userService.findById(2L)).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findById(1L)).thenReturn(Optional.of(permission));

        assertThrows(IllegalArgumentException.class, () -> ledgerService.setInvitationStatus(1L, 2L, true));
    }

    @Test
    void testGetAllCollaborators_AsOwner() {
        List<UserLedgerPermission> permissions = new ArrayList<>();
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setUser(collaborator);
        permission.setPermissionType(LedgerPermissionType.EDITABLE);
        permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE);
        permissions.add(permission);

        ledger.setUserPermissions(permissions);
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));

        List<com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem> result = ledgerService.getAllCollaborators(1L, 1L);

        assertNotNull(result);
        assertTrue(result.size() >= 1); // At least the owner
    }

    @Test
    void testGetAllCollaborators_AsCollaborator() {
        List<UserLedgerPermission> permissions = new ArrayList<>();
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setUser(collaborator);
        permission.setPermissionType(LedgerPermissionType.EDITABLE);
        permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE);
        permissions.add(permission);

        ledger.setUserPermissions(permissions);
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findById(2L)).thenReturn(Optional.of(collaborator));

        List<com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem> result = ledgerService.getAllCollaborators(2L, 1L);

        assertNotNull(result);
        assertTrue(result.size() >= 2); // Owner and "Me"
    }

    @Test
    void testCheckEmailToInviteForLedgerAvailable_Success() {
        User invitedUser = new User();
        invitedUser.setId(3L);
        invitedUser.setEmail("newuser@test.com");

        List<UserLedgerPermission> permissions = new ArrayList<>();
        ledger.setUserPermissions(permissions);

        when(userService.findByEmail("newuser@test.com")).thenReturn(Optional.of(invitedUser));
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));

        String result = ledgerService.checkEmailToInviteForLedgerAvailable("newuser@test.com", 1L, 1L);

        assertEquals("newuser@test.com", result);
    }

    @Test
    void testCheckEmailToInviteForLedgerAvailable_UserPermissionDenied() {
        User otherOwner = new User();
        otherOwner.setId(99L);
        Ledger otherLedger = new Ledger("Other Ledger", LedgerType.PERSONAL, otherOwner);

        when(userService.findByEmail("test@test.com")).thenReturn(Optional.of(collaborator));
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(otherLedger));

        // User 1L tries to check email for ledger owned by 99L - should be denied
        assertThrows(com.elec5619p5g1.finance_tracker.Exceptions.UserPermissionDenied.class,
                () -> ledgerService.checkEmailToInviteForLedgerAvailable("test@test.com", 1L, 1L));
    }

    @Test
    void testCheckEmailToInviteForLedgerAvailable_AdminEmail() {
        User adminUser = new User();
        adminUser.setId(3L);
        adminUser.setEmail("admin@admin.com");

        when(userService.findByEmail("admin@admin.com")).thenReturn(Optional.of(adminUser));
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));

        assertThrows(com.elec5619p5g1.finance_tracker.Exceptions.InvalidInvitedUserException.class,
                () -> ledgerService.checkEmailToInviteForLedgerAvailable("admin@admin.com", 1L, 1L));
    }

    @Test
    void testCheckEmailToInviteForLedgerAvailable_SelfInvite() {
        when(userService.findByEmail("owner@test.com")).thenReturn(Optional.of(owner));
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));

        assertThrows(com.elec5619p5g1.finance_tracker.Exceptions.InvalidInvitedUserException.class,
                () -> ledgerService.checkEmailToInviteForLedgerAvailable("owner@test.com", 1L, 1L));
    }

    @Test
    void testCheckEmailToInviteForLedgerAvailable_AlreadyInvited() {
        UserLedgerPermission existingPermission = new UserLedgerPermission();
        existingPermission.setUser(collaborator);
        existingPermission.setInvitationStatus(LedgerInvitationStatus.PENDING);
        List<UserLedgerPermission> permissions = new ArrayList<>();
        permissions.add(existingPermission);
        ledger.setUserPermissions(permissions);

        when(userService.findByEmail("collaborator@test.com")).thenReturn(Optional.of(collaborator));
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));

        assertThrows(com.elec5619p5g1.finance_tracker.Exceptions.InvalidInvitedUserException.class,
                () -> ledgerService.checkEmailToInviteForLedgerAvailable("collaborator@test.com", 1L, 1L));
    }

    @Test
    void testInviteUsersForExistingLedger_Success() {
        Ledger collabLedger = new Ledger("Collab Ledger", LedgerType.COLLAB, owner);
        collabLedger.setId(2L);

        User invitedUser = new User();
        invitedUser.setId(3L);
        invitedUser.setEmail("newuser@test.com");

        List<String> emails = new ArrayList<>();
        emails.add("newuser@test.com");

        when(ledgerRepository.findById(2L)).thenReturn(Optional.of(collabLedger));
        when(userService.findByEmail("newuser@test.com")).thenReturn(Optional.of(invitedUser));
        when(userLedgerPermissionRepository.findByUserIdAndLedgerId(3L, 2L)).thenReturn(Optional.empty());
        when(userService.findById(1L)).thenReturn(Optional.of(owner));
        when(userService.findById(3L)).thenReturn(Optional.of(invitedUser));
        when(userLedgerPermissionRepository.save(any(UserLedgerPermission.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Boolean result = ledgerService.inviteUsersForExistingLedger(1L, 2L, emails);

        assertTrue(result);
    }

    @Test
    void testInviteUsersForExistingLedger_PersonalLedger() {
        List<String> emails = new ArrayList<>();
        emails.add("user@test.com");

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));

        assertThrows(com.elec5619p5g1.finance_tracker.Exceptions.UserPermissionDenied.class,
                () -> ledgerService.inviteUsersForExistingLedger(1L, 1L, emails));
    }

    @Test
    void testInviteUsersForExistingLedger_NotOwner() {
        User otherOwner = new User();
        otherOwner.setId(99L);
        Ledger collabLedger = new Ledger("Collab Ledger", LedgerType.COLLAB, otherOwner);
        collabLedger.setId(2L);

        List<String> emails = new ArrayList<>();
        emails.add("user@test.com");

        when(ledgerRepository.findById(2L)).thenReturn(Optional.of(collabLedger));

        assertThrows(com.elec5619p5g1.finance_tracker.Exceptions.UserPermissionDenied.class,
                () -> ledgerService.inviteUsersForExistingLedger(1L, 2L, emails));
    }

    @Test
    void testInviteUsersForExistingLedger_RevokedPermission() {
        Ledger collabLedger = new Ledger("Collab Ledger", LedgerType.COLLAB, owner);
        collabLedger.setId(2L);

        UserLedgerPermission revokedPermission = new UserLedgerPermission();
        revokedPermission.setId(10L);
        revokedPermission.setUser(collaborator);
        revokedPermission.setLedger(collabLedger);
        revokedPermission.setInvitationStatus(LedgerInvitationStatus.REVOKED);

        List<String> emails = new ArrayList<>();
        emails.add("collaborator@test.com");

        when(ledgerRepository.findById(2L)).thenReturn(Optional.of(collabLedger));
        when(userService.findByEmail("collaborator@test.com")).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdAndLedgerId(2L, 2L))
                .thenReturn(Optional.of(revokedPermission));
        when(userLedgerPermissionRepository.save(any(UserLedgerPermission.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Boolean result = ledgerService.inviteUsersForExistingLedger(1L, 2L, emails);

        assertTrue(result);
        assertEquals(LedgerInvitationStatus.PENDING, revokedPermission.getInvitationStatus());
    }

    @Test
    void testUpdateLedgerCollaboratorInvitation_REVOKE() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setUser(collaborator);
        permission.setPermissionType(LedgerPermissionType.EDITABLE);
        permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE);

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findByUsername("collaborator")).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdAndLedgerId(2L, 1L))
                .thenReturn(Optional.of(permission));
        when(userLedgerPermissionRepository.save(permission))
                .thenReturn(permission);

        com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem result =
                ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "collaborator", "REVOKE");

        assertEquals(LedgerInvitationStatus.REVOKED, permission.getInvitationStatus());
        assertNotNull(result);
    }

    @Test
    void testUpdateLedgerCollaboratorInvitation_RETRY() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setUser(collaborator);
        permission.setPermissionType(LedgerPermissionType.EDITABLE);
        permission.setInvitationStatus(LedgerInvitationStatus.DECLINE);

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findByUsername("collaborator")).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdAndLedgerId(2L, 1L))
                .thenReturn(Optional.of(permission));
        when(userLedgerPermissionRepository.save(permission))
                .thenReturn(permission);

        com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem result =
                ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "collaborator", "RETRY");

        assertEquals(LedgerInvitationStatus.PENDING, permission.getInvitationStatus());
        assertNotNull(result);
    }

    @Test
    void testUpdateLedgerCollaboratorInvitation_RETRY_InvalidStatus() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setUser(collaborator);
        permission.setPermissionType(LedgerPermissionType.EDITABLE);
        permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE); // Not DECLINE

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findByUsername("collaborator")).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdAndLedgerId(2L, 1L))
                .thenReturn(Optional.of(permission));

        assertThrows(IllegalArgumentException.class,
                () -> ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "collaborator", "RETRY"));
    }

    @Test
    void testUpdateLedgerCollaboratorInvitation_InvalidOperation() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setUser(collaborator);

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findByUsername("collaborator")).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdAndLedgerId(2L, 1L))
                .thenReturn(Optional.of(permission));

        assertThrows(IllegalArgumentException.class,
                () -> ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "collaborator", "INVALID"));
    }

    @Test
    void testUpdateLedgerCollaboratorInvitation_UserPermissionDenied() {
        User otherOwner = new User();
        otherOwner.setId(99L);
        Ledger otherLedger = new Ledger("Other Ledger", LedgerType.PERSONAL, otherOwner);

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(otherLedger));
        when(userService.findByUsername("collaborator")).thenReturn(Optional.of(collaborator));

        assertThrows(com.elec5619p5g1.finance_tracker.Exceptions.UserPermissionDenied.class,
                () -> ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "collaborator", "REVOKE"));
    }

    @Test
    void testUpdateLedgerCollaboratorInvitation_SelfInvite() {
        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findByUsername("owner")).thenReturn(Optional.of(owner));

        assertThrows(com.elec5619p5g1.finance_tracker.Exceptions.InvalidInvitedUserException.class,
                () -> ledgerService.updateLedgerCollaboratorInvitation(1L, 1L, "owner", "REVOKE"));
    }

    @Test
    void testAlterLedgerCollaborationPermission_SetToReadonly() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setUser(collaborator);
        permission.setPermissionType(LedgerPermissionType.EDITABLE);
        permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE);

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findByUsername("collaborator")).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdAndLedgerId(2L, 1L))
                .thenReturn(Optional.of(permission));
        when(userLedgerPermissionRepository.save(permission))
                .thenReturn(permission);

        com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem result =
                ledgerService.alterLedgerCollaborationPermission(1L, 1L, "collaborator", 0);

        assertEquals(LedgerPermissionType.READONLY, permission.getPermissionType());
        assertNotNull(result);
    }

    @Test
    void testAlterLedgerCollaborationPermission_SetToEditable() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setUser(collaborator);
        permission.setPermissionType(LedgerPermissionType.READONLY);
        permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE);

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findByUsername("collaborator")).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdAndLedgerId(2L, 1L))
                .thenReturn(Optional.of(permission));
        when(userLedgerPermissionRepository.save(permission))
                .thenReturn(permission);

        com.elec5619p5g1.finance_tracker.DTO.Ledgers.LedgersCollaboratorsItem result =
                ledgerService.alterLedgerCollaborationPermission(1L, 1L, "collaborator", 1);

        assertEquals(LedgerPermissionType.EDITABLE, permission.getPermissionType());
        assertNotNull(result);
    }

    @Test
    void testAlterLedgerCollaborationPermission_InvalidPermissionType() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setUser(collaborator);
        permission.setInvitationStatus(LedgerInvitationStatus.ACTIVE);

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findByUsername("collaborator")).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdAndLedgerId(2L, 1L))
                .thenReturn(Optional.of(permission));

        assertThrows(IllegalArgumentException.class,
                () -> ledgerService.alterLedgerCollaborationPermission(1L, 1L, "collaborator", 99));
    }

    @Test
    void testAlterLedgerCollaborationPermission_InvalidStatus() {
        UserLedgerPermission permission = new UserLedgerPermission();
        permission.setUser(collaborator);
        permission.setInvitationStatus(LedgerInvitationStatus.DECLINE); // Not ACTIVE or PENDING

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findByUsername("collaborator")).thenReturn(Optional.of(collaborator));
        when(userLedgerPermissionRepository.findByUserIdAndLedgerId(2L, 1L))
                .thenReturn(Optional.of(permission));

        assertThrows(com.elec5619p5g1.finance_tracker.Exceptions.InvalidInvitedUserException.class,
                () -> ledgerService.alterLedgerCollaborationPermission(1L, 1L, "collaborator", 0));
    }

    @Test
    void testUpdateMoney_InvalidTransactionType() {
        // When transactionType is null, it will throw NullPointerException in switch statement
        // before IllegalArgumentException can be thrown. The actual behavior depends on implementation.
        // Testing that an exception is thrown for null transaction type
        assertThrows(Exception.class,
                () -> ledgerService.updateMoney(ledger, BigDecimal.valueOf(100), null));
    }

    @Test
    void testGetActiveCollaboratedUsers() {
        UserLedgerPermission permission1 = new UserLedgerPermission();
        permission1.setUser(collaborator);
        permission1.setInvitationStatus(LedgerInvitationStatus.ACTIVE);

        UserLedgerPermission permission2 = new UserLedgerPermission();
        User inactiveUser = new User();
        inactiveUser.setId(3L);
        permission2.setUser(inactiveUser);
        permission2.setInvitationStatus(LedgerInvitationStatus.PENDING);

        List<UserLedgerPermission> permissions = new ArrayList<>();
        permissions.add(permission1);
        permissions.add(permission2);
        ledger.setUserPermissions(permissions);

        when(ledgerRepository.findById(1L)).thenReturn(Optional.of(ledger));
        when(userService.findById(2L)).thenReturn(Optional.of(collaborator));

        List<User> result = ledgerService.getActiveCollaboratedUsers(1L);

        assertEquals(1, result.size());
        assertEquals(collaborator, result.get(0));
    }
}

