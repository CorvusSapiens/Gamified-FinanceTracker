package com.elec5619p5g1.finance_tracker.seed;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.elec5619p5g1.finance_tracker.Entity.Account;
import com.elec5619p5g1.finance_tracker.Entity.Category;
import com.elec5619p5g1.finance_tracker.Entity.CategoryBudget;
import com.elec5619p5g1.finance_tracker.Entity.Goods;
import com.elec5619p5g1.finance_tracker.Entity.Ledger;
import com.elec5619p5g1.finance_tracker.Entity.Theme;
import com.elec5619p5g1.finance_tracker.Entity.Transaction;
import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.CurrencyType;
import com.elec5619p5g1.finance_tracker.Enum.TransactionType;
import com.elec5619p5g1.finance_tracker.Repository.CategoryBudgetRepository;
import com.elec5619p5g1.finance_tracker.Repository.GoodsRepository;
import com.elec5619p5g1.finance_tracker.Repository.ThemeRepository;
import com.elec5619p5g1.finance_tracker.Repository.TransactionRepository;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;
import com.elec5619p5g1.finance_tracker.Services.AccountService;
import com.elec5619p5g1.finance_tracker.Services.CategoryService;
import com.elec5619p5g1.finance_tracker.Services.LedgerService;
import com.elec5619p5g1.finance_tracker.Services.UserService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class SeedDataGenerator {
    private final UserService userService;
    private final CategoryService categoryService;
    private final LedgerService ledgerService;
    private final AccountService accountService;
    private final TransactionRepository transactionRepository;
    private final CategoryBudgetRepository categoryBudgetRepository;
    private final UserRepository userRepository;
    private final ThemeRepository themeRepository;
    private final GoodsRepository goodsRepository;

    @Value("${app.seed.demo-user.username:demo}")
    private String demoUsername;

    @Transactional
    public void generateSeedData() {
        log.info("Starting seed data generation...");

        try {
            // Check if demo user already exists
            Optional<User> existingUser = userService.findByUsername(demoUsername);
            if (existingUser.isPresent()) {
                log.warn("Demo user '{}' already exists. Skipping seed data generation.", demoUsername);
                throw new IllegalStateException("Demo user already exists. Cannot generate seed data.");
            }

            // Create demo user
            User demoUser = createDemoUser();
            log.info("Created demo user: {}", demoUsername);

            // Assign default categories to user
            categoryService.impartUserDefaultCategories(demoUser);
            log.info("Assigned default categories to demo user");

            // Get categories
            List<Category> expenseCategories = getCategoriesByType(TransactionType.EXPENSE);
            List<Category> incomeCategories = getCategoriesByType(TransactionType.INCOME);

            // Create accounts
            Account savingsAccount = accountService.create(
                    demoUser.getId(),
                    "Savings Account",
                    new BigDecimal("5000.00"),
                    CurrencyType.AUD,
                    false,
                    null
            );

            Account checkingAccount = accountService.create(
                    demoUser.getId(),
                    "Checking Account",
                    new BigDecimal("1200.00"),
                    CurrencyType.AUD,
                    false,
                    null
            );

            Account creditCard = accountService.create(
                    demoUser.getId(),
                    "Credit Card",
                    new BigDecimal("0.00"),
                    CurrencyType.AUD,
                    true,
                    "4532-****-****-1234"
            );

            log.info("Created 3 accounts for demo user");

            // Create ledger
            Ledger mainLedger = ledgerService.createNewLedger(demoUser.getId(), "Main Ledger", "personal");
            mainLedger.setBudget(new BigDecimal("3000.00")); // Monthly budget
            ledgerService.save(mainLedger);
            log.info("Created ledger: {}", mainLedger.getName());

            // Generate transactions for the past 2 weeks, ensuring cover the current week
            LocalDate endDate = LocalDate.now();
            LocalDate startDate = endDate.minusDays(13); // 14 days total (including today)
            
            LocalDate today = LocalDate.now();
            int dayOfWeek = today.getDayOfWeek().getValue(); // 1=Monday, 7=Sunday
            int daysToMonday = dayOfWeek - 1; // 0 for Monday, 6 for Sunday
            LocalDate currentWeekMonday = today.minusDays(daysToMonday);
            if (startDate.isAfter(currentWeekMonday)) {
                startDate = currentWeekMonday; // Start from current week's Monday
            }

            generateTransactions(
                    demoUser,
                    mainLedger,
                    Arrays.asList(savingsAccount, checkingAccount, creditCard),
                    expenseCategories,
                    incomeCategories,
                    startDate,
                    endDate
            );

            // Set category budgets
            setCategoryBudgets(mainLedger, expenseCategories);

            Goods demoGoods = createDemoGoods();
            Theme theme = createDemoUITheme(demoGoods);
            demoGoods.setTheme(theme);
            goodsRepository.save(demoGoods);

            log.info("Seed data generation completed successfully!");
            log.info("Demo user credentials: username={}, password=demo123", demoUsername);

        } catch (IllegalStateException e) {
            // Re-throw IllegalStateException (e.g., user already exists)
            throw e;
        } catch (Exception e) {
            log.error("Error generating seed data", e);
            throw new RuntimeException("Failed to generate seed data: " + e.getMessage(), e);
        }
    }

    private User createDemoUser() {
        User user = userService.createUser(demoUsername, demoUsername + "@demo.com", "demo123");
        user.setFirstName("Demo");
        user.setLastName("User");
        user.setIsActive(true);
        user.setDefaultCurrencyType(CurrencyType.AUD);
        return userRepository.save(user);
    }

    private List<Category> getCategoriesByType(TransactionType type) {
        List<Category> categories = new ArrayList<>();
        String[] categoryNames = type == TransactionType.EXPENSE
                ? categoryService.expenseDefaultCategories
                : categoryService.incomeDefaultCategories;

        for (String name : categoryNames) {
            categoryService.findByNameAndTransactionType(name, type)
                    .ifPresent(categories::add);
        }
        return categories;
    }

    private void generateTransactions(
            User user,
            Ledger ledger,
            List<Account> accounts,
            List<Category> expenseCategories,
            List<Category> incomeCategories,
            LocalDate startDate,
            LocalDate endDate) {

        Random random = new Random(42); // Fixed seed for reproducible data
        List<Transaction> transactions = new ArrayList<>();

        // Track account balances
        Map<Account, BigDecimal> accountBalances = new HashMap<>();
        for (Account account : accounts) {
            accountBalances.put(account, account.getBalance());
        }

        // Generate transactions for each day
        LocalDate currentDate = startDate;
        while (!currentDate.isAfter(endDate)) {
            int dayOfWeek = currentDate.getDayOfWeek().getValue(); // 1=Monday, 7=Sunday

            // Generate income (less frequent - maybe 1-2 times per week)
            if (random.nextDouble() < 0.15) { // 15% chance of income on any given day
                Transaction incomeTransaction = generateIncomeTransaction(user, ledger, accounts, incomeCategories, currentDate, random, accountBalances);
                if (incomeTransaction != null) {
                    transactions.add(incomeTransaction);
                }
            }

            // Generate expenses (more frequent - 1-4 per day)
            int expenseCount = generateExpenseCount(dayOfWeek, random);
            for (int i = 0; i < expenseCount; i++) {
                Transaction transaction = generateExpenseTransaction(
                        user, ledger, accounts, expenseCategories, currentDate, random, accountBalances
                );
                if (transaction != null) {
                    transactions.add(transaction);
                }
            }

            currentDate = currentDate.plusDays(1);
        }

        // Save all transactions
        transactionRepository.saveAll(transactions);
        log.info("Generated {} transactions for the period {} to {}", 
                transactions.size(), startDate, endDate);

        // Update account balances
        for (Account account : accounts) {
            account.setBalance(accountBalances.get(account));
            accountService.save(account);
        }
    }

    private int generateExpenseCount(int dayOfWeek, Random random) {
        // Weekends have more expenses
        if (dayOfWeek == 6 || dayOfWeek == 7) { // Saturday or Sunday
            return random.nextInt(3) + 2; // 2-4 expenses
        } else {
            return random.nextInt(3) + 1; // 1-3 expenses
        }
    }

    private Transaction generateIncomeTransaction(
            User user,
            Ledger ledger,
            List<Account> accounts,
            List<Category> incomeCategories,
            LocalDate date,
            Random random,
            Map<Account, BigDecimal> accountBalances) {

        if (incomeCategories.isEmpty()) return null;

        Category category = incomeCategories.get(random.nextInt(incomeCategories.size()));
        Account account = accounts.get(0); // Usually goes to savings or checking

        // Income amounts
        BigDecimal amount;
        String name;
        switch (category.getName()) {
            case "Salary" -> {
                amount = new BigDecimal("3500.00");
                name = "Monthly Salary";
            }
            case "Scholarship" -> {
                amount = new BigDecimal("1200.00");
                name = "University Scholarship";
            }
            case "Bonus" -> {
                amount = new BigDecimal("500.00");
                name = "Performance Bonus";
            }
            case "Investment" -> {
                amount = new BigDecimal("150.00").add(
                        new BigDecimal(random.nextDouble() * 200).setScale(2, RoundingMode.HALF_UP)
                );
                name = "Investment Returns";
            }
            default -> {
                amount = new BigDecimal("200.00").add(
                        new BigDecimal(random.nextDouble() * 300).setScale(2, RoundingMode.HALF_UP)
                );
                name = "Other Income";
            }
        }

        return createTransaction(user, ledger, account, category, TransactionType.INCOME, name, amount, date, accountBalances);
    }

    private Transaction generateExpenseTransaction(
            User user,
            Ledger ledger,
            List<Account> accounts,
            List<Category> expenseCategories,
            LocalDate date,
            Random random,
            Map<Account, BigDecimal> accountBalances) {

        if (expenseCategories.isEmpty()) return null;

        Category category = expenseCategories.get(random.nextInt(expenseCategories.size()));
        
        // Select account based on category (some expenses use credit card more often)
        Account account = switch (category.getName()) {
            case "Shopping", "Entertainment" -> accounts.get(random.nextInt(3)); // Can use any account
            case "Rent" -> accounts.get(0); // Usually checking or savings
            default -> accounts.get(random.nextInt(2) + 1); // Checking or credit card
        };

        // Generate realistic amounts based on category
        BigDecimal amount = generateExpenseAmount(category.getName(), random);
        String name = generateTransactionName(category.getName(), random);

        // Check if account has enough balance (for non-credit accounts)
        if (!account.isCard() && accountBalances.get(account).compareTo(amount) < 0) {
            // Use a different account or reduce amount
            account = accounts.stream()
                    .filter(acc -> acc.isCard() || accountBalances.get(acc).compareTo(amount) >= 0)
                    .findFirst()
                    .orElse(accounts.get(2)); // Default to credit card
        }

        return createTransaction(user, ledger, account, category, TransactionType.EXPENSE, name, amount, date, accountBalances);
    }

    private BigDecimal generateExpenseAmount(String categoryName, Random random) {
        return switch (categoryName) {
            case "Rent" -> new BigDecimal("1200.00"); // Fixed rent
            case "Food" -> new BigDecimal("15.00").add(
                    new BigDecimal(random.nextDouble() * 45).setScale(2, RoundingMode.HALF_UP)
            ); // $15-$60
            case "Grocery" -> new BigDecimal("30.00").add(
                    new BigDecimal(random.nextDouble() * 120).setScale(2, RoundingMode.HALF_UP)
            ); // $30-$150
            case "Shopping" -> new BigDecimal("25.00").add(
                    new BigDecimal(random.nextDouble() * 175).setScale(2, RoundingMode.HALF_UP)
            ); // $25-$200
            case "Entertainment" -> new BigDecimal("20.00").add(
                    new BigDecimal(random.nextDouble() * 80).setScale(2, RoundingMode.HALF_UP)
            ); // $20-$100
            case "Loan" -> new BigDecimal("300.00"); // Fixed loan payment
            case "Debt" -> new BigDecimal("150.00").add(
                    new BigDecimal(random.nextDouble() * 100).setScale(2, RoundingMode.HALF_UP)
            ); // $150-$250
            default -> new BigDecimal("10.00").add(
                    new BigDecimal(random.nextDouble() * 90).setScale(2, RoundingMode.HALF_UP)
            ); // $10-$100
        };
    }

    private String generateTransactionName(String categoryName, Random random) {
        Map<String, List<String>> nameMap = new HashMap<>();
        nameMap.put("Food", Arrays.asList("Lunch at Cafe", "Dinner", "Breakfast", "Coffee", "Fast Food", "Restaurant"));
        nameMap.put("Grocery", Arrays.asList("Woolworths", "Coles", "Local Market", "Supermarket", "Grocery Shopping"));
        nameMap.put("Shopping", Arrays.asList("Amazon Purchase", "Clothing Store", "Electronics", "Online Shopping", "Department Store"));
        nameMap.put("Entertainment", Arrays.asList("Movie Tickets", "Concert", "Netflix Subscription", "Spotify", "Game Purchase"));
        nameMap.put("Rent", Arrays.asList("Monthly Rent", "Apartment Rent"));
        nameMap.put("Loan", Arrays.asList("Car Loan Payment", "Student Loan", "Personal Loan"));
        nameMap.put("Debt", Arrays.asList("Credit Card Payment", "Debt Repayment"));
        nameMap.put("Others", Arrays.asList("Miscellaneous Expense", "Other Purchase"));

        List<String> names = nameMap.getOrDefault(categoryName, Arrays.asList(categoryName + " Expense"));
        return names.get(random.nextInt(names.size()));
    }

    private Transaction createTransaction(
            User user,
            Ledger ledger,
            Account account,
            Category category,
            TransactionType type,
            String name,
            BigDecimal amount,
            LocalDate date,
            Map<Account, BigDecimal> accountBalances) {

        Transaction transaction = new Transaction(
                type,
                name,
                amount,
                CurrencyType.AUD,
                date,
                user,
                ledger,
                category,
                account
        );

        // Update account balance in memory
        BigDecimal currentBalance = accountBalances.get(account);
        if (type == TransactionType.INCOME) {
            accountBalances.put(account, currentBalance.add(amount));
        } else {
            accountBalances.put(account, currentBalance.subtract(amount));
        }

        // Update ledger and account balances (these will be persisted when transaction is saved)
        ledgerService.updateMoney(ledger, amount, type);
        accountService.updateMoney(account, amount, type);

        return transaction;
    }

    private void setCategoryBudgets(Ledger ledger, List<Category> expenseCategories) {
        Map<String, BigDecimal> budgetMap = new HashMap<>();
        budgetMap.put("Food", new BigDecimal("400.00"));
        budgetMap.put("Grocery", new BigDecimal("350.00"));
        budgetMap.put("Shopping", new BigDecimal("500.00"));
        budgetMap.put("Entertainment", new BigDecimal("300.00"));
        budgetMap.put("Rent", new BigDecimal("1200.00"));
        budgetMap.put("Loan", new BigDecimal("300.00"));
        budgetMap.put("Debt", new BigDecimal("200.00"));
        budgetMap.put("Others", new BigDecimal("200.00"));

        for (Category category : expenseCategories) {
            BigDecimal budget = budgetMap.getOrDefault(category.getName(), new BigDecimal("100.00"));
            CategoryBudget categoryBudget = new CategoryBudget();
            categoryBudget.setLedger(ledger);
            categoryBudget.setCategory(category);
            categoryBudget.setBudget(budget);
            categoryBudgetRepository.save(categoryBudget);
        }

        log.info("Set category budgets for {} categories", expenseCategories.size());
    }

    private Goods createDemoGoods() {
        Goods goods = new Goods();
        goods.setTitle("Chiikawa");
        goods.setDescription("Chiikawa Theme UI");
        goods.setPrice(0);
        goods.setPreviewImgSrc("/images/ChiiTheme.png");
        return goodsRepository.save(goods);
    }

    private Theme createDemoUITheme(Goods goods) {
        Theme theme = new Theme();
        theme.setName("Demo UI");
        theme.setGoods(goods);
        themeRepository.save(theme);
        return theme;
    }
}

