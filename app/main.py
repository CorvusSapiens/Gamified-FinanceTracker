# main.py
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from typing import List
from datetime import date
from decimal import Decimal
import os

from models import Transaction, Category, ConsumptionAnalysisResult
from ai import generate_consumption_insight

app = FastAPI(title="Finance Tracker AI Analysis")
cors_urls = os.getenv("CORS_DOMAINS", "http://localhost:5173")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_urls.split(","),  # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods
    allow_headers=["*"],  # Allow all headers
)

# ---------------------------
# Mock database query functions
# ---------------------------
def get_transactions_for_user(user_id: int, start_date: date, end_date: date) -> List[Transaction]:
    """
    TODO: Replace this with actual DB call.
    """
    # Mock transactions
    mock_transactions = [
        Transaction(id=1, name="Lunch", type="EXPENSE", amount=Decimal("20.50"), transaction_date=date.today(), category_id=1, ledger_id=1),
        Transaction(id=2, name="Movie", type="EXPENSE", amount=Decimal("50.00"), transaction_date=date.today(), category_id=2, ledger_id=1),
        Transaction(id=3, name="Shoes", type="EXPENSE", amount=Decimal("200.00"), transaction_date=date.today(), category_id=3, ledger_id=1),
        Transaction(id=4, name="Big Purchase", type="EXPENSE", amount=Decimal("1500.00"), transaction_date=date.today(), category_id=3, ledger_id=1),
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

    # Generate AI insights directly from transactions and categories
    insights_text = generate_consumption_insight(transactions, categories)

    # Return AI insights
    return {
        "ai_insights": insights_text,
        "transaction_count": len(transactions),
        "date_range": {
            "start_date": start_date.isoformat(),
            "end_date": end_date.isoformat()
        }
    }

@app.get("/health")
def health_check():
    """Health check endpoint for Docker"""
    return {"status": "healthy"}

# ---------------------------
# Start server
# ---------------------------
if __name__ == "__main__":
    print("🚀 Starting FastAPI server at http://127.0.0.1:8000 ...")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)