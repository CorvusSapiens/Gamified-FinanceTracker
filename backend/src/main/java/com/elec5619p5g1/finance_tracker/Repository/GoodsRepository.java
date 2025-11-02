package com.elec5619p5g1.finance_tracker.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

import com.elec5619p5g1.finance_tracker.Entity.Goods;

public interface GoodsRepository extends CrudRepository<Goods, Long> {
    boolean removeGoodsById(long goodsId);

    List<Goods> findAllByOrderByCreatedAtDesc();
    List<Goods> findAllByOrderByCreatedAtAsc();

    @Query("SELECT g FROM Goods g WHERE g.theme IS NULL ORDER BY g.createdAt ASC")
    List<Goods> findNonThemeGoodsOrderByCreatedAtAsc();
}
