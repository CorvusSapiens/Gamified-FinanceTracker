# models/__init__.py
"""
Data models module

Provides definitions for all data models, including:
- Base models and enums
- Transaction related models
- Analysis related models
"""

# Base models and enums
from .base import (
    TransactionType, PeriodType, DeviationType, SignificanceLevel,
    BaseEntity, TimestampedModel
)

# Transaction related models
from .transaction import (
    Category, Ledger, Transaction
)

# Analysis related models
from .analysis import (
    CategorySpendSummary, TransactionAnomaly, ConsumptionAnalysisResult,
    CategoryPattern, SpendingTrend, AnomalyThreshold, ConsumptionPattern,
    DeviationAnalysis, PatternComparison, PatternLearningConfig
)

# Export all models for easy importing
__all__ = [
    # Base
    "TransactionType", "PeriodType", "DeviationType", "SignificanceLevel",
    "BaseEntity", "TimestampedModel",
    
    # Transaction
    "Category", "Ledger", "Transaction",
    
    # Analysis
    "CategorySpendSummary", "TransactionAnomaly", "ConsumptionAnalysisResult",
    "CategoryPattern", "SpendingTrend", "AnomalyThreshold", "ConsumptionPattern",
    "DeviationAnalysis", "PatternComparison", "PatternLearningConfig"
]
