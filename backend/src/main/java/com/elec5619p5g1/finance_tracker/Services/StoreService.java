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
            if (userGoodsPurchaseRepository.findByGoodsIdAndUserId(goods.getId(), userId).isPresent()) {
                dto.setPurchased(true);
            }

            storeGoodsList.add(dto);
        }

        return storeGoodsList;
    }

    public boolean purchaseGoods(long userId, long goodsId) {
        User user = userService.findById(userId).orElseThrow();
        Goods goods = goodsRepository.findById(goodsId).orElseThrow();
        try {
            UserGoodsPurchase record = new UserGoodsPurchase(user, goods);

            userGoodsPurchaseRepository.save(record);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    public boolean addGoods(String title, String description, String previewImgSrc, int price) {
        Goods goods = new Goods(title, description, price, previewImgSrc);

        try {
            goodsRepository.save(goods);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    public boolean removeGoods(long goodsId) {
        return goodsRepository.removeGoodsById(goodsId);
    }
}
