import json
from utils.openai_client import get_openai_client
import logging

async def generate_docs(json_data: dict | list, typescript_types: str) -> str:
    client = get_openai_client()
    json_str = json.dumps(json_data)[:2000] # truncate to avoid huge prompts
    prompt = f"""Given this JSON:
{json_str}

And these interfaces:
{typescript_types}

Generate markdown API documentation.
Include: description, field table (Field|Type|Description), TypeScript usage example, notes.
Return only markdown. No explanation.
"""
    try:
        response = await client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.2
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        logging.error(f"Failed to generate docs: {e}")
        return "# API Documentation\n\nAuto-generation failed. Please see the TypeScript types for details."
