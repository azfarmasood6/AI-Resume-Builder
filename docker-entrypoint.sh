#!/bin/sh
set -e

echo "🚀 Starting AI Resume Builder..."

# Start Ollama in background
echo "📦 Starting Ollama AI service..."
ollama serve &
OLLAMA_PID=$!

# Wait for Ollama to be ready
echo "⏳ Waiting for Ollama to start..."
sleep 10

# Check if Ollama is running
MAX_RETRIES=5
RETRY_COUNT=0
while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
    if curl -f http://localhost:11434/api/tags > /dev/null 2>&1; then
        echo "✅ Ollama is running"
        
        # Pull the model if not already present
        echo "📥 Checking for llava:7b model..."
        ollama pull llava:7b || echo "⚠️  Model pull failed, continuing anyway..."
        break
    else
        RETRY_COUNT=$((RETRY_COUNT + 1))
        echo "⏳ Waiting for Ollama... ($RETRY_COUNT/$MAX_RETRIES)"
        sleep 5
    fi
done

if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
    echo "⚠️  Warning: Ollama might not be ready, but continuing..."
fi

# Start Next.js application
echo "🌐 Starting Next.js application..."
exec node server.js

