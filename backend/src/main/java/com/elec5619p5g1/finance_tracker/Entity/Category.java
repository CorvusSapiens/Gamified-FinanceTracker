package com.elec5619p5g1.finance_tracker.Entity;

import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "Categories")
public class Category {
    @Id
    @GeneratedValue
    long id;

    @Column(nullable = false, unique = true)
    String name;

    boolean isActive;

    @Enumerated(EnumType.ORDINAL)
    TransactionType transactionType;

    @OneToMany(mappedBy="category", fetch=FetchType.LAZY)
    private List<Transaction> transactions = new ArrayList<>();

    @OneToMany(mappedBy="category", fetch=FetchType.LAZY)
    private List<UserCategoryAvailability> userAvailabilities = new ArrayList<>();

    public Category() {}

    public Category(String name) {
        this.name = name;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public boolean isActive() {
        return isActive;
    }

    public void setActive(boolean active) {
        isActive = active;
    }

    public TransactionType getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(TransactionType transactionType) {
        this.transactionType = transactionType;
    }

    public List<Transaction> getTransactions() {
        return transactions;
    }

    public void setTransactions(List<Transaction> transactions) {
        this.transactions = transactions;
    }

    public List<UserCategoryAvailability> getUserAvailabilities() {
        return userAvailabilities;
    }

    public void setUserAvailabilities(List<UserCategoryAvailability> userAvailabilities) {
        this.userAvailabilities = userAvailabilities;
    }
}
