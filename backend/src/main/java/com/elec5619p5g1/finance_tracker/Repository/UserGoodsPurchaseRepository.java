package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.Entity.Theme;
import com.elec5619p5g1.finance_tracker.Entity.UserGoodsPurchase;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UserGoodsPurchaseRepository extends CrudRepository<UserGoodsPurchase, Long> {
    public List<UserGoodsPurchase> findByUserId(Long userId);

    public Optional<UserGoodsPurchase> findByGoodsIdAndUserId(Long goodsId, Long userId);

    // 查询用户拥有的主题
    @Query("""
        select up
        from UserGoodsPurchase up
        where up.user.id = :userId
          and exists (
              select 1
              from Theme t
              where t.id = up.goods.id
          )
        order by up.id desc
    """)
    List<UserGoodsPurchase> findThemePurchasesByUserId(Long userId);
}
