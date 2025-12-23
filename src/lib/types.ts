// ============================================
// TIPOS E INTERFACES DO FITAPP
// ============================================

export type DiaTreino = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
export type TipoTreino = 'academia' | 'casa' | 'ambos';
export type NivelUsuario = 'iniciante' | 'intermediario' | 'avancado';
export type GrupoMuscular = 'Peito' | 'Costas' | 'Pernas' | 'Ombros' | 'Bíceps' | 'Tríceps' | 'Abdômen' | 'Cardio';
export type DificuldadeTreino = 'facil' | 'medio' | 'dificil';

// ============================================
// PERFIL DO USUÁRIO
// ============================================

export interface PerfilUsuario {
  id: string;
  nome: string;
  idade: number;
  sexo: 'masculino' | 'feminino' | 'outro';
  altura: number; // em cm
  peso: number; // em kg
  objetivo: ObjetivoTreino;
  nivel: NivelUsuario;
  diasPorSemana: number;
  duracaoTreino: number; // em minutos
  localTreino: TipoTreino;
  restricoes: string[];
  lesoes: string[];
  experienciaAcademia: boolean;
  criadoEm: Date;
  atualizadoEm: Date;
}

export type ObjetivoTreino = 
  | 'hipertrofia'
  | 'emagrecimento'
  | 'forca'
  | 'resistencia'
  | 'saude'
  | 'definicao';

export interface Objetivo {
  id: string;
  nome: string;
  descricao: string;
  icon: string;
  foco: string[];
}

// ============================================
// EXERCÍCIOS
// ============================================

export interface Exercicio {
  id: string;
  nome: string;
  grupoMuscular: GrupoMuscular;
  tipo: TipoTreino;
  series: number;
  repeticoes: string;
  descanso: number; // em segundos
  cadencia: string; // ex: "2-0-2-0"
  dica: string;
  errosComuns: string[];
  alternativas: string[];
  videoUrl?: string;
  dificuldade: NivelUsuario;
  equipamento: string[];
  calorias: number; // estimativa por série
}

// ============================================
// FICHAS DE TREINO
// ============================================

export interface FichaTreino {
  id: string;
  nome: string;
  dia: DiaTreino;
  tipo: TipoTreino;
  exercicios: Exercicio[];
  criadoEm: Date;
  objetivo?: ObjetivoTreino;
  nivel?: NivelUsuario;
  volumeTotal?: number; // séries x reps x peso
  duracaoEstimada?: number; // em minutos
}

export interface PlanoTreino {
  id: string;
  usuarioId: string;
  nome: string;
  fichas: FichaTreino[];
  objetivo: ObjetivoTreino;
  nivel: NivelUsuario;
  semanaAtual: number;
  criadoEm: Date;
  atualizadoEm: Date;
  ativo: boolean;
}

// ============================================
// REGISTRO DE TREINO
// ============================================

export interface RegistroTreino {
  id: string;
  usuarioId: string;
  fichaId: string;
  data: Date;
  exerciciosRealizados: ExercicioRealizado[];
  duracaoTotal: number; // em minutos
  volumeTotal: number;
  caloriasQueimadas: number;
  feedback: FeedbackTreino;
  pesoCorpoDia: number;
  observacoes?: string;
}

export interface ExercicioRealizado {
  exercicioId: string;
  series: SerieRealizada[];
  concluido: boolean;
  tempoDescanso: number;
}

export interface SerieRealizada {
  numero: number;
  repeticoes: number;
  carga: number;
  concluida: boolean;
  rpe?: number; // Rate of Perceived Exertion (1-10)
}

export interface FeedbackTreino {
  dificuldade: DificuldadeTreino;
  sentidoDor: boolean;
  localDor?: string;
  energia: number; // 1-5
  motivacao: number; // 1-5
  observacoes?: string;
}

// ============================================
// EVOLUÇÃO E MÉTRICAS
// ============================================

export interface MetricasUsuario {
  usuarioId: string;
  data: Date;
  peso: number;
  gorduraCorporal?: number;
  massaMuscular?: number;
  circunferencias?: {
    braco: number;
    peito: number;
    cintura: number;
    quadril: number;
    coxa: number;
    panturrilha: number;
  };
  fotos?: string[];
}

export interface EstatisticasTreino {
  usuarioId: string;
  periodo: 'semana' | 'mes' | 'ano' | 'total';
  treinosRealizados: number;
  treinosPulados: number;
  volumeTotalLevantado: number;
  caloriasQueimadas: number;
  tempoTotalTreino: number;
  consistencia: number; // porcentagem
  recordesPessoais: RecordePessoal[];
  evolucaoCarga: EvolucaoCarga[];
}

export interface RecordePessoal {
  exercicioId: string;
  exercicioNome: string;
  cargaMaxima: number;
  data: Date;
  repeticoes: number;
}

export interface EvolucaoCarga {
  exercicioId: string;
  exercicioNome: string;
  historico: {
    data: Date;
    carga: number;
    repeticoes: number;
    volume: number;
  }[];
}

// ============================================
// GAMIFICAÇÃO E RANKING
// ============================================

export interface UsuarioRanking {
  usuarioId: string;
  nome: string;
  avatar?: string;
  pontos: number;
  nivel: number;
  posicao: number;
  posicaoAnterior?: number;
  badges: Badge[];
  sequenciaAtual: number;
  sequenciaMaxima: number;
}

export interface Badge {
  id: string;
  nome: string;
  descricao: string;
  icon: string;
  raridade: 'comum' | 'raro' | 'epico' | 'lendario';
  conquistadoEm?: Date;
}

export interface SistemaPontos {
  treinoConcluido: number;
  sequencia3Dias: number;
  sequencia7Dias: number;
  sequencia30Dias: number;
  recordePessoal: number;
  aumentoCarga: number;
  treinoCompleto: number; // todos exercícios
  feedbackPositivo: number;
}

export interface Ranking {
  tipo: 'global' | 'semanal' | 'mensal';
  usuarios: UsuarioRanking[];
  atualizadoEm: Date;
}

// ============================================
// IA E ADAPTAÇÃO
// ============================================

export interface ParametrosIA {
  usuarioId: string;
  objetivo: ObjetivoTreino;
  nivel: NivelUsuario;
  historico: RegistroTreino[];
  metricas: MetricasUsuario[];
  feedback: FeedbackTreino[];
  restricoes: string[];
  lesoes: string[];
}

export interface AjusteIA {
  tipo: 'volume' | 'intensidade' | 'frequencia' | 'exercicio' | 'deload';
  motivo: string;
  valorAnterior: any;
  valorNovo: any;
  aplicadoEm: Date;
  confianca: number; // 0-1
}

export interface RecomendacaoIA {
  tipo: 'treino' | 'descanso' | 'nutricao' | 'recuperacao';
  mensagem: string;
  prioridade: 'baixa' | 'media' | 'alta';
  acoes: string[];
}

// ============================================
// NOTIFICAÇÕES E MOTIVAÇÃO
// ============================================

export interface Notificacao {
  id: string;
  usuarioId: string;
  tipo: 'treino' | 'conquista' | 'lembrete' | 'motivacao' | 'social';
  titulo: string;
  mensagem: string;
  lida: boolean;
  criadaEm: Date;
  acaoUrl?: string;
}

export interface FraseMotivacional {
  id: string;
  texto: string;
  autor?: string;
  categoria: 'motivacao' | 'disciplina' | 'superacao' | 'foco';
}

// ============================================
// MONETIZAÇÃO
// ============================================

export interface PlanoAssinatura {
  id: string;
  nome: 'gratuito' | 'premium' | 'elite';
  preco: number;
  periodo: 'mensal' | 'anual';
  recursos: string[];
  limites: {
    fichasTreino: number;
    exerciciosPorFicha: number;
    historicoMeses: number;
    acessoIA: boolean;
    acessoRanking: boolean;
    suportePersonalizado: boolean;
  };
}

export interface AssinaturaUsuario {
  usuarioId: string;
  plano: PlanoAssinatura;
  dataInicio: Date;
  dataFim: Date;
  ativa: boolean;
  renovacaoAutomatica: boolean;
}
