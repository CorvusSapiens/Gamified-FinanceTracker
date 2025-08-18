package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.Entity.TransactionTemplate;
import com.elec5619p5g1.finance_tracker.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TransactionTemplateRepository extends JpaRepository<TransactionTemplate, Long> {

    @Query("SELECT t FROM TransactionTemplate t WHERE t.isActive AND t.nextExecutionDate <= :date")
    List<TransactionTemplate> findTransactionTemplatesByExecutionDate(@Param("date") LocalDate date);

    List<TransactionTemplate> findByUserAndIsActiveTrue(User user);
}
