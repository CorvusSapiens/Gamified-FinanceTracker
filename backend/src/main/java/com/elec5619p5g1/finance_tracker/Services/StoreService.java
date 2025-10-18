package com.elec5619p5g1.finance_tracker.Services;

import com.elec5619p5g1.finance_tracker.DTO.Store.StoreGoodsDTO;
import com.elec5619p5g1.finance_tracker.Entity.Goods;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserGoodsPurchase;
import com.elec5619p5g1.finance_tracker.Repository.GoodsRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserGoodsPurchaseRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class StoreService {
    @Autowired
    private UserGoodsPurchaseRepository userGoodsPurchaseRepository;

    @Autowired
    private UserService userService;

    @Autowired
    private GoodsRepository goodsRepository;

    public List<Goods> getAllGoods() {
        return (List<Goods>) goodsRepository.findAll();
    }

    public List<UserGoodsPurchase> getUserPurchasedGoodsHistory(long userId) {
        userService.findById(userId).orElseThrow();

        return userGoodsPurchaseRepository.findByUserId(userId);
    }

    public List<StoreGoodsDTO> getUserStoreGoodsList(long userId) {
        userService.findById(userId).orElseThrow();
        List<Goods> allGoods = getAllGoods();
        List<StoreGoodsDTO> storeGoodsList = new ArrayList<>();

        for (Goods goods : allGoods) {
            StoreGoodsDTO dto = new StoreGoodsDTO(
                    goods.getTitle(),
                    goods.getDescription(),
                    goods.getPreviewImgSrc(),
                    goods.getPrice(),
                    false);
            if (hasPurchased(userId, goods.getId())) {
                dto.setPurchased(true);
            }

            storeGoodsList.add(dto);
        }

        return storeGoodsList;
    }

    public boolean purchaseGoods(long userId, long goodsId) {
        User user = userService.findById(userId).orElseThrow();
        Goods goods = goodsRepository.findById(goodsId).orElseThrow();

        if (user.getTokenBalance() < goods.getPrice()) {
            return false;
        }

        if (hasPurchased(userId, goodsId)) {
            return true;
        }

        try {
            UserGoodsPurchase record = new UserGoodsPurchase(user, goods);
            user.setTokenBalance(user.getTokenBalance() - goods.getPrice());
            userGoodsPurchaseRepository.save(record);
            userService.setUserTokenBalance(userId, user.getTokenBalance() - goods.getPrice());
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    public Goods addGoods(String title, String description, String previewImgSrc, long price) {
        Goods goods = new Goods(title, description, price, previewImgSrc);

        return goodsRepository.save(goods);
    }

    public boolean removeGoods(long goodsId) {
        return goodsRepository.removeGoodsById(goodsId);
    }

    public boolean hasPurchased(long userId, long goodsId) {
        if (userGoodsPurchaseRepository.findByGoodsIdAndUserId(goodsId, userId).isPresent()) {
            return true;
        }

        return false;
    }
}
