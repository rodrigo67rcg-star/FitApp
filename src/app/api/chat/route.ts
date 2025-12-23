import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { mensagens } = await request.json();

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: `Você é um personal trainer virtual especializado em fitness e musculação. 
            Responda de forma clara, motivadora e técnica. 
            Forneça dicas práticas e baseadas em ciência do exercício.
            Seja conciso mas informativo.
            Use emojis quando apropriado para deixar a conversa mais amigável.`
          },
          ...mensagens
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      throw new Error('Erro na API da OpenAI');
    }

    const data = await response.json();
    const resposta = data.choices[0].message.content;

    return NextResponse.json({ resposta });
  } catch (error) {
    console.error('Erro no chat:', error);
    return NextResponse.json(
      { erro: 'Erro ao processar mensagem' },
      { status: 500 }
    );
  }
}
