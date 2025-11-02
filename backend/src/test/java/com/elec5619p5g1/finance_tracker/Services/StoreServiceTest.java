package com.elec5619p5g1.finance_tracker.Services;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

import com.elec5619p5g1.finance_tracker.Entity.Goods;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserGoodsPurchase;
import com.elec5619p5g1.finance_tracker.Repository.GoodsRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserGoodsPurchaseRepository;

@ExtendWith(MockitoExtension.class)
class StoreServiceTest {

    @Mock
    private UserGoodsPurchaseRepository userGoodsPurchaseRepository;

    @Mock
    private UserService userService;

    @Mock
    private GoodsRepository goodsRepository;

    @InjectMocks
    private StoreService storeService;

    private User user;
    private Goods goods;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setId(1L);
        user.setTokenBalance(1000L);

        goods = new Goods("Test Theme", "Description", 500L, "image.png");
        goods.setId(1L);
    }

    @Test
    void testGetAllGoods() {
        List<Goods> goodsList = new ArrayList<>();
        goodsList.add(goods);

        when(goodsRepository.findAll()).thenReturn(goodsList);

        List<Goods> result = storeService.getAllGoods();

        assertEquals(1, result.size());
        assertEquals(goods, result.get(0));
    }

    @Test
    void testGetAllGoodsNewToOld() {
        List<Goods> goodsList = new ArrayList<>();
        goodsList.add(goods);

        when(goodsRepository.findAllByOrderByCreatedAtDesc()).thenReturn(goodsList);

        List<Goods> result = storeService.getAllGoodsNewToOld();

        assertEquals(1, result.size());
        verify(goodsRepository).findAllByOrderByCreatedAtDesc();
    }

    @Test
    void testPurchaseGoods_Success() {
        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(goodsRepository.findById(1L)).thenReturn(Optional.of(goods));
        when(userGoodsPurchaseRepository.findByGoodsIdAndUserId(1L, 1L)).thenReturn(Optional.empty());
        when(userGoodsPurchaseRepository.save(any(UserGoodsPurchase.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
        when(userService.setUserTokenBalance(1L, 500L)).thenReturn(500L);

        boolean result = storeService.purchaseGoods(1L, 1L);

        assertTrue(result);
        verify(userGoodsPurchaseRepository).save(any(UserGoodsPurchase.class));
        verify(userService).setUserTokenBalance(1L, 500L);
    }

    @Test
    void testPurchaseGoods_InsufficientBalance() {
        user.setTokenBalance(100L);

        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(goodsRepository.findById(1L)).thenReturn(Optional.of(goods));

        boolean result = storeService.purchaseGoods(1L, 1L);

        assertFalse(result);
        verify(userGoodsPurchaseRepository, never()).save(any());
    }

    @Test
    void testPurchaseGoods_AlreadyPurchased() {
        UserGoodsPurchase purchase = new UserGoodsPurchase(user, goods);

        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(goodsRepository.findById(1L)).thenReturn(Optional.of(goods));
        when(userGoodsPurchaseRepository.findByGoodsIdAndUserId(1L, 1L))
                .thenReturn(Optional.of(purchase));

        boolean result = storeService.purchaseGoods(1L, 1L);

        assertTrue(result);
        verify(userGoodsPurchaseRepository, never()).save(any());
    }

    @Test
    void testHasPurchased_True() {
        UserGoodsPurchase purchase = new UserGoodsPurchase(user, goods);

        when(userGoodsPurchaseRepository.findByGoodsIdAndUserId(1L, 1L))
                .thenReturn(Optional.of(purchase));

        boolean result = storeService.hasPurchased(1L, 1L);

        assertTrue(result);
    }

    @Test
    void testHasPurchased_False() {
        when(userGoodsPurchaseRepository.findByGoodsIdAndUserId(1L, 1L))
                .thenReturn(Optional.empty());

        boolean result = storeService.hasPurchased(1L, 1L);

        assertFalse(result);
    }

    @Test
    void testAddGoods() {
        when(goodsRepository.save(any(Goods.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Goods result = storeService.addGoods("New Theme", "Desc", "img.png", 300L);

        assertNotNull(result);
        assertEquals("New Theme", result.getTitle());
        assertEquals(300L, result.getPrice());
        verify(goodsRepository).save(any(Goods.class));
    }

    @Test
    void testRemoveGoods() {
        when(goodsRepository.removeGoodsById(1L)).thenReturn(true);

        boolean result = storeService.removeGoods(1L);

        assertTrue(result);
        verify(goodsRepository).removeGoodsById(1L);
    }

    @Test
    void testGetAllGoodsOldToNew() {
        List<Goods> goodsList = new ArrayList<>();
        goodsList.add(goods);

        when(goodsRepository.findAllByOrderByCreatedAtAsc()).thenReturn(goodsList);

        List<Goods> result = storeService.getAllGoodsOldToNew();

        assertEquals(1, result.size());
        verify(goodsRepository).findAllByOrderByCreatedAtAsc();
    }

    @Test
    void testGetUserPurchasedGoodsHistory() {
        UserGoodsPurchase purchase = new UserGoodsPurchase(user, goods);
        List<UserGoodsPurchase> purchases = new ArrayList<>();
        purchases.add(purchase);

        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(userGoodsPurchaseRepository.findByUserId(1L)).thenReturn(purchases);

        List<UserGoodsPurchase> result = storeService.getUserPurchasedGoodsHistory(1L);

        assertEquals(1, result.size());
        assertEquals(purchase, result.get(0));
    }

    @Test
    void testGetUserPurchasedThemes() {
        Goods theme = new Goods("Theme", "Theme Description", 300L, "theme.png");
        theme.setId(2L);
        UserGoodsPurchase themePurchase = new UserGoodsPurchase(user, theme);
        List<UserGoodsPurchase> themePurchases = new ArrayList<>();
        themePurchases.add(themePurchase);

        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(userGoodsPurchaseRepository.findThemePurchasesByUserId(1L)).thenReturn(themePurchases);

        List<com.elec5619p5g1.finance_tracker.DTO.Store.StoreGoodsDTO> result = storeService.getUserPurchasedThemes(1L);

        assertEquals(1, result.size());
        assertEquals(2L, result.get(0).getId());
        assertTrue(result.get(0).isPurchased());
    }

    @Test
    void testGetUserStoreGoodsList_WithPurchased() {
        List<Goods> goodsList = new ArrayList<>();
        goodsList.add(goods);

        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(userGoodsPurchaseRepository.findByGoodsIdAndUserId(1L, 1L))
                .thenReturn(Optional.of(new UserGoodsPurchase(user, goods)));

        List<com.elec5619p5g1.finance_tracker.DTO.Store.StoreGoodsDTO> result = storeService.getUserStoreGoodsList(1L, goodsList);

        assertEquals(1, result.size());
        assertTrue(result.get(0).isPurchased());
        assertEquals("Test Theme", result.get(0).getTitle());
    }

    @Test
    void testGetUserStoreGoodsList_NotPurchased() {
        List<Goods> goodsList = new ArrayList<>();
        goodsList.add(goods);

        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(userGoodsPurchaseRepository.findByGoodsIdAndUserId(1L, 1L))
                .thenReturn(Optional.empty());

        List<com.elec5619p5g1.finance_tracker.DTO.Store.StoreGoodsDTO> result = storeService.getUserStoreGoodsList(1L, goodsList);

        assertEquals(1, result.size());
        assertFalse(result.get(0).isPurchased());
    }

    @Test
    void testPurchaseGoods_Exception() {
        when(userService.findById(1L)).thenReturn(Optional.of(user));
        when(goodsRepository.findById(1L)).thenReturn(Optional.of(goods));
        when(userGoodsPurchaseRepository.findByGoodsIdAndUserId(1L, 1L)).thenReturn(Optional.empty());
        when(userGoodsPurchaseRepository.save(any(UserGoodsPurchase.class)))
                .thenThrow(new RuntimeException("Database error"));

        boolean result = storeService.purchaseGoods(1L, 1L);

        assertFalse(result);
    }

    @Test
    void testRemoveGoods_False() {
        when(goodsRepository.removeGoodsById(1L)).thenReturn(false);

        boolean result = storeService.removeGoods(1L);

        assertFalse(result);
        verify(goodsRepository).removeGoodsById(1L);
    }
}

