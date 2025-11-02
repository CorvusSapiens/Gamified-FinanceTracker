# ai/__init__.py
from .insight import generate_ai_insights
from .client import client
from .prompts import build_analysis_prompt, get_ai_instructions
from .structured_output import create_structured_summary, format_structured_output

__all__ = [
    "generate_ai_insights",
    "client", 
    "build_analysis_prompt",
    "get_ai_instructions",
    "create_structured_summary",
    "format_structured_output"
]
