# analysis.py
from typing import List
from decimal import Decimal
from collections import defaultdict
from app.models import Transaction, Category, ConsumptionAnalysisResult, CategorySpendSummary, TransactionAnomaly


# ---------------------------
# Function: aggregate spending by category
# ---------------------------
def analyze_consumption(transactions: List[Transaction], categories: List[Category]) -> ConsumptionAnalysisResult:
    # Initialize total spent counter
    total_spent = Decimal("0.00")

    # Initialize category aggregation dictionary: {category_id: total_spent}
    category_totals = defaultdict(Decimal)

    # Initialize list for potential anomalies
    anomalies: List[TransactionAnomaly] = []

    # ---------------------------
    # Step 1: Aggregate spending and detect anomalies
    # ---------------------------
    for txn in transactions:
        if txn.type != txn.type.EXPENSE:
            continue
        total_spent += txn.amount

        category_totals[txn.category_id] += txn.amount

        # Simple anomaly detection: unusually large transaction
        if txn.amount > Decimal("1000"):  # Threshold can be adjusted
            anomalies.append(TransactionAnomaly(
                transaction_id=txn.id,
                reason=f"High spending: {txn.amount}"
            ))

    # ---------------------------
    # Step 2: Build category summaries
    # ---------------------------
    category_summary: List[CategorySpendSummary] = []
    category_lookup = {cat.id: cat for cat in categories}

    for cat_id, spent in category_totals.items():
        cat = category_lookup.get(cat_id)
        if not cat:
            continue

        # Compute spend ratio for this category
        ratio = float(spent / total_spent) if total_spent > 0 else 0.0

        category_summary.append(CategorySpendSummary(
            category_id=cat.id,
            category_name=cat.name,
            total_spent=spent,
            spend_ratio=ratio
        ))

    # ---------------------------
    # Step 3: Generate basic insights
    # ---------------------------
    insights: List[str] = []

    # Top spending category
    if category_summary:
        top_category = max(category_summary, key=lambda x: x.total_spent)
        insights.append(f"Your highest spending category is {top_category.category_name} "
                        f"with {top_category.total_spent} spent, "
                        f"accounting for {top_category.spend_ratio * 100:.1f}% of total expenses.")

    # Anomaly summary
    if anomalies:
        insights.append(f"There are {len(anomalies)} unusually high transactions detected.")

    # ---------------------------
    # Step 4: Build final analysis result
    # ---------------------------
    result = ConsumptionAnalysisResult(
        total_spent=total_spent,
        category_summary=category_summary,
        anomalies=anomalies,
        insights=insights
    )

    return result