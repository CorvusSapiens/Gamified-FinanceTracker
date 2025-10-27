# simple_example.py
"""
Simplified usage example
Demonstrates how to use the simplified AI consumption analysis functionality
"""
from datetime import date
from decimal import Decimal
from models import Transaction, Category, TransactionType
from main_api import generate_ai_insight_for_frontend


def create_sample_data():
    """Create sample data"""
    # Create categories
    categories = [
        Category(id=1, name="Food", transaction_type=TransactionType.EXPENSE),
        Category(id=2, name="Entertainment", transaction_type=TransactionType.EXPENSE),
        Category(id=3, name="Shopping", transaction_type=TransactionType.EXPENSE),
    ]
    
    # CreateTransaction data
    transactions = [
        Transaction(
            name="Lunch",
            type=TransactionType.EXPENSE,
            amount=Decimal("25.00"),
            transaction_date=date.today(),
            category_id=1,
            ledger_id=1
        ),
        Transaction(
            name="Dinner",
            type=TransactionType.EXPENSE,
            amount=Decimal("45.00"),
            transaction_date=date.today(),
            category_id=1,
            ledger_id=1
        ),
        Transaction(
            name="Movie tickets",
            type=TransactionType.EXPENSE,
            amount=Decimal("30.00"),
            transaction_date=date.today(),
            category_id=2,
            ledger_id=1
        ),
        Transaction(
            name="Online shopping",
            type=TransactionType.EXPENSE,
            amount=Decimal("120.00"),
            transaction_date=date.today(),
            category_id=3,
            ledger_id=1
        ),
    ]
    
    return transactions, categories


def main():
    """Main function"""
    print("=== Simplified AI consumption analysis example ===\n")
    
    # Create sample data
    transactions, categories = create_sample_data()
    
    print("Transaction data:")
    for txn in transactions:
        print(f"- {txn.name}: ${txn.amount}")
    
    print(f"\nTotal spending: ${sum(txn.amount for txn in transactions)}")
    
    # GenerateAI insight
    print("\nGenerating AI insight...")
    insight = generate_ai_insight_for_frontend(transactions, categories)
    
    print("\nAI insight:")
    print(insight)


if __name__ == "__main__":
    main()
