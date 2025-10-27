# historical_example.py
"""
Historical pattern learning example
Demonstrates how to use the enhanced AI consumption analysis with historical patterns
"""
from datetime import date, timedelta
from decimal import Decimal
from models import Transaction, Category, TransactionType, PeriodType
from main_api import generate_historical_ai_insight_for_frontend


def create_historical_data():
    """Create historical transaction data for pattern learning"""
    # Create categories
    categories = [
        Category(id=1, name="Food", transaction_type=TransactionType.EXPENSE),
        Category(id=2, name="Entertainment", transaction_type=TransactionType.EXPENSE),
        Category(id=3, name="Shopping", transaction_type=TransactionType.EXPENSE),
        Category(id=4, name="Transportation", transaction_type=TransactionType.EXPENSE),
    ]
    
    # Create historical transactions (past 3 months)
    historical_transactions = []
    base_date = date.today() - timedelta(days=90)
    
    # Week 1-12: Historical patterns
    for week in range(12):
        week_start = base_date + timedelta(weeks=week)
        
        # Food: $60-80 per week
        for day in range(3):
            historical_transactions.append(Transaction(
                name=f"Week {week+1} Food",
                type=TransactionType.EXPENSE,
                amount=Decimal("25.00"),
                transaction_date=week_start + timedelta(days=day),
                category_id=1,
                ledger_id=1
            ))
        
        # Entertainment: $30-50 per week
        historical_transactions.append(Transaction(
            name=f"Week {week+1} Entertainment",
            type=TransactionType.EXPENSE,
            amount=Decimal("40.00"),
            transaction_date=week_start + timedelta(days=2),
            category_id=2,
            ledger_id=1
        ))
        
        # Shopping: $100-150 per week
        historical_transactions.append(Transaction(
            name=f"Week {week+1} Shopping",
            type=TransactionType.EXPENSE,
            amount=Decimal("120.00"),
            transaction_date=week_start + timedelta(days=4),
            category_id=3,
            ledger_id=1
        ))
        
        # Transportation: $20-30 per week
        historical_transactions.append(Transaction(
            name=f"Week {week+1} Transportation",
            type=TransactionType.EXPENSE,
            amount=Decimal("25.00"),
            transaction_date=week_start + timedelta(days=6),
            category_id=4,
            ledger_id=1
        ))
    
    return historical_transactions, categories


def create_current_week_data():
    """Create current week transaction data (showing changes)"""
    categories = [
        Category(id=1, name="Food", transaction_type=TransactionType.EXPENSE),
        Category(id=2, name="Entertainment", transaction_type=TransactionType.EXPENSE),
        Category(id=3, name="Shopping", transaction_type=TransactionType.EXPENSE),
        Category(id=4, name="Transportation", transaction_type=TransactionType.EXPENSE),
    ]
    
    # Current week: Different spending patterns
    current_transactions = [
        # Food: Increased spending
        Transaction(
            name="Lunch",
            type=TransactionType.EXPENSE,
            amount=Decimal("35.00"),  # Higher than usual
            transaction_date=date.today() - timedelta(days=6),
            category_id=1,
            ledger_id=1
        ),
        Transaction(
            name="Dinner",
            type=TransactionType.EXPENSE,
            amount=Decimal("45.00"),  # Higher than usual
            transaction_date=date.today() - timedelta(days=5),
            category_id=1,
            ledger_id=1
        ),
        Transaction(
            name="Breakfast",
            type=TransactionType.EXPENSE,
            amount=Decimal("20.00"),
            transaction_date=date.today() - timedelta(days=4),
            category_id=1,
            ledger_id=1
        ),
        
        # Entertainment: Decreased spending
        Transaction(
            name="Movie",
            type=TransactionType.EXPENSE,
            amount=Decimal("15.00"),  # Lower than usual
            transaction_date=date.today() - timedelta(days=3),
            category_id=2,
            ledger_id=1
        ),
        
        # Shopping: New category spending
        Transaction(
            name="Online shopping",
            type=TransactionType.EXPENSE,
            amount=Decimal("200.00"),  # Much higher than usual
            transaction_date=date.today() - timedelta(days=2),
            category_id=3,
            ledger_id=1
        ),
        
        # Transportation: Missing (no transportation spending this week)
    ]
    
    return current_transactions, categories


def main():
    """Main function"""
    print("=== Historical Pattern Learning AI Analysis Example ===\n")
    
    # Create data
    historical_transactions, historical_categories = create_historical_data()
    current_transactions, current_categories = create_current_week_data()
    
    print("Historical data:")
    print(f"- Total historical transactions: {len(historical_transactions)}")
    print(f"- Time period: Past 3 months")
    print(f"- Categories: {[cat.name for cat in historical_categories]}")
    
    print("\nCurrent week data:")
    print(f"- Current week transactions: {len(current_transactions)}")
    for txn in current_transactions:
        print(f"  - {txn.name}: ${txn.amount}")
    
    print(f"\nTotal current week spending: ${sum(txn.amount for txn in current_transactions)}")
    
    # Generate historical AI insight
    print("\nGenerating historical pattern-based AI insight...")
    try:
        insight = generate_historical_ai_insight_for_frontend(
            user_id=1,
            current_transactions=current_transactions,
            historical_transactions=historical_transactions,
            categories=current_categories,
            period_type=PeriodType.WEEKLY
        )
        
        print("\nAI Historical Analysis:")
        print("=" * 50)
        print(insight)
        print("=" * 50)
        
    except Exception as e:
        print(f"Error: {e}")


if __name__ == "__main__":
    main()
