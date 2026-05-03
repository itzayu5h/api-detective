FROM node:22-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
# Build the frontend, using /api as PUBLIC_API_URL so it hits the same origin
RUN PUBLIC_API_URL="" npm run build

FROM python:3.11-slim
WORKDIR /app

# Copy python requirements
COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend source
COPY backend/ ./

# Copy built frontend static files to backend/static
COPY --from=frontend-builder /app/frontend/dist ./static

# Expose port (Cloud Run uses 8080 by default)
ENV PORT=8080
EXPOSE $PORT

# Command to run the application
CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT} --proxy-headers --forwarded-allow-ips='*'"]
