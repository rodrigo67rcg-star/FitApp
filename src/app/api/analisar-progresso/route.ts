import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { dados } = await request.json();

    const prompt = `Analise o progresso do seguinte usuário de fitness:

Objetivo: ${dados.objetivo}
Nível: ${dados.nivel}
Treinos Realizados: ${dados.treinosRealizados}
Sequência Atual: ${dados.sequencia} dias
Pontos: ${dados.pontos}
Fichas Criadas: ${dados.fichas}

Forneça uma análise estruturada em JSON com:
1. insights: array de 3-4 insights sobre o progresso
2. recomendacoes: array de 3-4 recomendações práticas
3. pontosFracos: array de 2-3 pontos que precisam melhorar
4. pontoFortes: array de 2-3 pontos fortes do usuário

Seja motivador, específico e prático. Use linguagem amigável.`;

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
            content: 'Você é um personal trainer especializado em análise de progresso. Responda APENAS com JSON válido.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw new Error('Erro na API da OpenAI');
    }

    const data = await response.json();
    const analise = JSON.parse(data.choices[0].message.content);

    return NextResponse.json({ analise });
  } catch (error) {
    console.error('Erro ao analisar progresso:', error);
    return NextResponse.json(
      { erro: 'Erro ao analisar progresso' },
      { status: 500 }
    );
  }
}
