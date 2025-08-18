package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.Entity.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TransactionRepository extends CrudRepository<Transaction, Long> {

}
