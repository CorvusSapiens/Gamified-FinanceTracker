package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Store.StoreGoodsDTO;
import com.elec5619p5g1.finance_tracker.DTO.Theme.UserThemeDTO;
import com.elec5619p5g1.finance_tracker.Security.SecurityUtils;
import com.elec5619p5g1.finance_tracker.Services.StoreService;
import com.elec5619p5g1.finance_tracker.Services.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.ArrayList;
import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ThemeController.class)
@AutoConfigureMockMvc(addFilters = false)
class ThemeControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private StoreService storeService;

    @MockBean
    private UserService userService;

    @Test
    void testGetUserThemes() throws Exception {
        try (var mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            List<StoreGoodsDTO> themes = new ArrayList<>();
            StoreGoodsDTO theme = new StoreGoodsDTO(1L, "Theme 1", "Description", "/img/theme1.png", 50L, true);
            themes.add(theme);

            when(storeService.getUserPurchasedThemes(1L)).thenReturn(themes);

            mockMvc.perform(get("/api/settings/theme/allThemes"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$").isArray())
                    .andExpect(jsonPath("$[0].id").value(1L));
        }
    }

    @Test
    void testGetUserSelectedTheme() throws Exception {
        try (var mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            UserThemeDTO themeDTO = new UserThemeDTO();
            themeDTO.setId(1L);
            themeDTO.setName("Default Theme");

            when(userService.getUserSelectedTheme(1L)).thenReturn(themeDTO);

            mockMvc.perform(get("/api/settings/theme/selectedTheme"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.id").value(1L))
                    .andExpect(jsonPath("$.name").value("Default Theme"));
        }
    }

    @Test
    void testSetUserSelectedTheme_Success() throws Exception {
        try (var mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(storeService.hasPurchased(1L, 1L)).thenReturn(true);

            UserThemeDTO themeDTO = new UserThemeDTO();
            themeDTO.setId(1L);
            themeDTO.setName("Theme 1");

            when(userService.setUserSelectedTheme(1L, 1L)).thenReturn(themeDTO);

            mockMvc.perform(put("/api/settings/theme/setTheme")
                            .param("themeId", "1"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.id").value(1L));
        }
    }

    @Test
    void testSetUserSelectedTheme_NotPurchased() throws Exception {
        try (var mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(storeService.hasPurchased(1L, 2L)).thenReturn(false);

            mockMvc.perform(put("/api/settings/theme/setTheme")
                            .param("themeId", "2"))
                    .andExpect(status().isBadRequest());
        }
    }

    @Test
    void testSetUserSelectedTheme_ThemeIdZero() throws Exception {
        try (var mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            UserThemeDTO themeDTO = new UserThemeDTO();
            when(userService.setUserSelectedTheme(1L, 0L)).thenReturn(themeDTO);

            mockMvc.perform(put("/api/settings/theme/setTheme")
                            .param("themeId", "0"))
                    .andExpect(status().isOk());
        }
    }

    @Test
    void testGetUserThemes_Exception() throws Exception {
        try (var mockedSecurityUtils = mockStatic(SecurityUtils.class)) {
            mockedSecurityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(1L);

            when(storeService.getUserPurchasedThemes(1L)).thenThrow(new RuntimeException("Error"));

            mockMvc.perform(get("/api/settings/theme/allThemes"))
                    .andExpect(status().isInternalServerError());
        }
    }
}

