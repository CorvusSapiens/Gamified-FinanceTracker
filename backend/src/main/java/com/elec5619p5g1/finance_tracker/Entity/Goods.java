package com.elec5619p5g1.finance_tracker.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Goods {
    @Id
    private long id;

    String title;
    String description;
    long price;
    String previewImgSrc;

    @OneToMany(mappedBy="goods", fetch= FetchType.LAZY)
    private List<UserGoodsPurchase> userGoodsPurchases = new ArrayList<>();

    public Goods(String title, String description, long price, String previewImgSrc) {
        this.title = title;
        this.description = description;
        this.price = price;
        this.previewImgSrc = previewImgSrc;
    }
}
