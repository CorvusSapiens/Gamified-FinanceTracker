package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogVO;
import com.elec5619p5g1.finance_tracker.Entity.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<TransactionLogVO> findByUserIdAndTransactionDateBetween(
            Long userId, LocalDate fromDate, LocalDate toDate, Sort sort);
}
