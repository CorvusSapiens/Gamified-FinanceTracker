# main.py
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from typing import List
from datetime import date
import os

from models import Transaction, Category
from ai import generate_consumption_insight
from db import get_transactions_for_user, get_categories_for_user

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
# API route: analyze consumption with date range
# ---------------------------
@app.get("/api/v1/analyze/consumption")
def analyze_user_consumption(
    user_id: int = Query(..., description="User ID"),
    start_date: date = Query(..., description="Start date (YYYY-MM-DD)"),
    end_date: date = Query(..., description="End date (YYYY-MM-DD)")
):
    """
    Analyze user consumption and generate AI insights
    
    Queries transactions and categories from database and generates AI insights
    """
    try:
        # Query transactions and categories from database
        transactions = get_transactions_for_user(user_id, start_date, end_date)
        categories = get_categories_for_user(user_id)

        # Check if there are any transactions
        if not transactions or len(transactions) == 0:
            # Return fallback message if no transactions
            return {
                "ai_insights": "You don't have any transactions yet. Start your first record!",
                "transaction_count": 0,
                "date_range": {
                    "start_date": start_date.isoformat(),
                    "end_date": end_date.isoformat()
                }
            }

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
    except Exception as e:
        # Return error response
        return {
            "ai_insights": f"Error generating insights: {str(e)}",
            "transaction_count": 0,
            "date_range": {
                "start_date": start_date.isoformat(),
                "end_date": end_date.isoformat()
            },
            "error": str(e)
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