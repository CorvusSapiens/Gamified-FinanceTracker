# main.py
from fastapi import FastAPI, Query
from typing import List
from datetime import date
from decimal import Decimal

from app.models import Transaction, Category, ConsumptionAnalysisResult
from app.analysis import analyze_consumption
from app.ai_insight import generate_ai_insights

app = FastAPI(title="Finance Tracker AI Analysis")

# ---------------------------
# Mock database query functions
# ---------------------------
def get_transactions_for_user(user_id: int, start_date: date, end_date: date) -> List[Transaction]:
    """
    TODO: Replace this with actual DB call.
    """
    # Mock transactions
    mock_transactions = [
        Transaction(id=1, name="Lunch", type="EXPENSE", amount=Decimal("20.50"), currency_type="AUD", transaction_date=date.today(), category_id=1, ledger_id=1),
        Transaction(id=2, name="Movie", type="EXPENSE", amount=Decimal("50.00"), currency_type="AUD", transaction_date=date.today(), category_id=2, ledger_id=1),
        Transaction(id=3, name="Shoes", type="EXPENSE", amount=Decimal("200.00"), currency_type="AUD", transaction_date=date.today(), category_id=3, ledger_id=1),
        Transaction(id=4, name="Big Purchase", type="EXPENSE", amount=Decimal("1500.00"), currency_type="AUD", transaction_date=date.today(), category_id=3, ledger_id=1),
    ]
    # Filter by date
    return [txn for txn in mock_transactions if start_date <= txn.transaction_date <= end_date]

def get_categories_for_user(user_id: int) -> List[Category]:
    """
    TODO: Replace this with actual DB call.
    """
    return [
        Category(id=1, name="Food", is_active=True, transaction_type="EXPENSE"),
        Category(id=2, name="Entertainment", is_active=True, transaction_type="EXPENSE"),
        Category(id=3, name="Shopping", is_active=True, transaction_type="EXPENSE"),
    ]

# ---------------------------
# API route: analyze consumption with date range
# ---------------------------
@app.get("/api/v1/analyze/consumption")
def analyze_user_consumption(
    user_id: int = Query(..., description="User ID"),
    start_date: date = Query(..., description="Start date (YYYY-MM-DD)"),
    end_date: date = Query(..., description="End date (YYYY-MM-DD)")
):
    # Query transactions and categories
    transactions = get_transactions_for_user(user_id, start_date, end_date)
    categories = get_categories_for_user(user_id)

    # Analyze consumption
    analysis_result: ConsumptionAnalysisResult = analyze_consumption(transactions, categories)

    # Generate AI insights
    insights_text = generate_ai_insights(analysis_result)

    # Return analysis + AI insights
    return {
        "analysis": analysis_result.dict(),
        "ai_insights": insights_text
    }