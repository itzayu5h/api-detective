import httpx
from fastapi import HTTPException

async def fetch_url(url: str, method: str = "GET", headers: dict = None) -> dict | list:
    if not url.startswith("https://") and not url.startswith("http://"):
        raise HTTPException(status_code=400, detail="URL must start with http:// or https://")
        
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.request(method, url, headers=headers)
            response.raise_for_status()
            
            content_type = response.headers.get("content-type", "")
            if "application/json" not in content_type.lower():
                raise HTTPException(status_code=400, detail=f"Expected JSON response, got {content_type}")
                
            return response.json()
    except httpx.TimeoutException:
        raise HTTPException(status_code=408, detail="Request to external API timed out")
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail=f"External API error: {e}")
    except httpx.RequestError as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch URL: {str(e)}")
