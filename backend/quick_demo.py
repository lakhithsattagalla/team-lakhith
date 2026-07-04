import json
from datetime import datetime


def sample_output():
    return {
        "health": {"status": "ok", "service": "EngineerAI Copilot", "time": datetime.utcnow().isoformat() + "Z"},
        "modules": {
            "capabilities": [
                "Document Q&A",
                "Technical report generation",
                "Code explanation and debugging",
                "CSV analytics and trend insights",
                "Autonomous workflow automation",
                "Personalized learning recommendations",
            ]
        },
        "chat_example": {
            "user_message": "How do I optimize this Python loop for performance?",
            "reply": "EngineerAI Copilot response: Consider using list comprehensions, built-in functions like map/filter, and avoid heavy operations inside the loop. Profile with cProfile and optimize hotspots."
        },
        "ingest_example": {
            "filename": "example.csv",
            "analysis": {"chunks": 1, "stored": True, "summary": "Sample CSV with 3 columns. Key insight: increasing trend."}
        },
        "analytics_example": {
            "dataset": "example.csv",
            "insights": ["Momentum rising", "Seasonal pattern available", "Consider A/B test"]
        },
    }


if __name__ == "__main__":
    out = sample_output()
    print(json.dumps(out, indent=2))
