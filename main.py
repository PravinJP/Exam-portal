from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import google.generativeai as genai
import json
import re

app = FastAPI(title="GenAI Coding Assessment Generator")

# -----------------------------
# Configure Gemini
# -----------------------------
genai.configure(api_key="AIzaSyDA26OH22PIUhDaxuE3NuEyTDVyOdITP2k")  # Replace with your Gemini API key

# -----------------------------
# Pydantic Models
# -----------------------------
class CodingAssessmentRequest(BaseModel):
    num_coding_questions: int
    difficulty: str
    topics: list[str]
    language: str = "python"

# -----------------------------
# Root Endpoint
# -----------------------------
@app.get("/")
def root():
    return {"message": "✅ GenAI Coding Assessment Module is running!"}

# -----------------------------
# Generate Coding Questions Only
# -----------------------------
@app.post("/generate_coding_assessment")
def generate_coding_assessment(req: CodingAssessmentRequest):
    prompt = f"""
    You are an AI assessment creator.

    Generate {req.num_coding_questions} coding questions based on these topics: {req.topics}.
    Each question should have:
      - "title"
      - "problem_statement"
      - "constraints"
      - "topic"
      - "difficulty" = "{req.difficulty}"
      - "sample_test_cases" (visible to the user)
      - "hidden_test_cases" (for backend evaluation)
      - "language" = "{req.language}"

    Return the entire response as a **valid JSON object** with this structure:
    {{
        "coding_questions": [ ... ]
    }}
    """

    try:
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(prompt)
        raw_text = response.text.strip()

        # Clean code fences or formatting
        raw_text = re.sub(r"^```(?:json)?", "", raw_text)
        raw_text = re.sub(r"```$", "", raw_text)
        raw_text = raw_text.strip()

        # Remove dangling commas before closing braces/brackets
        raw_text = re.sub(r",\s*([\]}])", r"\1", raw_text)

        if not raw_text:
            raise HTTPException(status_code=500, detail="Gemini returned empty response.")

        # Try parsing JSON output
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
