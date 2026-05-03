import time
from fastapi import Request, HTTPException

# Simple in-memory rate limiter: 20 requests per minute per IP
class RateLimiter:
    def __init__(self, limit=20, window_sec=60):
        self.limit = limit
        self.window_sec = window_sec
        self.requests = {}

    def check(self, request: Request):
        forwarded_for = request.headers.get("x-forwarded-for")
        if forwarded_for:
            client_ip = forwarded_for.split(",")[0].strip()
        else:
            client_ip = request.client.host if request.client else "unknown"
        now = time.time()
        
        if client_ip not in self.requests:
            self.requests[client_ip] = []
            
        # Clean up old requests
        self.requests[client_ip] = [req_time for req_time in self.requests[client_ip] if now - req_time < self.window_sec]
        
        if len(self.requests[client_ip]) >= self.limit:
            raise HTTPException(status_code=429, detail="Rate limit exceeded. Try again in a moment.")
            
        self.requests[client_ip].append(now)

rate_limiter = RateLimiter()
