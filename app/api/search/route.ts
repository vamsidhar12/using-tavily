import { tavily } from '@tavily/core';
import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const tavilyClient = tavily({ apiKey: process.env.TAVILY_API_KEY });
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Invalid query' },
        { status: 400 }
      );
    }

    const searchResults = await tavilyClient.search(query, {
      maxResults: 5,
      includeImages: false,
    });

    const resultsText = searchResults.results
      .map((r: any) => `Title: ${r.title}\nURL: ${r.url}\nContent: ${r.content}`)
      .join('\n\n');

    const message = await anthropic.messages.create({
      model: 'claude-opus-4-8',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `Based on these search results, please provide a concise summary:\n\n${resultsText}`,
        },
      ],
    });

    const summary = message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({
      query,
      summary,
      results: searchResults.results,
      resultCount: searchResults.results.length,
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    );
  }
}
