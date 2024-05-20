import { OpenAIStream, StreamingTextResponse } from 'ai';
import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'mock',
});

// A simple mock vector store / RAG search
// In a real app, you would chunk your MDX files and store them in Pinecone or pgvector
function getRelevantContext(query: string) {
    const docsDir = path.join(process.cwd(), 'docs');
    let context = "";
    try {
        if (fs.existsSync(docsDir)) {
            const files = fs.readdirSync(docsDir);
            for (const file of files) {
                if (file.endsWith('.mdx')) {
                    const content = fs.readFileSync(path.join(docsDir, file), 'utf8');
                    // Simple heuristic: if the document contains keywords from the query
                    const keywords = query.toLowerCase().split(' ').filter(w => w.length > 3);
                    if (keywords.some(kw => content.toLowerCase().includes(kw))) {
                        context += \`\n--- Document: \${file} ---\n\${content.substring(0, 1000)}...\`; // Take first 1000 chars as chunk
                    }
                }
            }
        }
    } catch (e) {
        console.warn("Could not read docs directory for context.", e);
    }
    
    if (!context) {
        context = "No relevant context found in local documentation.";
    }
    
    return context;
}

export async function POST(req: Request) {
    const { messages } = await req.json();
    const lastMessage = messages[messages.length - 1];

    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        // Mock streaming response if no API key
        return new StreamingTextResponse(
            new ReadableStream({
                start(controller) {
                    controller.enqueue(new TextEncoder().encode("This is a mock streaming response based on the documentation context. Add your OpenAI key to enable real AI search."));
                    controller.close();
                }
            })
        );
    }

    const context = getRelevantContext(lastMessage.content);

    const systemPrompt = \`You are an expert documentation assistant. 
    Answer the user's question based strictly on the provided context. 
    If the answer is not in the context, politely state that you cannot find it in the documentation.
    
    CONTEXT:
    \${context}
    \`;

    const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        stream: true,
        messages: [
            { role: 'system', content: systemPrompt },
            ...messages
        ],
    });

    const stream = OpenAIStream(response);
    return new StreamingTextResponse(stream);
}
