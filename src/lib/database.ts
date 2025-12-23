import { supabase, isSupabaseConfigured, Usuario, FichaTreinoDB, ExercicioFicha, TreinoRealizado, Badge } from './supabase';
import { FichaTreino, Exercicio } from './types';

// Helper para verificar se o Supabase está disponível
function checkSupabase() {
  if (!supabase || !isSupabaseConfigured()) {
    console.warn('Supabase não está configurado. Operação ignorada.');
    return false;
  }
  return true;
}

// ==================== USUÁRIOS ====================

export async function criarUsuario(dados: {
  nome: string;
  altura: number;
  peso: number;
  meta: string;
  objetivo: string;
  nivel: string;
  diasPorSemana: number;
  local: string;
}): Promise<Usuario | null> {
  if (!checkSupabase()) return null;
  
  try {
    const { data, error } = await supabase!
      .from('usuarios')
      .insert([
        {
          nome: dados.nome,
          altura: dados.altura,
          peso: dados.peso,
          meta: dados.meta,
          objetivo: dados.objetivo,
          nivel: dados.nivel,
          dias_por_semana: dados.diasPorSemana,
          local: dados.local,
          pontos: 0,
          nivel_atual: 1,
          sequencia: 0
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('Erro ao criar usuário:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    return null;
  }
}

export async function buscarUsuario(id: string): Promise<Usuario | null> {
  if (!checkSupabase()) return null;
  
  try {
    const { data, error } = await supabase!
      .from('usuarios')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Erro ao buscar usuário:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    return null;
  }
}

export async function atualizarUsuario(id: string, dados: Partial<Usuario>): Promise<Usuario | null> {
  if (!checkSupabase()) return null;
  
  try {
    const { data, error } = await supabase!
      .from('usuarios')
      .update({ ...dados, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Erro ao atualizar usuário:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    return null;
  }
}

export async function atualizarPontos(usuarioId: string, pontos: number, nivel: number, sequencia: number): Promise<boolean> {
  if (!checkSupabase()) return false;
  
  try {
    const { error } = await supabase!
      .from('usuarios')
      .update({ 
        pontos, 
        nivel_atual: nivel, 
        sequencia,
        updated_at: new Date().toISOString() 
      })
      .eq('id', usuarioId);

    if (error) {
      console.error('Erro ao atualizar pontos:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Erro ao atualizar pontos:', error);
    return false;
  }
}

// ==================== FICHAS DE TREINO ====================

export async function salvarFicha(usuarioId: string, ficha: FichaTreino): Promise<string | null> {
  if (!checkSupabase()) return null;
  
  try {
    // Inserir a ficha
    const { data: fichaData, error: fichaError } = await supabase!
      .from('fichas_treino')
      .insert([
        {
          usuario_id: usuarioId,
          nome: ficha.nome,
          dia: ficha.dia,
          tipo: ficha.tipo
        }
      ])
      .select()
      .single();

    if (fichaError || !fichaData) {
      console.error('Erro ao salvar ficha:', fichaError);
      return null;
    }

    // Inserir os exercícios da ficha
    const exerciciosParaInserir = ficha.exercicios.map((ex, index) => ({
      ficha_id: fichaData.id,
      exercicio_id: ex.id,
      nome: ex.nome,
      series: ex.series,
      repeticoes: ex.repeticoes,
      grupo_muscular: ex.grupoMuscular,
      dica: ex.dica,
      ordem: index
    }));

    const { error: exerciciosError } = await supabase!
      .from('exercicios_ficha')
      .insert(exerciciosParaInserir);

    if (exerciciosError) {
      console.error('Erro ao salvar exercícios:', exerciciosError);
      return null;
    }

    return fichaData.id;
  } catch (error) {
    console.error('Erro ao salvar ficha:', error);
    return null;
  }
}

export async function buscarFichas(usuarioId: string): Promise<FichaTreino[]> {
  if (!checkSupabase()) return [];
  
  try {
    // Buscar fichas do usuário
    const { data: fichas, error: fichasError } = await supabase!
      .from('fichas_treino')
      .select('*')
      .eq('usuario_id', usuarioId)
      .order('created_at', { ascending: false });

    if (fichasError || !fichas) {
      console.error('Erro ao buscar fichas:', fichasError);
      return [];
    }

    // Para cada ficha, buscar seus exercícios
    const fichasCompletas: FichaTreino[] = [];

    for (const ficha of fichas) {
      const { data: exercicios, error: exerciciosError } = await supabase!
        .from('exercicios_ficha')
        .select('*')
        .eq('ficha_id', ficha.id)
        .order('ordem', { ascending: true });

      if (exerciciosError) {
        console.error('Erro ao buscar exercícios:', exerciciosError);
        continue;
      }

      const exerciciosFormatados: Exercicio[] = exercicios.map(ex => ({
        id: ex.exercicio_id,
        nome: ex.nome,
        series: ex.series,
        repeticoes: ex.repeticoes,
        grupoMuscular: ex.grupo_muscular as any,
        dica: ex.dica || '',
        alternativas: []
      }));

      fichasCompletas.push({
        id: ficha.id,
        nome: ficha.nome,
        dia: ficha.dia as any,
        tipo: ficha.tipo as any,
        exercicios: exerciciosFormatados,
        criadoEm: new Date(ficha.created_at)
      });
    }

    return fichasCompletas;
  } catch (error) {
    console.error('Erro ao buscar fichas:', error);
    return [];
  }
}

// ==================== TREINOS REALIZADOS ====================

export async function salvarTreinoRealizado(dados: {
  usuarioId: string;
  fichaId: string | null;
  duracaoSegundos: number;
  calorias: number;
  volumeKg: number;
  exerciciosConcluidos: number;
}): Promise<boolean> {
  if (!checkSupabase()) return false;
  
  try {
    const { error } = await supabase!
      .from('treinos_realizados')
      .insert([
        {
          usuario_id: dados.usuarioId,
          ficha_id: dados.fichaId,
          duracao_segundos: dados.duracaoSegundos,
          calorias: dados.calorias,
          volume_kg: dados.volumeKg,
          exercicios_concluidos: dados.exerciciosConcluidos
        }
      ]);

    if (error) {
      console.error('Erro ao salvar treino realizado:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Erro ao salvar treino realizado:', error);
    return false;
  }
}

export async function buscarTreinosRealizados(usuarioId: string, limite: number = 30): Promise<TreinoRealizado[]> {
  if (!checkSupabase()) return [];
  
  try {
    const { data, error } = await supabase!
      .from('treinos_realizados')
      .select('*')
      .eq('usuario_id', usuarioId)
      .order('data_treino', { ascending: false })
      .limit(limite);

    if (error) {
      console.error('Erro ao buscar treinos realizados:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Erro ao buscar treinos realizados:', error);
    return [];
  }
}

export async function buscarEstatisticas(usuarioId: string): Promise<{
  totalTreinos: number;
  totalCalorias: number;
  totalVolume: number;
  mediaDuracao: number;
}> {
  if (!checkSupabase()) return { totalTreinos: 0, totalCalorias: 0, totalVolume: 0, mediaDuracao: 0 };
  
  try {
    const { data, error } = await supabase!
      .from('treinos_realizados')
      .select('duracao_segundos, calorias, volume_kg')
      .eq('usuario_id', usuarioId);

    if (error || !data) {
      console.error('Erro ao buscar estatísticas:', error);
      return { totalTreinos: 0, totalCalorias: 0, totalVolume: 0, mediaDuracao: 0 };
    }

    const totalTreinos = data.length;
    const totalCalorias = data.reduce((acc, t) => acc + t.calorias, 0);
    const totalVolume = data.reduce((acc, t) => acc + t.volume_kg, 0);
    const mediaDuracao = totalTreinos > 0 
      ? Math.floor(data.reduce((acc, t) => acc + t.duracao_segundos, 0) / totalTreinos)
      : 0;

    return { totalTreinos, totalCalorias, totalVolume, mediaDuracao };
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error);
    return { totalTreinos: 0, totalCalorias: 0, totalVolume: 0, mediaDuracao: 0 };
  }
}

// ==================== BADGES ====================

export async function adicionarBadge(usuarioId: string, nome: string, descricao: string): Promise<boolean> {
  if (!checkSupabase()) return false;
  
  try {
    const { error } = await supabase!
      .from('badges')
      .insert([
        {
          usuario_id: usuarioId,
          nome,
          descricao
        }
      ]);

    if (error) {
      console.error('Erro ao adicionar badge:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Erro ao adicionar badge:', error);
    return false;
  }
}

export async function buscarBadges(usuarioId: string): Promise<Badge[]> {
  if (!checkSupabase()) return [];
  
  try {
    const { data, error } = await supabase!
      .from('badges')
      .select('*')
      .eq('usuario_id', usuarioId)
      .order('conquistado_em', { ascending: false });

    if (error) {
      console.error('Erro ao buscar badges:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Erro ao buscar badges:', error);
    return [];
  }
}

// ==================== RANKING ====================

export async function buscarRanking(limite: number = 10): Promise<Usuario[]> {
  if (!checkSupabase()) return [];
  
  try {
    const { data, error } = await supabase!
      .from('usuarios')
      .select('*')
      .order('pontos', { ascending: false })
      .limit(limite);

    if (error) {
      console.error('Erro ao buscar ranking:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Erro ao buscar ranking:', error);
    return [];
  }
}
