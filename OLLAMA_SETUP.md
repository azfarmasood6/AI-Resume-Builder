# 🤖 Ollama AI Integration Setup Guide

## Overview
This resume builder uses **LLaVA 7B** - a vision model that can read images AND generate text!

---

## 📋 Prerequisites

### System Requirements
- **GPU:** RTX 3050 6GB (or similar)
- **RAM:** 32GB (you have this! ✅)
- **OS:** Windows/Linux/Mac

---

## 🚀 Step 1: Install Ollama

### Windows
```bash
# Download from official website
https://ollama.ai/download

# Or using winget
winget install Ollama.Ollama
```

### Linux/Mac
```bash
curl -fsSL https://ollama.ai/install.sh | sh
```

---

## 📦 Step 2: Download LLaVA Model

```bash
# Pull the vision model (7B - fits in 6GB VRAM)
ollama pull llava:7b

# Wait for download to complete (~4-5GB)
```

**Alternative models** (if you want to try):
```bash
# Smaller, faster (text only)
ollama pull deepseek-r1:1.5b

# Larger, better quality (text only)
ollama pull deepseek-r1:8b
```

---

## ⚙️ Step 3: Start Ollama Server

### Start the service
```bash
# Default port: 11434
ollama serve
```

**Keep this terminal open!** Ollama needs to run in the background.

### Verify it's running
```bash
# In another terminal
curl http://localhost:11434/api/tags
```

You should see a JSON response with available models.

---

## 🧪 Step 4: Test the Integration

1. **Start your Next.js app**
   ```bash
   npm run dev
   ```

2. **Go to dashboard:** `http://localhost:3000/dashboard`

3. **Look for the green status:**
   ```
   ✅ AI is ready
   ```

4. **Try the AI Generator:**
   - Type a prompt: "Create resume for John Doe, Software Engineer..."
   - Or upload an old resume image
   - Click "Generate Resume with AI"
   - Watch the magic happen! ✨

---

## 🔧 Troubleshooting

### ❌ "AI service is not available"
**Solution:**
```bash
# Make sure Ollama is running
ollama serve

# Check if model is installed
ollama list
```

### ❌ "Model not found"
**Solution:**
```bash
# Pull the model again
ollama pull llava:7b
```

### ❌ "Out of memory"
**Solution:**
```bash
# Use smaller model
ollama pull llava:7b-q4  # Quantized version (smaller)
```

### ❌ Slow responses
**Tips:**
- Close other GPU-intensive apps
- Use smaller model (llava:7b-q4)
- Ensure GPU drivers are updated

---

## 📝 How It Works

### 1. Text Generation
```typescript
// User types: "Create resume for John Doe, Software Engineer..."
// AI generates structured resume data
```

### 2. Image Understanding (OCR)
```typescript
// User uploads old resume image
// AI reads the image and extracts:
// - Name, email, phone
// - Skills, experience, education
// - Automatically fills the form!
```

### 3. Auto-fill Forms
```typescript
// AI response → Parser → Form fields
// User can review and edit before saving
```

---

## 🎯 Usage Tips

### Good Prompts
✅ **Detailed:**
```
Create a resume for Sarah Johnson, Senior Frontend Developer with 5 years experience at Microsoft. 
Skills: React, TypeScript, Node.js, GraphQL. 
Education: BS Computer Science from Stanford University, graduated 2018.
Experience: Led team of 5 developers, built React dashboard with 1M+ users.
```

✅ **With Image:**
```
Upload old resume image + prompt: "Extract all information and create a modern resume"
```

### Bad Prompts
❌ **Too vague:**
```
"Make me a resume"
```

❌ **Missing details:**
```
"John, developer, knows React"
```

---

## 🔥 Performance Tips

### Your RTX 3050 6GB Setup:
- ✅ **Perfect for:** llava:7b (full model)
- ✅ **Can also run:** Multiple quantized models
- ⚠️ **Avoid:** Loading multiple full-size models simultaneously

### Optimal Settings:
```typescript
// In OllamaAI.ts
const AI_MODEL = 'llava:7b';  // Best balance of speed + quality

// For faster responses (slightly lower quality):
const AI_MODEL = 'llava:7b-q4';
```

---

## 🌐 Alternative: Cloud API

If Ollama is too slow or you want better models:

### Option 1: Replicate
```bash
# Get API key from replicate.com
npm install replicate

# In .env
REPLICATE_API_TOKEN=your_token_here
```

### Option 2: Hugging Face
```bash
# Get API key from huggingface.co
# In .env
HF_API_TOKEN=your_token_here
```

---

## 📊 Model Comparison

| Model | Size | VRAM | Speed | Quality | Use Case |
|-------|------|------|-------|---------|----------|
| llava:7b | 4GB | 5-6GB | Medium | High | **Recommended** |
| llava:7b-q4 | 2.5GB | 3-4GB | Fast | Good | Budget GPU |
| deepseek-r1:8b | 5GB | 6-8GB | Medium | High | Text only |
| deepseek-r1:1.5b | 1GB | 1-2GB | Very Fast | Medium | Quick tests |

---

## 🎓 Next Steps

1. ✅ **Test with sample data** - Try generating a resume
2. ✅ **Upload old resume** - Test image extraction
3. ✅ **Fine-tune prompts** - Get better results
4. 🔜 **Add Cloudinary** - For image storage
5. 🔜 **Add Tesseract OCR** - Backup for image reading
6. 🔜 **Add validation** - REGEX for data validation

---

## 📞 Support

**If you get stuck:**
- Check Ollama docs: https://ollama.ai/docs
- Verify GPU usage: `nvidia-smi` (Windows/Linux)
- Test model directly: `ollama run llava:7b`

**Common Issues:**
- Port 11434 already in use? Change port in `OllamaAI.ts`
- Model not loading? Check available VRAM
- Slow performance? Try quantized model

---

## ✨ Summary

Your system is **PERFECT** for this setup:
- ✅ 32GB RAM - Excellent
- ✅ RTX 3050 6GB - Perfect for 7B models
- ✅ Local AI - Free, private, fast

**Happy resume building!** 🚀

