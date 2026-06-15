# Tavily RAG Web App

A modern Next.js web application that combines Tavily's search API with Claude AI to provide intelligent web search with AI-powered summaries and a RAG (Retrieval-Augmented Generation) chatbot.

## 🎯 What It Does

This application provides two powerful features:

### 1. **Search with AI Summaries**
- Search the web using Tavily's powerful search engine
- Get instant AI-generated summaries of search results using Claude
- Click through to original sources for more information

### 2. **RAG Chatbot**
- Chat with an AI assistant that searches the web in real-time
- Get contextual, up-to-date answers to any question
- View sources used to generate each response
- Maintain conversation history for multi-turn conversations

## 🚀 Quick Start

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Tavily API key ([get one here](https://tavily.com))
- Anthropic API key ([get one here](https://console.anthropic.com))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vamsidhar12/using-tavily.git
   cd tavily-rag-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create and configure environment variables**
   ```bash
   cat > .env.local << EOF
   TAVILY_API_KEY=your_tavily_api_key_here
   ANTHROPIC_API_KEY=your_anthropic_api_key_here
   EOF
   ```

### Running the Application

**Start the development server:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

The dev server will auto-reload whenever you make changes to the code.

## 📖 Usage Examples

### Example 1: Search Tab

**Scenario:** You want to find information about the latest AI trends

**Steps:**
1. Click on the **Search** tab
2. Enter the query: `What are the latest AI breakthroughs in 2026?`
3. Click the **Search** button
4. View the AI-generated summary and search results

**Expected Output:**
```
AI Summary:
Recent breakthroughs in 2026 include major advances in multimodal AI systems,
improved reasoning capabilities, and more efficient training methods. Leading
companies have made significant progress in autonomous agents and real-world
applications. The field continues to focus on making AI more accessible and
addressing safety concerns alongside capability improvements.

Found 5 results
- Result 1: OpenAI Releases New GPT Model With Advanced Reasoning
- Result 2: DeepMind Announces Breakthrough in Protein Folding
- Result 3: AI Safety Advances Make Headlines in Tech Industry
- Result 4: New Multimodal AI System Achieves Record Performance
- Result 5: Leading AI Labs Collaborate on Safety Research
```

### Example 2: RAG Chatbot

**Scenario:** You want to have a multi-turn conversation about current events

**Turn 1:**
```
User: Tell me about the latest developments in quantum computing
Assistant: Quantum computing has seen remarkable progress in 2026. Google announced their latest quantum processor with 1000+ qubits, achieving quantum advantage in practical applications. IBM has released their modular quantum systems for enterprise use.

Sources:
- Google Quantum AI: Latest quantum processor research
- IBM Quantum Network: Enterprise quantum systems

---

**Turn 2:**
User: Which companies are leading this field?
Assistant: The major players in quantum computing include Google, IBM, and others. Google leads in theoretical breakthroughs, IBM dominates enterprise quantum systems, while companies like Rigetti and IonQ are innovating with different quantum approaches.

Sources:
- TechCrunch: Quantum computing industry analysis
- Forbes: Top quantum computing companies 2026
- MIT: Quantum computing landscape report
```

## 🏗️ Project Structure

```
tavily-rag-app/
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts           # RAG chatbot API endpoint
│   │   └── search/
│   │       └── route.ts           # Web search API endpoint
│   ├── components/
│   │   ├── SearchSection.tsx      # Search UI component
│   │   └── ChatSection.tsx        # Chat UI component
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                   # Main page with tabs
├── public/
├── .env.local                     # Environment variables
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 How It Works

### Search Flow
1. User enters a search query
2. App sends query to `/api/search`
3. Backend calls Tavily API to get top 5 results
4. Claude AI summarizes the results
5. Summary and results displayed to user

### Chatbot Flow
1. User sends a message
2. App sends message to `/api/chat` with conversation history
3. Backend searches web using Tavily (top 3 results)
4. Claude generates response using search results as context
5. Response and sources displayed to user

## 📦 Technologies Used

- **Frontend**: React, TypeScript, Tailwind CSS, Lucide Icons
- **Backend**: Next.js App Router, Node.js
- **AI**: Claude API (Anthropic)
- **Search**: Tavily API
- **Styling**: Tailwind CSS

## 🔑 API Configuration

### Tavily API
- Get your API key at [tavily.com](https://tavily.com)
- Free tier includes monthly search credits
- Supports web search, QA, and content extraction

### Anthropic API
- Get your API key at [console.anthropic.com](https://console.anthropic.com)
- Requires account with billing setup
- Using Claude Opus 4.8 model for best results

## 📝 Environment Variables

Create a `.env.local` file in the project root:

```env
TAVILY_API_KEY=tvly-xxxxxxxxxxxxx
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxx
```

Do NOT commit this file to version control.

## 🚀 Build and Deploy

### Build for Production
```bash
npm run build
npm run start
```

### Deploy to Vercel
```bash
vercel deploy
```

Remember to set environment variables in Vercel dashboard.

## 🐛 Troubleshooting

**Issue: Search returns error**
- Check that Tavily API key is valid
- Verify API key has remaining credits
- Check browser console for detailed errors

**Issue: Chat not responding**
- Verify Anthropic API key is correct
- Check that API key has active billing
- Ensure model name is supported (claude-opus-4-8)

**Issue: Slow responses**
- Web search and AI summarization take time
- Tavily searches the web (not instant)
- Claude processes results (depends on result size)
- Total response time typically 2-5 seconds

## 📚 Documentation

- [Tavily Documentation](https://docs.tavily.com)
- [Claude API Documentation](https://docs.anthropic.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created by Vamsidhar Reddy

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report issues
- Suggest features
- Submit pull requests

---

**Happy searching and chatting!** 🚀
