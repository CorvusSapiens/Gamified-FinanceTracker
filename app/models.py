from pydantic import BaseModel
from typing import List, Optional
from datetime import date, datetime
from decimal import Decimal
from enum import Enum

# ---------------------------
# Enum Model
# ---------------------------
class TransactionType(str, Enum):
    INCOME = "INCOME"
    EXPENSE = "EXPENSE"

# ---------------------------
# Category Model
# ---------------------------
class Category(BaseModel):
    id: int
    name: str
    is_active: bool = True
    transaction_type: TransactionType

# ---------------------------
# Ledger Model
# ---------------------------
class Ledger(BaseModel):
    id: int
    balance: Decimal
    expense: Decimal
    income: Decimal

# ---------------------------
# Transaction Model
# ---------------------------
class Transaction(BaseModel):
    id: Optional[int] = None
    name: str
    type: TransactionType
    amount: Decimal
    transaction_date: date
    category_id: int
    ledger_id: int
    note: Optional[str] = None

# ---------------------------
# AI outcome Model
# ---------------------------
class CategorySpendSummary(BaseModel):
    category_id: int
    category_name: str
    total_spent: Decimal
    spend_ratio: float

class TransactionAnomaly(BaseModel):
    transaction_id: int
    reason: str

class ConsumptionAnalysisResult(BaseModel):
    total_spent: Decimal
    category_summary: List[CategorySpendSummary]
    anomalies: List[TransactionAnomaly]
    insights: List[str]