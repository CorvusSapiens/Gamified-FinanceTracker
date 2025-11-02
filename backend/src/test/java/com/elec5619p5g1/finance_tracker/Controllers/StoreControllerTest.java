package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Store.StoreGoodsDTO;
import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;
import com.elec5619p5g1.finance_tracker.Services.StoreService;
import com.elec5619p5g1.finance_tracker.Services.UserService;
import org.junit.jupiter.api.Test;
import org.mockito.MockedStatic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.ArrayList;
import java.util.List;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StoreController.class)
@AutoConfigureMockMvc(addFilters = false)
class StoreControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private StoreService storeService;

    @MockBean
    private UserService userService;

    @Test
    void testGetStoreGoods() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<StoreGoodsDTO> goodsList = new ArrayList<>();
            StoreGoodsDTO dto = new StoreGoodsDTO(1L, "Test Goods", "Description", "/img/test.png", 100L, false);
            goodsList.add(dto);

            when(storeService.getAllGoodsOldToNew()).thenReturn(new ArrayList<>());
            when(storeService.getUserStoreGoodsList(eq(1L), anyList())).thenReturn(goodsList);
            when(userService.getUserTokenBalance(1L)).thenReturn(1000L);

            mockMvc.perform(get("/api/store"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.tokenBalance").value(1000L))
                    .andExpect(jsonPath("$.storeGoods").isArray());
        }
    }

    @Test
    void testGetPurchaseGoods_Success() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(storeService.hasPurchased(1L, 1L)).thenReturn(false);
            when(storeService.purchaseGoods(1L, 1L)).thenReturn(true);
            when(userService.getUserTokenBalance(1L)).thenReturn(500L);

            mockMvc.perform(get("/api/store/purchase/1"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.id").value(1L))
                    .andExpect(jsonPath("$.purchased").value(true))
                    .andExpect(jsonPath("$.tokenBalance").value(500L));
        }
    }

    @Test
    void testGetPurchaseGoods_AlreadyPurchased() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(storeService.hasPurchased(1L, 1L)).thenReturn(true);

            mockMvc.perform(get("/api/store/purchase/1"))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testGetPurchaseGoods_PurchaseFailed() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(storeService.hasPurchased(1L, 1L)).thenReturn(false);
            when(storeService.purchaseGoods(1L, 1L)).thenReturn(false);

            mockMvc.perform(get("/api/store/purchase/1"))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testGetStoreGoods_Exception() throws Exception {
        try (MockedStatic<SecurityUtils> mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(storeService.getAllGoodsOldToNew()).thenThrow(new RuntimeException("Error"));

            mockMvc.perform(get("/api/store"))
                    .andExpect(status().isInternalServerError());
        }
    }
}

