package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.Entity.UserGoodsPurchase;
import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Optional;

public interface UserGoodsPurchaseRepository extends CrudRepository<UserGoodsPurchase, Long> {
    public List<UserGoodsPurchase> findByUserId(Long userId);

    public Optional<UserGoodsPurchase> findByGoodsIdAndUserId(Long goodsId, Long userId);
}
