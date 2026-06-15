# Tavily RAG App Setup Guide

This is a Next.js web application that combines Tavily search with Claude AI to provide both web search with AI summaries and a RAG (Retrieval-Augmented Generation) chatbot.

## Features

- **Search Tab**: Search the web using Tavily, then get an AI-powered summary from Claude
- **RAG Chatbot Tab**: Chat with an AI assistant that searches the web for context to answer your questions accurately

## Prerequisites

- Node.js 18+ installed
- Tavily API key (get one at https://tavily.com)
- Anthropic API key (get one at https://console.anthropic.com)

## Installation

1. Navigate to the project directory:
```bash
cd tavily-rag-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file and add your API keys:
```bash
TAVILY_API_KEY=your_tavily_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

## Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

## How It Works

### Search Feature
1. Enter a search query in the search box
2. Tavily searches the web for the top 5 results
3. Claude analyzes the results and generates a concise summary
4. View the summary and click through to the original sources

### RAG Chatbot
1. Type your question in the chat box
2. Tavily searches the web for relevant information (top 3 results)
3. Claude uses that context to provide an accurate, sourced answer
4. Sources are shown with each response for verification

## Project Structure

```
tavily-rag-app/
├── app/
│   ├── api/
│   │   ├── search/
│   │   │   └── route.ts      # Search API endpoint
│   │   └── chat/
│   │       └── route.ts       # Chat API endpoint
│   ├── components/
│   │   ├── SearchSection.tsx  # Search UI component
│   │   └── ChatSection.tsx    # Chat UI component
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Main page with tabs
├── public/
├── .env.local                 # Environment variables (create this)
├── package.json
└── tsconfig.json
```

## API Endpoints

### POST /api/search
Searches with Tavily and summarizes results with Claude

Request:
```json
{
  "query": "search query"
}
```

Response:
```json
{
  "query": "search query",
  "summary": "AI-generated summary",
  "results": [
    {
      "title": "Result title",
      "url": "https://example.com",
      "content": "Preview content"
    }
  ],
  "resultCount": 5
}
```

### POST /api/chat
Chat with RAG context from web search

Request:
```json
{
  "message": "user message",
  "conversationHistory": [
    {
      "role": "user",
      "content": "previous message"
    }
  ]
}
```

Response:
```json
{
  "message": "AI response with sources",
  "sources": [
    {
      "title": "Source title",
      "url": "https://example.com"
    }
  ]
}
```

## Customization

- **Change Claude model**: Edit the `model` parameter in `app/api/search/route.ts` and `app/api/chat/route.ts`
- **Adjust search results**: Modify `maxResults` in the Tavily search calls
- **Customize UI**: Edit the components in `app/components/`

## Deployment

This app can be deployed to Vercel with zero configuration:

1. Push to GitHub
2. Import in Vercel dashboard
3. Add environment variables (TAVILY_API_KEY, ANTHROPIC_API_KEY)
4. Deploy

## Troubleshooting

- **"Invalid query" error**: Make sure to enter a non-empty search query
- **"Chat failed" error**: Verify your API keys are correct in `.env.local`
- **Slow responses**: This depends on API latency. Tavily and Claude API calls are made sequentially.

## Learn More

- [Tavily Documentation](https://docs.tavily.com)
- [Claude API Documentation](https://docs.anthropic.com)
- [Next.js Documentation](https://nextjs.org/docs)
