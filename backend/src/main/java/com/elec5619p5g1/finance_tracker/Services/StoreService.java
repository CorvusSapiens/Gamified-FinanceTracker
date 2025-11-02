package com.elec5619p5g1.finance_tracker.Services;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.elec5619p5g1.finance_tracker.DTO.Store.StoreGoodsDTO;
import com.elec5619p5g1.finance_tracker.Entity.Goods;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserGoodsPurchase;
import com.elec5619p5g1.finance_tracker.Repository.GoodsRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserGoodsPurchaseRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StoreService {
    private final UserGoodsPurchaseRepository userGoodsPurchaseRepository;
    private final UserService userService;
    private final GoodsRepository goodsRepository;

    public List<Goods> getAllGoods() {
        return (List<Goods>) goodsRepository.findAll();
    }

    public List<Goods> getAllGoodsNewToOld(){
        return goodsRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Goods> getAllGoodsOldToNew(){
        return goodsRepository.findAllByOrderByCreatedAtAsc();
    }

    public List<UserGoodsPurchase> getUserPurchasedGoodsHistory(long userId) {
        userService.findById(userId).orElseThrow();

        return userGoodsPurchaseRepository.findByUserId(userId);
    }

    public List<StoreGoodsDTO> getUserPurchasedThemes(long userId) {
        userService.findById(userId).orElseThrow();
        List<StoreGoodsDTO> storeGoodsList = new ArrayList<>();
        List<UserGoodsPurchase> userthemesPurchases = userGoodsPurchaseRepository.findThemePurchasesByUserId(userId);

        for (UserGoodsPurchase themePurchase : userthemesPurchases) {
            StoreGoodsDTO dto = new StoreGoodsDTO(
                    themePurchase.getGoods().getId(),
                    themePurchase.getGoods().getTitle(),
                    themePurchase.getGoods().getDescription(),
                    themePurchase.getGoods().getPreviewImgSrc(),
                    themePurchase.getGoods().getPrice(),
                    true);
            storeGoodsList.add(dto);
        }

        return storeGoodsList;
    }

    public List<StoreGoodsDTO> getUserStoreGoodsList(long userId, List<Goods> goodsList) {
        userService.findById(userId).orElseThrow();
        List<StoreGoodsDTO> storeGoodsList = new ArrayList<>();

        for (Goods goods : goodsList) {
            StoreGoodsDTO dto = new StoreGoodsDTO(
                    goods.getId(),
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

    @Transactional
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
            userGoodsPurchaseRepository.save(record);
            userService.setUserTokenBalance(userId, user.getTokenBalance() - goods.getPrice());
            return true;
        } catch (Exception e) {
            e.printStackTrace(); // Log the exception for debugging
            return false;
        }
    }

    public Goods addGoods(String title, String description, String previewImgSrc, long price) {
        Goods goods = new Goods(title, description, price, previewImgSrc);

        return goodsRepository.save(goods);
    }

    @Transactional
    public boolean removeGoods(long goodsId) {
        try {
            // Check if goods exists
            if (goodsRepository.findById(goodsId).isEmpty()) {
                return false;
            }
            
            // Delete all related UserGoodsPurchase records first to avoid foreign key constraints
            List<UserGoodsPurchase> purchases = userGoodsPurchaseRepository.findByGoodsId((long) goodsId);
            if (purchases != null && !purchases.isEmpty()) {
                userGoodsPurchaseRepository.deleteAll(purchases);
            }
            
            // Then delete the goods
            goodsRepository.deleteById((long) goodsId);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    public boolean hasPurchased(long userId, long goodsId) {
        if (userGoodsPurchaseRepository.findByGoodsIdAndUserId(goodsId, userId).isPresent()) {
            return true;
        }

        return false;
    }
}
