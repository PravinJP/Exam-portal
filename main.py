from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import google.generativeai as genai
import json
import re

app = FastAPI(title="GenAI Assessment Generator")

# Configure Gemini
genai.configure(api_key="AIzaSyDA26OH22PIUhDaxuE3NuEyTDVyOdITP2k")  # Replace with your API key

# -----------------------------
# Pydantic Models
# -----------------------------
class AssessmentRequest(BaseModel):
    num_mcq_questions: int
    num_coding_questions: int
    difficulty: str
    topics: list[str]
    language: str = "python"

# -----------------------------
# Root Endpoint
# -----------------------------
@app.get("/")
def root():
    return {"message": "✅ GenAI Assessment Module is running!"}

# -----------------------------
# Generate MCQs + Coding Questions
# -----------------------------
@app.post("/generate_assessment")
def generate_assessment(req: AssessmentRequest):
    prompt = f"""
    You are generating an assessment.

    1. Generate {req.num_mcq_questions} multiple-choice questions:
       - Include: question, options (A-D), correct_answer, explanation, difficulty
       - Topics: {req.topics}
       - Difficulty: {req.difficulty}

    2. Generate {req.num_coding_questions} coding questions:
       - Include: title, problem_statement, constraints, topic, difficulty
       - Include: sample_test_cases (visible) and hidden_test_cases (for evaluation)
       - Language: {req.language}

    Return the result as a **single valid JSON object** with keys:
    - "mcq_questions": [ ... ]
    - "coding_questions": [ ... ]
    """

    try:
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(prompt)
        raw_text = response.text.strip()

        # Clean Markdown/code blocks
        raw_text = re.sub(r"^```(?:json)?", "", raw_text)
        raw_text = re.sub(r"```$", "", raw_text)
        raw_text = raw_text.strip()

        # Remove trailing commas in objects/arrays
        raw_text = re.sub(r",\s*([\]}])", r"\1", raw_text)

        if not raw_text:
            raise HTTPException(status_code=500, detail="Gemini returned empty response.")

        # Parse JSON
        try:
            result = json.loads(raw_text)
        except json.JSONDecodeError as e:
            raise HTTPException(
                status_code=500,
                detail=f"JSON parsing error: {str(e)}\nRaw response:\n{raw_text}"
            )

        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
