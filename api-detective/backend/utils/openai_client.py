import os
from openai import AsyncOpenAI

def get_openai_client():
    return AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
