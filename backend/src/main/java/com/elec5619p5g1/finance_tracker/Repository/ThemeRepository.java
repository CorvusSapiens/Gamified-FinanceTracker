package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.Entity.Theme;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ThemeRepository extends JpaRepository<Theme, Long> {

//    /** 查用户拥有的所有主题（Theme 的主键就是 product_id） */
//    @Query("""
//        select t
//        from Theme t
//        join UserGoodsPurchase up on up.goods.id = t.id
//        where up.user.id = :userId
//    """)
//    List<Theme> findAllOwnedByUserId(@Param("userId") Long userId);
}
