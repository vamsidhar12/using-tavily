import { tavily } from '@tavily/core';
import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const tavilyClient = tavily({ apiKey: process.env.TAVILY_API_KEY });
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Invalid message' },
        { status: 400 }
      );
    }

    const searchResults = await tavilyClient.search(message, {
      maxResults: 3,
      includeImages: false,
    });

    const context = searchResults.results
      .map((r: any) => `Source: ${r.title}\nURL: ${r.url}\nContent: ${r.content}`)
      .join('\n\n');

    const systemPrompt = `You are a helpful AI assistant with access to current web information.
Use the provided context from web search results to answer user questions accurately and cite your sources.
Always mention where the information comes from.`;

    const messages = [
      ...(conversationHistory || []),
      {
        role: 'user' as const,
        content: `Context from web search:\n${context}\n\nUser question: ${message}`,
      },
    ];

    const response = await anthropic.messages.create({
      model: 'claude-opus-4-8',
      max_tokens: 1024,
      system: systemPrompt,
      messages,
    });

    const assistantMessage = response.content[0].type === 'text' ? response.content[0].text : '';

    return NextResponse.json({
      message: assistantMessage,
      sources: searchResults.results.map((r: any) => ({
        title: r.title,
        url: r.url,
      })),
    });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json(
      { error: 'Chat failed' },
      { status: 500 }
    );
  }
}
