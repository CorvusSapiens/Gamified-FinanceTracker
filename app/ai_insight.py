import os
from openai import OpenAI
from app.models import ConsumptionAnalysisResult

from dotenv import load_dotenv
load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# ---------------------------
# Function: generate AI insights (new Responses API)
# ---------------------------
def generate_ai_insights(analysis: ConsumptionAnalysisResult) -> str:
    # Step 1: Prepare prompt text
    prompt = f"Total spent: {analysis.total_spent}\n\n"
    prompt += "Category breakdown:\n"
    for cat in analysis.category_summary:
        prompt += f"- {cat.category_name}: {cat.total_spent} ({cat.spend_ratio * 100:.1f}%)\n"
    if analysis.anomalies:
        prompt += "\nDetected unusual transactions:\n"
        for anomaly in analysis.anomalies:
            prompt += f"- Transaction ID {anomaly.transaction_id}: {anomaly.reason}\n"
    prompt += ("\nAnalyse the user's consumption behaviour (Comment categories, remind abnormalities, analyse the "
               "total expenditure amount, etc.),"
               "choose the most valuable, and output 2-4 short, cute and professional sentences.Use consumption time "
               "and category to refer to expenditure, not Transaction ID.")

    # Step 2: Call the Responses API
    try:
        response = client.responses.create(
            model="gpt-5-mini",
            instructions="You are a lovely and warm financial agent. You have known the user for a long time and are "
                         "very concerned about the user's consumption habits. Speak warmly, but remain helpful. Use "
                         "more facial expressions makes your tone more cute. Use"
                         "natural, fluent, and use more short sentences. NO DASHES.",
            input=prompt,
            reasoning={"effort": "medium"},
        )

        # Step 3: Extract text output
        ai_message = response.output_text
        if not ai_message:
            ai_message = "AI did not return a valid response."
    except Exception as e:
        ai_message = f"AI call failed: {str(e)}"

    return ai_message


# ---------------------------
# Example usage (for testing)
# ---------------------------
if __name__ == "__main__":
    from decimal import Decimal
    from app.models import CategorySpendSummary, TransactionAnomaly, ConsumptionAnalysisResult

    mock_analysis = ConsumptionAnalysisResult(
        total_spent=Decimal("1250.00"),
        category_summary=[
            CategorySpendSummary(category_id=1, category_name="Food", total_spent=Decimal("500.00"), spend_ratio=0.4),
            CategorySpendSummary(category_id=2, category_name="Entertainment", total_spent=Decimal("250.00"), spend_ratio=0.2),
            CategorySpendSummary(category_id=3, category_name="Shopping", total_spent=Decimal("500.00"), spend_ratio=0.4),
        ],
        anomalies=[
            TransactionAnomaly(transaction_id=101, reason="High spending: 1200")
        ],
        insights=["Highest spending category is Shopping."]
    )

    insights = generate_ai_insights(mock_analysis)
    print("AI Insights:\n", insights)