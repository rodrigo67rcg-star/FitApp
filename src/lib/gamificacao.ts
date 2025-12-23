// ============================================
// SISTEMA DE GAMIFICAÇÃO E RANKING
// ============================================

import {
  UsuarioRanking,
  Badge,
  SistemaPontos,
  Ranking,
  RegistroTreino,
  FeedbackTreino
} from './types';

// ============================================
// CONFIGURAÇÃO DO SISTEMA DE PONTOS
// ============================================

export const PONTOS_CONFIG: SistemaPontos = {
  treinoConcluido: 100,
  sequencia3Dias: 50,
  sequencia7Dias: 200,
  sequencia30Dias: 1000,
  recordePessoal: 150,
  aumentoCarga: 75,
  treinoCompleto: 50, // Bonus por completar todos exercícios
  feedbackPositivo: 25
};

// ============================================
// BADGES DISPONÍVEIS
// ============================================

export const BADGES_DISPONIVEIS: Badge[] = [
  // Badges Comuns
  {
    id: 'primeiro_treino',
    nome: 'Primeira Vez',
    descricao: 'Complete seu primeiro treino',
    icon: '🎯',
    raridade: 'comum'
  },
  {
    id: 'sequencia_3',
    nome: 'Consistente',
    descricao: 'Treine 3 dias seguidos',
    icon: '🔥',
    raridade: 'comum'
  },
  {
    id: 'primeira_semana',
    nome: 'Uma Semana',
    descricao: 'Complete uma semana de treinos',
    icon: '📅',
    raridade: 'comum'
  },

  // Badges Raros
  {
    id: 'sequencia_7',
    nome: 'Imparável',
    descricao: 'Treine 7 dias seguidos',
    icon: '⚡',
    raridade: 'raro'
  },
  {
    id: 'primeiro_recorde',
    nome: 'Quebrador de Recordes',
    descricao: 'Estabeleça seu primeiro recorde pessoal',
    icon: '🏆',
    raridade: 'raro'
  },
  {
    id: 'mes_completo',
    nome: 'Mestre da Consistência',
    descricao: 'Não perca nenhum treino por 30 dias',
    icon: '👑',
    raridade: 'raro'
  },

  // Badges Épicos
  {
    id: 'sequencia_30',
    nome: 'Lenda Viva',
    descricao: 'Treine 30 dias seguidos',
    icon: '💎',
    raridade: 'epico'
  },
  {
    id: 'evolucao_100',
    nome: 'Transformação',
    descricao: 'Complete 100 treinos',
    icon: '🦾',
    raridade: 'epico'
  },
  {
    id: 'recordista',
    nome: 'Recordista',
    descricao: 'Estabeleça 10 recordes pessoais',
    icon: '🥇',
    raridade: 'epico'
  },

  // Badges Lendários
  {
    id: 'ano_perfeito',
    nome: 'Ano Perfeito',
    descricao: 'Treine todos os dias planejados por 1 ano',
    icon: '🌟',
    raridade: 'lendario'
  },
  {
    id: 'top_10',
    nome: 'Elite Global',
    descricao: 'Entre no Top 10 do ranking global',
    icon: '👑',
    raridade: 'lendario'
  },
  {
    id: 'evolucao_500',
    nome: 'Imortal',
    descricao: 'Complete 500 treinos',
    icon: '⚡',
    raridade: 'lendario'
  }
];

// ============================================
// SISTEMA DE GAMIFICAÇÃO
// ============================================

export class SistemaGamificacao {
  /**
   * Calcula pontos ganhos por um treino
   */
  static calcularPontosTreino(
    registro: RegistroTreino,
    sequenciaAtual: number,
    ehRecordePessoal: boolean = false
  ): { pontos: number; detalhes: string[] } {
    let pontos = 0;
    const detalhes: string[] = [];

    // Pontos base por completar treino
    pontos += PONTOS_CONFIG.treinoConcluido;
    detalhes.push(`+${PONTOS_CONFIG.treinoConcluido} pts - Treino concluído`);

    // Bonus por treino completo (todos exercícios)
    const todosExerciciosConcluidos = registro.exerciciosRealizados.every(ex => ex.concluido);
    if (todosExerciciosConcluidos) {
      pontos += PONTOS_CONFIG.treinoCompleto;
      detalhes.push(`+${PONTOS_CONFIG.treinoCompleto} pts - Treino completo`);
    }

    // Bonus por sequência
    if (sequenciaAtual >= 3) {
      pontos += PONTOS_CONFIG.sequencia3Dias;
      detalhes.push(`+${PONTOS_CONFIG.sequencia3Dias} pts - Sequência de ${sequenciaAtual} dias`);
    }
    if (sequenciaAtual >= 7) {
      pontos += PONTOS_CONFIG.sequencia7Dias;
      detalhes.push(`+${PONTOS_CONFIG.sequencia7Dias} pts - Sequência de 7 dias!`);
    }
    if (sequenciaAtual >= 30) {
      pontos += PONTOS_CONFIG.sequencia30Dias;
      detalhes.push(`+${PONTOS_CONFIG.sequencia30Dias} pts - Sequência de 30 dias!!!`);
    }

    // Bonus por recorde pessoal
    if (ehRecordePessoal) {
      pontos += PONTOS_CONFIG.recordePessoal;
      detalhes.push(`+${PONTOS_CONFIG.recordePessoal} pts - Novo recorde pessoal!`);
    }

    // Bonus por feedback positivo
    if (registro.feedback.dificuldade === 'medio' && registro.feedback.energia >= 3) {
      pontos += PONTOS_CONFIG.feedbackPositivo;
      detalhes.push(`+${PONTOS_CONFIG.feedbackPositivo} pts - Ótimo desempenho`);
    }

    return { pontos, detalhes };
  }

  /**
   * Verifica e concede badges baseado no progresso
   */
  static verificarBadges(
    usuarioId: string,
    historico: RegistroTreino[],
    sequenciaAtual: number,
    sequenciaMaxima: number,
    badgesAtuais: Badge[]
  ): Badge[] {
    const novasBadges: Badge[] = [];
    const idsAtuais = new Set(badgesAtuais.map(b => b.id));

    // Primeiro treino
    if (historico.length === 1 && !idsAtuais.has('primeiro_treino')) {
      const badge = BADGES_DISPONIVEIS.find(b => b.id === 'primeiro_treino')!;
      novasBadges.push({ ...badge, conquistadoEm: new Date() });
    }

    // Sequência de 3 dias
    if (sequenciaAtual >= 3 && !idsAtuais.has('sequencia_3')) {
      const badge = BADGES_DISPONIVEIS.find(b => b.id === 'sequencia_3')!;
      novasBadges.push({ ...badge, conquistadoEm: new Date() });
    }

    // Sequência de 7 dias
    if (sequenciaAtual >= 7 && !idsAtuais.has('sequencia_7')) {
      const badge = BADGES_DISPONIVEIS.find(b => b.id === 'sequencia_7')!;
      novasBadges.push({ ...badge, conquistadoEm: new Date() });
    }

    // Sequência de 30 dias
    if (sequenciaAtual >= 30 && !idsAtuais.has('sequencia_30')) {
      const badge = BADGES_DISPONIVEIS.find(b => b.id === 'sequencia_30')!;
      novasBadges.push({ ...badge, conquistadoEm: new Date() });
    }

    // Primeira semana
    const primeiroTreino = historico[0]?.data;
    const ultimoTreino = historico[historico.length - 1]?.data;
    if (primeiroTreino && ultimoTreino) {
      const diasEntreTreinos = (ultimoTreino.getTime() - primeiroTreino.getTime()) / (1000 * 60 * 60 * 24);
      if (diasEntreTreinos >= 7 && !idsAtuais.has('primeira_semana')) {
        const badge = BADGES_DISPONIVEIS.find(b => b.id === 'primeira_semana')!;
        novasBadges.push({ ...badge, conquistadoEm: new Date() });
      }
    }

    // 100 treinos
    if (historico.length >= 100 && !idsAtuais.has('evolucao_100')) {
      const badge = BADGES_DISPONIVEIS.find(b => b.id === 'evolucao_100')!;
      novasBadges.push({ ...badge, conquistadoEm: new Date() });
    }

    // 500 treinos
    if (historico.length >= 500 && !idsAtuais.has('evolucao_500')) {
      const badge = BADGES_DISPONIVEIS.find(b => b.id === 'evolucao_500')!;
      novasBadges.push({ ...badge, conquistadoEm: new Date() });
    }

    return novasBadges;
  }

  /**
   * Calcula nível do usuário baseado em pontos
   */
  static calcularNivel(pontos: number): number {
    // Progressão exponencial: nível 1 = 0 pts, nível 2 = 500 pts, nível 3 = 1500 pts, etc.
    return Math.floor(Math.sqrt(pontos / 250)) + 1;
  }

  /**
   * Calcula pontos necessários para próximo nível
   */
  static pontosProximoNivel(nivelAtual: number): number {
    const proximoNivel = nivelAtual + 1;
    return Math.pow(proximoNivel - 1, 2) * 250;
  }

  /**
   * Calcula sequência atual de treinos
   */
  static calcularSequencia(historico: RegistroTreino[]): { atual: number; maxima: number } {
    if (historico.length === 0) return { atual: 0, maxima: 0 };

    // Ordenar por data
    const ordenado = [...historico].sort((a, b) => b.data.getTime() - a.data.getTime());

    let sequenciaAtual = 0;
    let sequenciaMaxima = 0;
    let sequenciaTemp = 0;
    let dataAnterior: Date | null = null;

    for (const treino of ordenado) {
      if (!dataAnterior) {
        // Primeiro treino
        const hoje = new Date();
        const diasDesdeUltimo = (hoje.getTime() - treino.data.getTime()) / (1000 * 60 * 60 * 24);
        
        if (diasDesdeUltimo <= 1) {
          sequenciaAtual = 1;
          sequenciaTemp = 1;
        }
        dataAnterior = treino.data;
        continue;
      }

      const diasEntre = (dataAnterior.getTime() - treino.data.getTime()) / (1000 * 60 * 60 * 24);

      if (diasEntre <= 1) {
        // Treinos consecutivos
        sequenciaTemp++;
        if (sequenciaAtual > 0) sequenciaAtual++;
      } else {
        // Quebrou a sequência
        sequenciaMaxima = Math.max(sequenciaMaxima, sequenciaTemp);
        sequenciaTemp = 1;
        sequenciaAtual = 0;
      }

      dataAnterior = treino.data;
    }

    sequenciaMaxima = Math.max(sequenciaMaxima, sequenciaTemp, sequenciaAtual);

    return { atual: sequenciaAtual, maxima: sequenciaMaxima };
  }
}

// ============================================
// SISTEMA DE RANKING
// ============================================

export class SistemaRanking {
  /**
   * Gera ranking global
   */
  static gerarRanking(usuarios: UsuarioRanking[]): Ranking {
    return this.gerarRankingGlobal(usuarios);
  }

  static gerarRankingGlobal(usuarios: UsuarioRanking[]): Ranking {
    // Ordenar por pontos
    const ordenado = [...usuarios].sort((a, b) => b.pontos - a.pontos);

    // Atribuir posições
    const comPosicoes = ordenado.map((usuario, index) => ({
      ...usuario,
      posicao: index + 1
    }));

    return {
      tipo: 'global',
      usuarios: comPosicoes,
      atualizadoEm: new Date()
    };
  }

  /**
   * Gera ranking semanal
   */
  static gerarRankingSemanal(
    usuarios: UsuarioRanking[],
    historicoSemanal: Map<string, RegistroTreino[]>
  ): Ranking {
    // Calcular pontos da semana para cada usuário
    const usuariosComPontosSemana = usuarios.map(usuario => {
      const treinosSemana = historicoSemanal.get(usuario.usuarioId) || [];
      
      let pontosSemana = 0;
      treinosSemana.forEach(treino => {
        const { pontos } = SistemaGamificacao.calcularPontosTreino(treino, 0);
        pontosSemana += pontos;
      });

      return {
        ...usuario,
        pontos: pontosSemana
      };
    });

    // Ordenar por pontos da semana
    const ordenado = usuariosComPontosSemana.sort((a, b) => b.pontos - a.pontos);

    // Atribuir posições
    const comPosicoes = ordenado.map((usuario, index) => ({
      ...usuario,
      posicao: index + 1
    }));

    return {
      tipo: 'semanal',
      usuarios: comPosicoes,
      atualizadoEm: new Date()
    };
  }

  /**
   * Obtém contexto do usuário no ranking (posição, quem está acima/abaixo)
   */
  static obterContextoUsuario(
    ranking: Ranking,
    usuarioId: string
  ): {
    usuario: UsuarioRanking;
    acima: UsuarioRanking | null;
    abaixo: UsuarioRanking | null;
    top10: UsuarioRanking[];
  } | null {
    const usuario = ranking.usuarios.find(u => u.usuarioId === usuarioId);
    if (!usuario) return null;

    const posicao = usuario.posicao;
    const acima = posicao > 1 ? ranking.usuarios[posicao - 2] : null;
    const abaixo = posicao < ranking.usuarios.length ? ranking.usuarios[posicao] : null;
    const top10 = ranking.usuarios.slice(0, 10);

    return { usuario, acima, abaixo, top10 };
  }

  /**
   * Gera mensagem motivacional baseada na posição
   */
  static gerarMensagemMotivacional(posicao: number, totalUsuarios: number): string {
    const percentil = (posicao / totalUsuarios) * 100;

    if (posicao === 1) {
      return '👑 Você é o #1! Continue dominando!';
    } else if (posicao <= 10) {
      return `🔥 Top 10! Você está entre os melhores!`;
    } else if (posicao <= 100) {
      return `⚡ Top 100! Continue subindo!`;
    } else if (percentil <= 25) {
      return `💪 Top 25%! Você está indo muito bem!`;
    } else if (percentil <= 50) {
      return `📈 Metade superior! Continue assim!`;
    } else {
      return `🎯 Continue treinando! Cada dia é uma vitória!`;
    }
  }
}
