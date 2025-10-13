package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionLogVO;
import com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionSummary;
import com.elec5619p5g1.finance_tracker.Entity.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<TransactionLogVO> findByUserIdAndTransactionDateBetween(
            Long userId, LocalDate fromDate, LocalDate toDate, Sort sort);

    @Query("""
        select t from Transaction t
        where t.user.id = :userId
          and (:beginDate is null or t.transactionDate >= :beginDate)
          and (:endDate   is null or t.transactionDate <= :endDate)
          and (:accountId is null or t.account.id = :accountId)
        """)
    List<TransactionLogVO> transactionLog(
            @Param("userId") long userId,
            @Param("beginDate") LocalDate beginDate,
            @Param("endDate") LocalDate endDate,
            @Param("accountId") Integer accountId,
            Sort sort
    );

    @Query("""
        SELECT t.transactionDate AS date, SUM(t.amount) AS totalSpent
        FROM Transaction t
        WHERE t.ledger.id = :ledgerId
          AND t.type = com.elec5619p5g1.finance_tracker.Enum.TransactionType.EXPENSE
          AND t.transactionDate BETWEEN :startDate AND :endDate
        GROUP BY t.transactionDate
        ORDER BY t.transactionDate
        """)
    List<Object[]> findDailyExpensesByLedgerAndDateRange(
            @Param("ledgerId") Long ledgerId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );


    @Query("""
        SELECT new com.elec5619p5g1.finance_tracker.DTO.Transaction.TransactionSummary(
            t.category.name, SUM(t.amount)
        )
        FROM Transaction t
        WHERE t.user.id = :userId
          AND t.type = com.elec5619p5g1.finance_tracker.Enum.TransactionType.EXPENSE
          AND t.transactionDate BETWEEN :startDate AND :endDate
        GROUP BY t.category.name
        ORDER BY SUM(t.amount) DESC
    """)
      List<TransactionSummary> expenseSummaryByDateRange(
          @Param("userId") long userId,
          @Param("startDate") LocalDate startDate,
          @Param("endDate") LocalDate endDate
      );
    
}
