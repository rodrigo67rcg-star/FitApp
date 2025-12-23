import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { dados } = await request.json();

    const prompt = `Gere recomendações de treino para:

Objetivo: ${dados.objetivo}
Nível: ${dados.nivel}
Dias por Semana: ${dados.diasPorSemana}
Local: ${dados.local}
Fichas Atuais: ${dados.fichasAtuais.join(', ')}

Forneça 3 recomendações de treino em JSON:
{
  "recomendacoes": [
    {
      "titulo": "Nome do treino",
      "descricao": "Breve descrição",
      "exercicios": ["exercicio1", "exercicio2", "exercicio3"],
      "justificativa": "Por que este treino é recomendado"
    }
  ]
}

Seja específico e considere o objetivo e nível do usuário.`;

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
            content: 'Você é um personal trainer especializado. Responda APENAS com JSON válido.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw new Error('Erro na API da OpenAI');
    }

    const data = await response.json();
    const resultado = JSON.parse(data.choices[0].message.content);

    return NextResponse.json(resultado);
  } catch (error) {
    console.error('Erro ao gerar recomendações:', error);
    return NextResponse.json(
      { erro: 'Erro ao gerar recomendações' },
      { status: 500 }
    );
  }
}
