package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Ops.NewStoreGoodsRequest;
import com.elec5619p5g1.finance_tracker.Entity.Goods;
import com.elec5619p5g1.finance_tracker.Services.FileService;
import com.elec5619p5g1.finance_tracker.Services.StoreService;
import com.elec5619p5g1.finance_tracker.seed.SeedDataGenerator;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;

import java.util.ArrayList;
import java.util.List;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(OpsController.class)
@AutoConfigureMockMvc(addFilters = false)
class OpsControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private StoreService storeService;

    @MockBean
    private FileService fileService;

    @MockBean
    private SeedDataGenerator seedDataGenerator;

    @Test
    void testUploadNewGoods_Success() throws Exception {
        NewStoreGoodsRequest request = new NewStoreGoodsRequest("Test Goods", "Test Description", 100);

        MockMultipartFile image = new MockMultipartFile(
                "img", "test.png", "image/png", "test image".getBytes()
        );

        MockMultipartFile infoPart = new MockMultipartFile(
                "info", "", "application/json", objectMapper.writeValueAsBytes(request)
        );

        Goods goods = new Goods();
        goods.setId(1L);
        goods.setTitle(request.getTitle());
        goods.setPrice((long) request.getPrice());

        when(fileService.saveFile(any(), eq("goods"))).thenReturn("/resources/goods/test.png");
        when(storeService.addGoods(anyString(), anyString(), anyString(), anyLong())).thenReturn(goods);

        mockMvc.perform(multipart("/api/ops/newGoods")
                        .file(image)
                        .file(infoPart))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1L));

        verify(storeService).addGoods(anyString(), anyString(), anyString(), eq(100L));
    }

    @Test
    void testUploadNewGoods_NegativePrice() throws Exception {
        NewStoreGoodsRequest request = new NewStoreGoodsRequest("Test Goods", "Test Description", -10);

        MockMultipartFile image = new MockMultipartFile(
                "img", "test.png", "image/png", "test image".getBytes()
        );

        MockMultipartFile infoPart = new MockMultipartFile(
                "info", "", "application/json", objectMapper.writeValueAsBytes(request)
        );

        mockMvc.perform(multipart("/api/ops/newGoods")
                        .file(image)
                        .file(infoPart))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testGetAllGoods() throws Exception {
        List<Goods> goodsList = new ArrayList<>();
        Goods goods1 = new Goods();
        goods1.setId(1L);
        goods1.setTitle("Goods 1");
        goodsList.add(goods1);

        when(storeService.getAllGoods()).thenReturn(goodsList);

        mockMvc.perform(get("/api/ops/allGoods"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$[0].id").value(1L));
    }

    @Test
    void testGenerateSeedData_Success() throws Exception {
        doNothing().when(seedDataGenerator).generateSeedData();

        mockMvc.perform(post("/api/ops/seed-data"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").exists());

        verify(seedDataGenerator).generateSeedData();
    }

    @Test
    void testGenerateSeedData_IllegalStateException() throws Exception {
        doThrow(new IllegalStateException("Seed data already exists")).when(seedDataGenerator).generateSeedData();

        mockMvc.perform(post("/api/ops/seed-data"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    void testUploadNewGoods_Exception() throws Exception {
        NewStoreGoodsRequest request = new NewStoreGoodsRequest("Test Goods", "Test Description", 100);

        MockMultipartFile image = new MockMultipartFile(
                "img", "test.png", "image/png", "test image".getBytes()
        );

        MockMultipartFile infoPart = new MockMultipartFile(
                "info", "", "application/json", objectMapper.writeValueAsBytes(request)
        );

        Goods goods = new Goods();
        goods.setId(1L);
        
        // First mock the file service to return a path (so request gets to controller)
        when(fileService.saveFile(any(), eq("goods"))).thenThrow(new RuntimeException("File save failed"));
        // Store service won't be called, but we can mock it anyway
        when(storeService.addGoods(anyString(), anyString(), anyString(), anyLong())).thenReturn(goods);

        mockMvc.perform(multipart("/api/ops/newGoods")
                        .file(image)
                        .file(infoPart)
                        .contentType(MediaType.MULTIPART_FORM_DATA))
                .andExpect(status().isInternalServerError());
    }
}

