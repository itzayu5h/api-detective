from utils.openai_client import get_openai_client
import logging

async def generate_react_hook(typescript_types: str, root_name: str) -> str:
    client = get_openai_client()
    prompt = f"""Given these TypeScript interfaces:
{typescript_types}
Generate a React custom hook called use{root_name}.
Use useState and useEffect.
Use native fetch.
Handle loading (boolean) and error (string|null) states.
Return {{ data, loading, error }}.
Return only code. No explanation. No markdown.
"""
    try:
        response = await client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.2
        )
        code = response.choices[0].message.content.strip()
        if code.startswith("```") and code.endswith("```"):
            lines = code.split("\n")
            if lines[0].startswith("```"):
                lines = lines[1:]
            if lines[-1].startswith("```"):
                lines = lines[:-1]
            code = "\n".join(lines)
        return code
    except Exception as e:
        logging.error(f"Failed to generate hook: {e}")
        return f"""import {{ useState, useEffect }} from 'react';
// Fallback hook because AI generation failed.
export function use{root_name}(url: string) {{
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {{
    const fetchData = async () => {{
      try {{
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        const json = await response.json();
        setData(json);
      }} catch (err: any) {{
        setError(err.message);
      }} finally {{
        setLoading(false);
      }}
    }};
    fetchData();
  }}, [url]);

  return {{ data, loading, error }};
}}"""
