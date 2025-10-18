package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Ops.NewStoreGoodsRequest;
import com.elec5619p5g1.finance_tracker.Entity.Goods;
import com.elec5619p5g1.finance_tracker.Services.FileService;
import com.elec5619p5g1.finance_tracker.Services.StoreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.net.http.HttpResponse;
import java.util.Map;

@RestController
@RequestMapping("/ops")
public class OpsController {
    @Autowired
    private StoreService storeService;

    @Autowired
    private FileService fileService;

    @PostMapping("/newGoods")
    public ResponseEntity<?> uploadNewGoods(@RequestPart("info") NewStoreGoodsRequest request, @RequestPart("img") MultipartFile img) {
        try {
            String filePath = fileService.saveFile(img, "goods");
            Goods goods = storeService.addGoods(request.getTitle(), request.getDescription(), filePath, request.getPrice());
            return ResponseEntity.ok(goods);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(e.getMessage());
        }
    }
}
