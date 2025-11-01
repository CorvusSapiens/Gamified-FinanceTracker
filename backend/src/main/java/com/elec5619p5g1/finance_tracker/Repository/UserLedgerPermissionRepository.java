package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserLedgerPermission;
import com.elec5619p5g1.finance_tracker.Enum.LedgerInvitationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.awt.print.Pageable;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserLedgerPermissionRepository extends JpaRepository<UserLedgerPermission, Long> {
    List<UserLedgerPermission> findByUserIdOrderByInvitedAtDesc(long id);
    List<UserLedgerPermission> findByInvitedById(long id);
    Optional<UserLedgerPermission> findById(long id);
    List<UserLedgerPermission> findByUserIdAndInvitationStatusOrderByInvitedAtDesc(long userId, LedgerInvitationStatus status);

    @Query("SELECT p FROM UserLedgerPermission p WHERE p.user.id = :userId AND p.ledger.id = :ledgerId")
    Optional<UserLedgerPermission> findByUserIdAndLedgerId(@Param("userId") long userId, @Param("ledgerId") long ledgerId);
}
