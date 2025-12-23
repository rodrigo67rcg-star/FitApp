// ============================================
// MOTOR DE IA DO FITAPP
// Sistema de geração e adaptação inteligente de treinos
// ============================================

import {
  PerfilUsuario,
  FichaTreino,
  Exercicio,
  RegistroTreino,
  FeedbackTreino,
  AjusteIA,
  RecomendacaoIA,
  ObjetivoTreino,
  NivelUsuario,
  DiaTreino,
  GrupoMuscular
} from './types';

// ============================================
// GERAÇÃO DE TREINO PERSONALIZADO
// ============================================

export class IAEngine {
  /**
   * Gera um plano de treino completo baseado no perfil do usuário
   */
  static gerarPlanoTreino(perfil: PerfilUsuario, exerciciosDisponiveis: Exercicio[]): FichaTreino[] {
    const { objetivo, nivel, diasPorSemana, localTreino } = perfil;

    // Filtrar exercícios disponíveis baseado no local
    const exerciciosFiltrados = exerciciosDisponiveis.filter(ex => 
      ex.tipo === localTreino || localTreino === 'ambos'
    );

    // Definir split de treino baseado nos dias
    const split = this.definirSplit(diasPorSemana, objetivo);

    // Gerar fichas para cada dia do split
    const fichas: FichaTreino[] = split.map((diaSplit, index) => {
      const exerciciosFicha = this.selecionarExercicios(
        exerciciosFiltrados,
        diaSplit.grupos,
        nivel,
        objetivo
      );

      // Ajustar volume baseado no nível
      const exerciciosAjustados = this.ajustarVolume(exerciciosFicha, nivel, objetivo);

      return {
        id: `ficha_${Date.now()}_${index}`,
        nome: diaSplit.nome,
        dia: diaSplit.dia,
        tipo: localTreino,
        exercicios: exerciciosAjustados,
        criadoEm: new Date(),
        objetivo,
        nivel,
        duracaoEstimada: this.calcularDuracaoEstimada(exerciciosAjustados)
      };
    });

    return fichas;
  }

  /**
   * Define o split de treino baseado nos dias disponíveis
   */
  private static definirSplit(dias: number, objetivo: ObjetivoTreino): {
    dia: DiaTreino;
    nome: string;
    grupos: GrupoMuscular[];
  }[] {
    // Para hipertrofia e força: splits mais específicos
    if (objetivo === 'hipertrofia' || objetivo === 'forca') {
      if (dias === 2) {
        return [
          { dia: 'A', nome: 'Superior', grupos: ['Peito', 'Costas', 'Ombros', 'Bíceps', 'Tríceps'] },
          { dia: 'B', nome: 'Inferior', grupos: ['Pernas', 'Abdômen'] }
        ];
      } else if (dias === 3) {
        return [
          { dia: 'A', nome: 'Push (Empurrar)', grupos: ['Peito', 'Ombros', 'Tríceps'] },
          { dia: 'B', nome: 'Pull (Puxar)', grupos: ['Costas', 'Bíceps'] },
          { dia: 'C', nome: 'Legs (Pernas)', grupos: ['Pernas', 'Abdômen'] }
        ];
      } else if (dias === 4) {
        return [
          { dia: 'A', nome: 'Peito e Tríceps', grupos: ['Peito', 'Tríceps'] },
          { dia: 'B', nome: 'Costas e Bíceps', grupos: ['Costas', 'Bíceps'] },
          { dia: 'C', nome: 'Pernas', grupos: ['Pernas'] },
          { dia: 'D', nome: 'Ombros e Abdômen', grupos: ['Ombros', 'Abdômen'] }
        ];
      } else if (dias === 5) {
        return [
          { dia: 'A', nome: 'Peito', grupos: ['Peito'] },
          { dia: 'B', nome: 'Costas', grupos: ['Costas'] },
          { dia: 'C', nome: 'Pernas', grupos: ['Pernas'] },
          { dia: 'D', nome: 'Ombros', grupos: ['Ombros'] },
          { dia: 'E', nome: 'Braços e Abdômen', grupos: ['Bíceps', 'Tríceps', 'Abdômen'] }
        ];
      } else {
        return [
          { dia: 'A', nome: 'Peito', grupos: ['Peito'] },
          { dia: 'B', nome: 'Costas', grupos: ['Costas'] },
          { dia: 'C', nome: 'Pernas (Quadríceps)', grupos: ['Pernas'] },
          { dia: 'D', nome: 'Ombros', grupos: ['Ombros'] },
          { dia: 'E', nome: 'Braços', grupos: ['Bíceps', 'Tríceps'] },
          { dia: 'F', nome: 'Pernas (Posteriores)', grupos: ['Pernas', 'Abdômen'] }
        ];
      }
    }

    // Para emagrecimento e resistência: mais full body e cardio
    if (objetivo === 'emagrecimento' || objetivo === 'resistencia') {
      if (dias <= 3) {
        return [
          { dia: 'A', nome: 'Full Body A', grupos: ['Peito', 'Costas', 'Pernas', 'Cardio'] },
          { dia: 'B', nome: 'Full Body B', grupos: ['Ombros', 'Bíceps', 'Tríceps', 'Abdômen', 'Cardio'] },
          { dia: 'C', nome: 'Full Body C', grupos: ['Peito', 'Costas', 'Pernas', 'Cardio'] }
        ].slice(0, dias);
      } else {
        return [
          { dia: 'A', nome: 'Superior e Cardio', grupos: ['Peito', 'Costas', 'Ombros', 'Cardio'] },
          { dia: 'B', nome: 'Inferior e Core', grupos: ['Pernas', 'Abdômen', 'Cardio'] },
          { dia: 'C', nome: 'Full Body', grupos: ['Peito', 'Costas', 'Pernas', 'Cardio'] },
          { dia: 'D', nome: 'Braços e Cardio', grupos: ['Bíceps', 'Tríceps', 'Ombros', 'Cardio'] }
        ].slice(0, dias);
      }
    }

    // Padrão para saúde geral
    return [
      { dia: 'A', nome: 'Full Body A', grupos: ['Peito', 'Costas', 'Pernas'] },
      { dia: 'B', nome: 'Full Body B', grupos: ['Ombros', 'Bíceps', 'Tríceps', 'Abdômen'] },
      { dia: 'C', nome: 'Full Body C', grupos: ['Peito', 'Costas', 'Pernas', 'Abdômen'] }
    ].slice(0, dias);
  }

  /**
   * Seleciona exercícios apropriados para os grupos musculares
   */
  private static selecionarExercicios(
    exercicios: Exercicio[],
    grupos: GrupoMuscular[],
    nivel: NivelUsuario,
    objetivo: ObjetivoTreino
  ): Exercicio[] {
    const selecionados: Exercicio[] = [];

    grupos.forEach(grupo => {
      // Filtrar exercícios do grupo e nível apropriado
      const exerciciosGrupo = exercicios.filter(ex => 
        ex.grupoMuscular === grupo &&
        (ex.dificuldade === nivel || 
         (nivel === 'intermediario' && ex.dificuldade === 'iniciante') ||
         (nivel === 'avancado' && ex.dificuldade !== 'avancado'))
      );

      if (exerciciosGrupo.length === 0) return;

      // Quantidade de exercícios por grupo baseado no objetivo e nível
      let quantidade = 2;
      if (objetivo === 'hipertrofia' || objetivo === 'forca') {
        quantidade = nivel === 'iniciante' ? 2 : nivel === 'intermediario' ? 3 : 4;
      } else if (objetivo === 'emagrecimento') {
        quantidade = 2; // Menos exercícios, mais intensidade
      }

      // Priorizar exercícios compostos para iniciantes
      const exerciciosOrdenados = [...exerciciosGrupo].sort((a, b) => {
        if (nivel === 'iniciante') {
          const aComposto = a.equipamento.length > 1 || a.nome.includes('Agachamento') || a.nome.includes('Supino');
          const bComposto = b.equipamento.length > 1 || b.nome.includes('Agachamento') || b.nome.includes('Supino');
          return (bComposto ? 1 : 0) - (aComposto ? 1 : 0);
        }
        return 0;
      });

      // Selecionar exercícios variados
      const exerciciosSelecionados = exerciciosOrdenados
        .slice(0, Math.min(quantidade, exerciciosOrdenados.length));

      selecionados.push(...exerciciosSelecionados);
    });

    return selecionados;
  }

  /**
   * Ajusta volume (séries e repetições) baseado no nível e objetivo
   */
  private static ajustarVolume(
    exercicios: Exercicio[],
    nivel: NivelUsuario,
    objetivo: ObjetivoTreino
  ): Exercicio[] {
    return exercicios.map(ex => {
      let series = ex.series;
      let repeticoes = ex.repeticoes;

      // Ajustar baseado no nível
      if (nivel === 'iniciante') {
        series = Math.max(2, series - 1);
      } else if (nivel === 'avancado') {
        series = Math.min(5, series + 1);
      }

      // Ajustar baseado no objetivo
      if (objetivo === 'forca') {
        repeticoes = '4-6';
        series = Math.min(5, series + 1);
      } else if (objetivo === 'hipertrofia') {
        repeticoes = '8-12';
      } else if (objetivo === 'resistencia' || objetivo === 'emagrecimento') {
        repeticoes = '12-15';
        series = Math.max(3, series);
      }

      return {
        ...ex,
        series,
        repeticoes
      };
    });
  }

  /**
   * Calcula duração estimada do treino
   */
  private static calcularDuracaoEstimada(exercicios: Exercicio[]): number {
    let duracaoTotal = 0;

    exercicios.forEach(ex => {
      // Tempo por série: ~30-45 segundos de execução + descanso
      const tempoPorSerie = 40 + ex.descanso;
      duracaoTotal += ex.series * tempoPorSerie;
    });

    // Adicionar 5 minutos de aquecimento
    duracaoTotal += 300;

    // Converter para minutos
    return Math.ceil(duracaoTotal / 60);
  }

  // ============================================
  // ADAPTAÇÃO INTELIGENTE
  // ============================================

  /**
   * Analisa feedback e ajusta o treino automaticamente
   */
  static analisarFeedbackEAjustar(
    feedback: FeedbackTreino,
    fichaAtual: FichaTreino,
    historico: RegistroTreino[]
  ): { fichaAjustada: FichaTreino; ajustes: AjusteIA[] } {
    const ajustes: AjusteIA[] = [];
    let fichaAjustada = { ...fichaAtual };

    // Se treino foi muito fácil: aumentar volume ou intensidade
    if (feedback.dificuldade === 'facil' && feedback.energia >= 4) {
      ajustes.push({
        tipo: 'volume',
        motivo: 'Treino relatado como fácil com alta energia',
        valorAnterior: fichaAtual.exercicios.map(ex => ex.series),
        valorNovo: 'Aumentar 1 série em exercícios principais',
        aplicadoEm: new Date(),
        confianca: 0.8
      });

      fichaAjustada.exercicios = fichaAtual.exercicios.map((ex, idx) => {
        if (idx < 3) { // Primeiros 3 exercícios (principais)
          return { ...ex, series: ex.series + 1 };
        }
        return ex;
      });
    }

    // Se treino foi muito difícil: reduzir volume
    if (feedback.dificuldade === 'dificil' && feedback.energia <= 2) {
      ajustes.push({
        tipo: 'volume',
        motivo: 'Treino relatado como difícil com baixa energia',
        valorAnterior: fichaAtual.exercicios.map(ex => ex.series),
        valorNovo: 'Reduzir 1 série em exercícios',
        aplicadoEm: new Date(),
        confianca: 0.9
      });

      fichaAjustada.exercicios = fichaAtual.exercicios.map(ex => ({
        ...ex,
        series: Math.max(2, ex.series - 1)
      }));
    }

    // Se sentiu dor: remover exercício problemático
    if (feedback.sentidoDor && feedback.localDor) {
      ajustes.push({
        tipo: 'exercicio',
        motivo: `Dor relatada em: ${feedback.localDor}`,
        valorAnterior: fichaAtual.exercicios.length,
        valorNovo: 'Remover exercícios que possam causar dor',
        aplicadoEm: new Date(),
        confianca: 0.95
      });

      // Filtrar exercícios que trabalham a região com dor
      fichaAjustada.exercicios = fichaAtual.exercicios.filter(ex => {
        const localDorLower = feedback.localDor!.toLowerCase();
        const grupoLower = ex.grupoMuscular.toLowerCase();
        return !grupoLower.includes(localDorLower);
      });
    }

    // Verificar necessidade de deload (4+ treinos consecutivos difíceis)
    const ultimosTreinos = historico.slice(-4);
    const treinosDificeis = ultimosTreinos.filter(t => t.feedback.dificuldade === 'dificil').length;

    if (treinosDificeis >= 3) {
      ajustes.push({
        tipo: 'deload',
        motivo: 'Múltiplos treinos consecutivos relatados como difíceis',
        valorAnterior: 'Volume normal',
        valorNovo: 'Reduzir volume em 30% por 1 semana',
        aplicadoEm: new Date(),
        confianca: 0.85
      });

      fichaAjustada.exercicios = fichaAtual.exercicios.map(ex => ({
        ...ex,
        series: Math.max(2, Math.floor(ex.series * 0.7))
      }));
    }

    return { fichaAjustada, ajustes };
  }

  /**
   * Gera recomendações personalizadas baseadas no histórico
   */
  static gerarRecomendacoes(
    perfil: PerfilUsuario,
    historico: RegistroTreino[]
  ): RecomendacaoIA[] {
    const recomendacoes: RecomendacaoIA[] = [];

    // Verificar consistência
    const ultimaSemana = historico.filter(t => {
      const diasAtras = (Date.now() - t.data.getTime()) / (1000 * 60 * 60 * 24);
      return diasAtras <= 7;
    });

    if (ultimaSemana.length < perfil.diasPorSemana) {
      recomendacoes.push({
        tipo: 'treino',
        mensagem: `Você treinou ${ultimaSemana.length} de ${perfil.diasPorSemana} dias planejados esta semana. Mantenha a consistência!`,
        prioridade: 'media',
        acoes: ['Agendar próximo treino', 'Ver progresso semanal']
      });
    }

    // Verificar evolução de carga
    if (historico.length >= 10) {
      const ultimos10 = historico.slice(-10);
      const cargasMedias = ultimos10.map(t => {
        const volumeTotal = t.exerciciosRealizados.reduce((acc, ex) => {
          const volumeEx = ex.series.reduce((sum, s) => sum + (s.carga * s.repeticoes), 0);
          return acc + volumeEx;
        }, 0);
        return volumeTotal / t.exerciciosRealizados.length;
      });

      const primeiraMetade = cargasMedias.slice(0, 5).reduce((a, b) => a + b, 0) / 5;
      const segundaMetade = cargasMedias.slice(5).reduce((a, b) => a + b, 0) / 5;

      if (segundaMetade <= primeiraMetade * 1.05) {
        recomendacoes.push({
          tipo: 'treino',
          mensagem: 'Sua carga não está progredindo. Considere aumentar o peso ou repetições!',
          prioridade: 'alta',
          acoes: ['Ver evolução de carga', 'Ajustar treino']
        });
      }
    }

    // Verificar descanso
    const ultimoTreino = historico[historico.length - 1];
    if (ultimoTreino) {
      const diasDesdeUltimoTreino = (Date.now() - ultimoTreino.data.getTime()) / (1000 * 60 * 60 * 24);
      
      if (diasDesdeUltimoTreino > 3) {
        recomendacoes.push({
          tipo: 'treino',
          mensagem: `Faz ${Math.floor(diasDesdeUltimoTreino)} dias desde seu último treino. Hora de voltar!`,
          prioridade: 'alta',
          acoes: ['Iniciar treino agora', 'Ver próximo treino']
        });
      }
    }

    return recomendacoes;
  }

  /**
   * Calcula progressão de carga recomendada
   */
  static calcularProgressaoCarga(
    exercicioId: string,
    historico: RegistroTreino[],
    nivel: NivelUsuario
  ): number {
    // Encontrar últimas execuções do exercício
    const execucoes = historico
      .flatMap(t => t.exerciciosRealizados)
      .filter(ex => ex.exercicioId === exercicioId)
      .slice(-3);

    if (execucoes.length === 0) return 0;

    // Calcular carga média das últimas execuções
    const cargaMedia = execucoes.reduce((acc, ex) => {
      const cargaEx = ex.series.reduce((sum, s) => sum + s.carga, 0) / ex.series.length;
      return acc + cargaEx;
    }, 0) / execucoes.length;

    // Incremento baseado no nível
    const incremento = nivel === 'iniciante' ? 2.5 : nivel === 'intermediario' ? 5 : 7.5;

    // Se completou todas as séries com boa forma, sugerir aumento
    const ultimaExecucao = execucoes[execucoes.length - 1];
    const todasSeriesConcluidas = ultimaExecucao.series.every(s => s.concluida);

    if (todasSeriesConcluidas) {
      return cargaMedia + incremento;
    }

    return cargaMedia;
  }
}
