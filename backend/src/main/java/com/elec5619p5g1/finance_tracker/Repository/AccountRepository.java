package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.Entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AccountRepository  extends JpaRepository<Account, Long> {
    public Optional<Account> findById(Long id);

//    @Query("SELECT Account a WHERE a.id = :id and a.owner.id = :ownerId")
    public Optional<Account> findByIdAndOwnerId(long id, long ownerId);
}
