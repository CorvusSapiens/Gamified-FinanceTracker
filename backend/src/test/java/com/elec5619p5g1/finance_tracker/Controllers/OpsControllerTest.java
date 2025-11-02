package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.Entity.Goods;
import com.elec5619p5g1.finance_tracker.Services.FileService;
import com.elec5619p5g1.finance_tracker.Services.StoreService;
import com.elec5619p5g1.finance_tracker.seed.SeedDataGenerator;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.web.servlet.MockMvc;

import java.util.ArrayList;
import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(OpsController.class)
@AutoConfigureMockMvc(addFilters = false)
class OpsControllerTest {

    @Autowired
    MockMvc mvc;

    @MockBean
    StoreService storeService;

    @MockBean
    @SuppressWarnings("unused") // Required for OpsController dependency injection
    FileService fileService;

    @MockBean
    @SuppressWarnings("unused") // Required for OpsController dependency injection
    SeedDataGenerator seedDataGenerator;

    private static Goods createGoods(long id, String title, String description, long price) {
        Goods goods = new Goods(title, description, price, "/uploads/goods/test.png");
        goods.setId(id);
        return goods;
    }

    @Test
    void getAllGoods_returnsList() throws Exception {
        List<Goods> goodsList = new ArrayList<>();
        goodsList.add(createGoods(1L, "Theme 1", "Description 1", 100L));
        goodsList.add(createGoods(2L, "Theme 2", "Description 2", 200L));

        Mockito.when(storeService.getAllGoods()).thenReturn(goodsList);

        mvc.perform(get("/api/ops/allGoods"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].title").value("Theme 1"))
                .andExpect(jsonPath("$[0].price").value(100))
                .andExpect(jsonPath("$[1].id").value(2))
                .andExpect(jsonPath("$[1].title").value("Theme 2"))
                .andExpect(jsonPath("$[1].price").value(200));
    }

    @Test
    void getAllGoods_emptyList_returnsEmptyArray() throws Exception {
        Mockito.when(storeService.getAllGoods()).thenReturn(new ArrayList<>());

        mvc.perform(get("/api/ops/allGoods"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    void getAllGoods_serviceThrowsException_returnsInternalServerError() throws Exception {
        Mockito.when(storeService.getAllGoods()).thenThrow(new RuntimeException("Database error"));

        mvc.perform(get("/api/ops/allGoods"))
                .andExpect(status().isInternalServerError());
    }

    @Test
    void disableGoods_success_returnsSuccessResponse() throws Exception {
        long goodsId = 1L;
        Mockito.when(storeService.removeGoods(goodsId)).thenReturn(true);

        mvc.perform(delete("/api/ops/disableGoods")
                .param("goodsId", String.valueOf(goodsId)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Goods disabled successfully"));

        Mockito.verify(storeService).removeGoods(goodsId);
    }

    @Test
    void disableGoods_failure_returnsBadRequest() throws Exception {
        long goodsId = 999L;
        Mockito.when(storeService.removeGoods(goodsId)).thenReturn(false);

        mvc.perform(delete("/api/ops/disableGoods")
                .param("goodsId", String.valueOf(goodsId)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Failed to disable goods"));

        Mockito.verify(storeService).removeGoods(goodsId);
    }

    @Test
    void disableGoods_serviceThrowsException_returnsInternalServerError() throws Exception {
        long goodsId = 1L;
        Mockito.when(storeService.removeGoods(goodsId))
                .thenThrow(new RuntimeException("Database connection error"));

        mvc.perform(delete("/api/ops/disableGoods")
                .param("goodsId", String.valueOf(goodsId)))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").exists());

        Mockito.verify(storeService).removeGoods(goodsId);
    }

    @Test
    void disableGoods_differentGoodsId_callsServiceWithCorrectId() throws Exception {
        long goodsId = 42L;
        Mockito.when(storeService.removeGoods(goodsId)).thenReturn(true);

        mvc.perform(delete("/api/ops/disableGoods")
                .param("goodsId", String.valueOf(goodsId)))
                .andExpect(status().isOk());

        Mockito.verify(storeService).removeGoods(42L);
    }
}

