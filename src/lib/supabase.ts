import { createClient } from '@supabase/supabase-js';

// Verificar se as variáveis de ambiente estão configuradas
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Criar cliente apenas se as credenciais estiverem disponíveis
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Helper para verificar se o Supabase está configurado
export const isSupabaseConfigured = () => {
  return !!(supabaseUrl && supabaseAnonKey && supabase);
};

// Tipos para o banco de dados
export interface Usuario {
  id: string;
  nome: string;
  altura: number;
  peso: number;
  meta: string;
  objetivo: string;
  nivel: string;
  dias_por_semana: number;
  local: string;
  pontos: number;
  nivel_atual: number;
  sequencia: number;
  created_at: string;
  updated_at: string;
}

export interface FichaTreinoDB {
  id: string;
  usuario_id: string;
  nome: string;
  dia: string;
  tipo: string;
  created_at: string;
}

export interface ExercicioFicha {
  id: string;
  ficha_id: string;
  exercicio_id: string;
  nome: string;
  series: string;
  repeticoes: string;
  grupo_muscular: string;
  dica: string | null;
  ordem: number;
  created_at: string;
}

export interface TreinoRealizado {
  id: string;
  usuario_id: string;
  ficha_id: string | null;
  duracao_segundos: number;
  calorias: number;
  volume_kg: number;
  exercicios_concluidos: number;
  data_treino: string;
  created_at: string;
}

export interface Badge {
  id: string;
  usuario_id: string;
  nome: string;
  descricao: string | null;
  conquistado_em: string;
}
