// Sistema de IA integrado com OpenAI

export interface MensagemChat {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface AnaliseProgresso {
  insights: string[];
  recomendacoes: string[];
  pontosFracos: string[];
  pontoFortes: string[];
}

export interface RecomendacaoTreino {
  titulo: string;
  descricao: string;
  exercicios: string[];
  justificativa: string;
}

// Chat com IA para dúvidas sobre treino
export async function chatComIA(mensagens: MensagemChat[]): Promise<string> {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mensagens })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.erro || 'Erro ao comunicar com IA');
    }

    const data = await response.json();
    
    if (!data.resposta) {
      throw new Error('Resposta inválida da IA');
    }
    
    return data.resposta;
  } catch (error) {
    console.error('Erro no chat com IA:', error);
    throw error; // Propaga o erro para ser tratado no componente
  }
}

// Análise de progresso com IA
export async function analisarProgresso(dados: {
  objetivo: string;
  nivel: string;
  treinosRealizados: number;
  sequencia: number;
  pontos: number;
  fichas: number;
}): Promise<AnaliseProgresso> {
  try {
    const response = await fetch('/api/analisar-progresso', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dados })
    });

    if (!response.ok) {
      throw new Error('Erro ao analisar progresso');
    }

    const data = await response.json();
    return data.analise;
  } catch (error) {
    console.error('Erro ao analisar progresso:', error);
    return {
      insights: ['Erro ao gerar análise. Tente novamente.'],
      recomendacoes: [],
      pontosFracos: [],
      pontoFortes: []
    };
  }
}

// Recomendações inteligentes de treino
export async function gerarRecomendacoes(dados: {
  objetivo: string;
  nivel: string;
  diasPorSemana: number;
  local: string;
  fichasAtuais: string[];
}): Promise<RecomendacaoTreino[]> {
  try {
    const response = await fetch('/api/recomendar-treino', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dados })
    });

    if (!response.ok) {
      throw new Error('Erro ao gerar recomendações');
    }

    const data = await response.json();
    return data.recomendacoes;
  } catch (error) {
    console.error('Erro ao gerar recomendações:', error);
    return [];
  }
}

// Análise de foto de refeição (para objetivo de saúde/emagrecimento)
export async function analisarRefeicao(imagemBase64: string): Promise<{
  alimentos: string[];
  calorias: number;
  proteinas: number;
  carboidratos: number;
  gorduras: number;
  recomendacao: string;
}> {
  try {
    const response = await fetch('/api/analisar-refeicao', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imagem: imagemBase64 })
    });

    if (!response.ok) {
      throw new Error('Erro ao analisar refeição');
    }

    const data = await response.json();
    return data.analise;
  } catch (error) {
    console.error('Erro ao analisar refeição:', error);
    return {
      alimentos: [],
      calorias: 0,
      proteinas: 0,
      carboidratos: 0,
      gorduras: 0,
      recomendacao: 'Erro ao analisar imagem. Tente novamente.'
    };
  }
}

// Gerar plano de treino personalizado com IA
export async function gerarPlanoPersonalizado(dados: {
  nome: string;
  objetivo: string;
  nivel: string;
  diasPorSemana: number;
  local: string;
  restricoes?: string[];
  equipamentos?: string[];
}): Promise<{
  plano: string;
  exercicios: Array<{
    nome: string;
    series: string;
    repeticoes: string;
    grupoMuscular: string;
    dica: string;
  }>;
}> {
  try {
    const response = await fetch('/api/gerar-plano', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dados })
    });

    if (!response.ok) {
      throw new Error('Erro ao gerar plano');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao gerar plano:', error);
    return {
      plano: 'Erro ao gerar plano. Tente novamente.',
      exercicios: []
    };
  }
}
