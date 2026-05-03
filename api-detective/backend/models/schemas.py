from pydantic import BaseModel
from typing import Dict, Any, List, Optional, Union

class AnalyzeJsonRequest(BaseModel):
    name: str = "API"
    json_data: Union[Dict[str, Any], List[Any]]

class AnalyzeUrlRequest(BaseModel):
    url: str
    method: str = "GET"
    headers: Dict[str, str] = {}
    name: str = "API"

class AnalyzeResponse(BaseModel):
    typescript_types: str
    react_hook: str
    documentation: str
    json_map: List[Dict[str, Any]]
    interface_names: List[str]
    processing_time_ms: int
