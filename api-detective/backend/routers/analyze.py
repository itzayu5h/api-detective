import time
from fastapi import APIRouter, Request, Depends
from models.schemas import AnalyzeJsonRequest, AnalyzeUrlRequest, AnalyzeResponse
from utils.rate_limiter import rate_limiter
from services.type_generator import generate_typescript_types
from services.hook_generator import generate_react_hook
from services.docs_generator import generate_docs
from services.json_mapper import map_json
from services.url_fetcher import fetch_url

router = APIRouter()

def check_rate_limit(request: Request):
    rate_limiter.check(request)

@router.post("/api/analyze-json", response_model=AnalyzeResponse, dependencies=[Depends(check_rate_limit)])
async def analyze_json(req: AnalyzeJsonRequest):
    start_time = time.time()
    
    ts_types, interfaces = generate_typescript_types(req.json_data, req.name)
    hook_code = await generate_react_hook(ts_types, req.name)
    docs = await generate_docs(req.json_data, ts_types)
    jmap = map_json(req.json_data)
    
    proc_time = int((time.time() - start_time) * 1000)
    
    return AnalyzeResponse(
        typescript_types=ts_types,
        react_hook=hook_code,
        documentation=docs,
        json_map=jmap,
        interface_names=interfaces,
        processing_time_ms=proc_time
    )

@router.post("/api/analyze-url", response_model=AnalyzeResponse, dependencies=[Depends(check_rate_limit)])
async def analyze_url(req: AnalyzeUrlRequest):
    start_time = time.time()
    
    json_data = await fetch_url(req.url, req.method, req.headers)
    
    ts_types, interfaces = generate_typescript_types(json_data, req.name)
    hook_code = await generate_react_hook(ts_types, req.name)
    docs = await generate_docs(json_data, ts_types)
    jmap = map_json(json_data)
    
    proc_time = int((time.time() - start_time) * 1000)
    
    return AnalyzeResponse(
        typescript_types=ts_types,
        react_hook=hook_code,
        documentation=docs,
        json_map=jmap,
        interface_names=interfaces,
        processing_time_ms=proc_time
    )
