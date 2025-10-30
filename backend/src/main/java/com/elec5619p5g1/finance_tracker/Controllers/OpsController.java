package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.DialogFormDataError;
import com.elec5619p5g1.finance_tracker.DTO.Ops.NewStoreGoodsRequest;
import com.elec5619p5g1.finance_tracker.DTO.Store.StoreGoodsDTO;
import com.elec5619p5g1.finance_tracker.Entity.Goods;
import com.elec5619p5g1.finance_tracker.Services.FileService;
import com.elec5619p5g1.finance_tracker.Services.StoreService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ops")
@Slf4j
@RequiredArgsConstructor
public class OpsController {
    private final StoreService storeService;
    private final FileService fileService;

    @PostMapping("/newGoods")
    public ResponseEntity<?> uploadNewGoods(@RequestPart("info") NewStoreGoodsRequest request, @RequestPart("img") MultipartFile img) {
        try {
            if (request.getPrice() < 0) {
                DialogFormDataError error = new DialogFormDataError("price", "Price must be no less than zero. ");
                return ResponseEntity.badRequest().body(error);
            }

            String filePath = fileService.saveFile(img, "goods");
            Goods goods = storeService.addGoods(request.getTitle(), request.getDescription(), filePath, request.getPrice());
            return ResponseEntity.ok(goods);
        } catch (Exception e) {
            log.error("{},\n {}", e.getMessage(), e.getStackTrace());
            return ResponseEntity.internalServerError().body(e.getMessage());
        }
    }

    @GetMapping("/allGoods")
    public ResponseEntity<?> getAllGoods() {
        try {
            List<Goods> goods = storeService.getAllGoods();
            List<StoreGoodsDTO> dtos = new ArrayList<>();
            for (Goods g : goods) {
                StoreGoodsDTO dto = new StoreGoodsDTO(g.getId(), g.getTitle(), g.getDescription(), g.getPreviewImgSrc(), g.getPrice(), false);
                dtos.add(dto);
            }
            return ResponseEntity.ok(dtos);
        } catch (Exception e) {
            log.error("{},\n {}", e.getMessage(), e.getStackTrace());
            return ResponseEntity.internalServerError().body(e.getMessage());
        }
    }
}
