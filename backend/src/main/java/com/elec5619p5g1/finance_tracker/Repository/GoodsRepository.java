package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.Entity.Goods;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface GoodsRepository extends CrudRepository<Goods, Long> {
    boolean removeGoodsById(long goodsId);

    List<Goods> findAllByOrderByCreatedAtDesc();
    List<Goods> findAllByOrderByCreatedAtAsc();

}
