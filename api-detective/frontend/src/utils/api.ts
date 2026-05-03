const API_URL = import.meta.env.PROD ? (import.meta.env.PUBLIC_API_URL || "") : "http://localhost:8000";

export async function analyzeJson(jsonString: string) {
  const response = await fetch(`${API_URL}/api/analyze-json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: "API",
      json_data: JSON.parse(jsonString),
    }),
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}

export async function analyzeUrl(url: string, headers: { key: string; value: string }[]) {
  const headerDict: Record<string, string> = {};
  for (const h of headers) {
    if (h.key && h.value) {
      headerDict[h.key] = h.value;
    }
  }

  const response = await fetch(`${API_URL}/api/analyze-url`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      url,
      method: "GET",
      headers: headerDict,
      name: "API",
    }),
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}
