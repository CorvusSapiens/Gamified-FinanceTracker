package com.elec5619p5g1.finance_tracker.Services;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyLong;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;

import com.elec5619p5g1.finance_tracker.Entity.Goods;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Entity.UserGoodsPurchase;
import com.elec5619p5g1.finance_tracker.Repository.GoodsRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserGoodsPurchaseRepository;

/**
 * Unit tests for StoreService
 * using JUnit 5 + Mockito
 */
public class StoreServiceTest {

    @Mock
    private UserGoodsPurchaseRepository userGoodsPurchaseRepository;

    @Mock
    @SuppressWarnings("unused") // Required for StoreService dependency injection
    private UserService userService;

    @Mock
    private GoodsRepository goodsRepository;

    @InjectMocks
    private StoreService storeService;

    private Goods goods;
    private User user;
    private UserGoodsPurchase purchase;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);

        // Create mock Goods
        goods = new Goods("Test Theme", "Test Description", 100L, "/uploads/goods/test.png");
        goods.setId(1L);

        // Create mock User
        user = new User();
        user.setId(1L);
        user.setUsername("testuser");
        user.setTokenBalance(500L);

        // Create mock UserGoodsPurchase
        purchase = new UserGoodsPurchase(user, goods);
        purchase.setId(1L);
    }

    // removeGoods() tests

    @Test
    void testRemoveGoods_Success_WithNoPurchases() {
        // Arrange
        long goodsId = 1L;
        when(goodsRepository.findById(goodsId)).thenReturn(Optional.of(goods));
        when(userGoodsPurchaseRepository.findByGoodsId(goodsId)).thenReturn(new ArrayList<>());

        // Act
        boolean result = storeService.removeGoods(goodsId);

        // Assert
        assertTrue(result);
        verify(goodsRepository).findById(goodsId);
        verify(userGoodsPurchaseRepository).findByGoodsId(goodsId);
        verify(userGoodsPurchaseRepository, never()).deleteAll(anyList());
        verify(goodsRepository).deleteById(goodsId);
    }

    @Test
    void testRemoveGoods_Success_WithPurchases() {
        // Arrange
        long goodsId = 1L;
        List<UserGoodsPurchase> purchases = new ArrayList<>();
        purchases.add(purchase);
        
        when(goodsRepository.findById(goodsId)).thenReturn(Optional.of(goods));
        when(userGoodsPurchaseRepository.findByGoodsId(goodsId)).thenReturn(purchases);

        // Act
        boolean result = storeService.removeGoods(goodsId);

        // Assert
        assertTrue(result);
        verify(goodsRepository).findById(goodsId);
        verify(userGoodsPurchaseRepository).findByGoodsId(goodsId);
        verify(userGoodsPurchaseRepository).deleteAll(purchases);
        verify(goodsRepository).deleteById(goodsId);
    }

    @Test
    void testRemoveGoods_GoodsNotFound_ReturnsFalse() {
        // Arrange
        long goodsId = 999L;
        when(goodsRepository.findById(goodsId)).thenReturn(Optional.empty());

        // Act
        boolean result = storeService.removeGoods(goodsId);

        // Assert
        assertFalse(result);
        verify(goodsRepository).findById(goodsId);
        verify(userGoodsPurchaseRepository, never()).findByGoodsId(anyLong());
        verify(goodsRepository, never()).deleteById(anyLong());
    }

    @Test
    void testRemoveGoods_ExceptionThrown_ReturnsFalse() {
        // Arrange
        long goodsId = 1L;
        when(goodsRepository.findById(goodsId)).thenReturn(Optional.of(goods));
        when(userGoodsPurchaseRepository.findByGoodsId(goodsId))
                .thenThrow(new RuntimeException("Database error"));

        // Act
        boolean result = storeService.removeGoods(goodsId);

        // Assert
        assertFalse(result);
        verify(goodsRepository).findById(goodsId);
        verify(userGoodsPurchaseRepository).findByGoodsId(goodsId);
        verify(goodsRepository, never()).deleteById(anyLong());
    }

    @Test
    void testRemoveGoods_DeleteFails_ReturnsFalse() {
        // Arrange
        long goodsId = 1L;
        when(goodsRepository.findById(goodsId)).thenReturn(Optional.of(goods));
        when(userGoodsPurchaseRepository.findByGoodsId(goodsId)).thenReturn(new ArrayList<>());
        doThrow(new RuntimeException("Delete failed")).when(goodsRepository).deleteById(goodsId);

        // Act
        boolean result = storeService.removeGoods(goodsId);

        // Assert
        assertFalse(result);
        verify(goodsRepository).findById(goodsId);
        verify(userGoodsPurchaseRepository).findByGoodsId(goodsId);
        verify(goodsRepository).deleteById(goodsId);
    }

    @Test
    void testRemoveGoods_MultiplePurchases_AllDeleted() {
        // Arrange
        long goodsId = 1L;
        UserGoodsPurchase purchase1 = new UserGoodsPurchase(user, goods);
        purchase1.setId(1L);
        UserGoodsPurchase purchase2 = new UserGoodsPurchase(user, goods);
        purchase2.setId(2L);
        List<UserGoodsPurchase> purchases = List.of(purchase1, purchase2);
        
        when(goodsRepository.findById(goodsId)).thenReturn(Optional.of(goods));
        when(userGoodsPurchaseRepository.findByGoodsId(goodsId)).thenReturn(purchases);

        // Act
        boolean result = storeService.removeGoods(goodsId);

        // Assert
        assertTrue(result);
        verify(userGoodsPurchaseRepository).findByGoodsId(goodsId);
        
        @SuppressWarnings("unchecked")
        ArgumentCaptor<List<UserGoodsPurchase>> captor = ArgumentCaptor.forClass(List.class);
        verify(userGoodsPurchaseRepository).deleteAll(captor.capture());
        List<UserGoodsPurchase> deletedPurchases = captor.getValue();
        assertEquals(2, deletedPurchases.size());
        
        verify(goodsRepository).deleteById(goodsId);
    }

    @Test
    void testRemoveGoods_NullPurchasesList_HandledGracefully() {
        // Arrange
        long goodsId = 1L;
        when(goodsRepository.findById(goodsId)).thenReturn(Optional.of(goods));
        when(userGoodsPurchaseRepository.findByGoodsId(goodsId)).thenReturn(null);

        // Act
        boolean result = storeService.removeGoods(goodsId);

        // Assert
        assertTrue(result);
        verify(goodsRepository).findById(goodsId);
        verify(userGoodsPurchaseRepository).findByGoodsId(goodsId);
        verify(userGoodsPurchaseRepository, never()).deleteAll(anyList());
        verify(goodsRepository).deleteById(goodsId);
    }
}

