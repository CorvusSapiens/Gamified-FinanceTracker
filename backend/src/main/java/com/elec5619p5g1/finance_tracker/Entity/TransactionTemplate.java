package com.elec5619p5g1.finance_tracker.Entity;

import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.RecurrenceIntervalUnit;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name="Transaction_Templates")
public class TransactionTemplate {
    @Id
    @GeneratedValue
    private long id;

    @Enumerated(EnumType.STRING)
    private TransactionType type;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private BigDecimal amount;

    @Enumerated(EnumType.STRING)
    private CurrencyType currencyType;

    @Column(nullable = false)
    private LocalDate startDate;

    private boolean hasEndDate = false;

    private LocalDate endDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RecurrenceIntervalUnit intervalUnit;

    private int recurrenceInterval;

    @Column(nullable = false)
    private LocalDate nextExecutionDate;

    @Column(nullable = false)
    private boolean isActive = false;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="template_id")
    private TransactionTemplate template;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="ledger_id")
    private Ledger ledger;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="account_id")
    private Account account;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="category_id")
    private Category category;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public TransactionTemplate() {}

    public TransactionTemplate(User user, String name, BigDecimal amount, Category category,
                               LocalDate startDate, LocalDate nextExecutionDate,
                               RecurrenceIntervalUnit intervalUnit, int recurrenceInterval, Account account,
                               Ledger ledger, CurrencyType currencyType) {
        this.user = user;
        this.name = name;
        this.amount = amount;
        this.startDate = startDate;
        this.category = category;
        this.intervalUnit = intervalUnit;
        this.recurrenceInterval = recurrenceInterval;
        this.nextExecutionDate = nextExecutionDate;
        this.isActive = true;
        this.ledger = ledger;
        this.currencyType = currencyType;
        this.account = account;
    }

    public TransactionTemplate(User user, String name, BigDecimal amount, Category category,
                               LocalDate startDate, LocalDate endDate, LocalDate nextExecutionDate,
                               RecurrenceIntervalUnit intervalUnit, int recurrenceInterval, Account account,
                               Ledger ledger, CurrencyType currencyType) {
        this.user = user;
        this.name = name;
        this.amount = amount;
        this.startDate = startDate;
        this.category = category;
        this.endDate = endDate;
        this.hasEndDate = true;
        this.nextExecutionDate = nextExecutionDate;
        this.intervalUnit = intervalUnit;
        this.recurrenceInterval = recurrenceInterval;
        this.isActive = true;
        this.ledger = ledger;
        this.currencyType = currencyType;
        this.account = account;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public TransactionType getType() {
        return type;
    }

    public void setType(TransactionType type) {
        this.type = type;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public CurrencyType getCurrencyType() {
        return currencyType;
    }

    public void setCurrencyType(CurrencyType currencyType) {
        this.currencyType = currencyType;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public RecurrenceIntervalUnit getIntervalUnit() {
        return intervalUnit;
    }

    public void setIntervalUnit(RecurrenceIntervalUnit recurrenceIntervalUnit) {
        this.intervalUnit = recurrenceIntervalUnit;
    }

    public int getRecurrenceInterval() {
        return recurrenceInterval;
    }

    public void setRecurrenceInterval(int recurrenceInterval) {
        this.recurrenceInterval = recurrenceInterval;
    }

    public LocalDate getNextExecutionDate() {
        return nextExecutionDate;
    }

    public void setNextExecutionDate(LocalDate nextExecutionDate) {
        this.nextExecutionDate = nextExecutionDate;
    }

    public boolean isActive() {
        return isActive;
    }

    public void setActive(boolean active) {
        isActive = active;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public TransactionTemplate getTemplate() {
        return template;
    }

    public void setTemplate(TransactionTemplate template) {
        this.template = template;
    }

    public Ledger getLedger() {
        return ledger;
    }

    public void setLedger(Ledger ledger) {
        this.ledger = ledger;
    }

    public Account getAccount() {
        return account;
    }

    public void setAccount(Account account) {
        this.account = account;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public boolean isHasEndDate() {
        return hasEndDate;
    }

    public void setHasEndDate(boolean hasEndDate) {
        this.hasEndDate = hasEndDate;
    }
}
