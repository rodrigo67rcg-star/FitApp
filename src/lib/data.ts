import { Exercicio, Objetivo, GrupoMuscular } from './types';

// ============================================
// OBJETIVOS DISPONÍVEIS
// ============================================

export const objetivosDisponiveis: Objetivo[] = [
  {
    id: 'hipertrofia',
    nome: 'Hipertrofia',
    descricao: 'Ganhar massa muscular e volume',
    icon: '💪',
    foco: ['Treinos pesados', 'Alta intensidade', '8-12 repetições', 'Volume progressivo']
  },
  {
    id: 'emagrecimento',
    nome: 'Emagrecimento',
    descricao: 'Perder gordura corporal',
    icon: '🔥',
    foco: ['Alta queima calórica', 'Circuitos', 'Cardio intenso', 'Déficit calórico']
  },
  {
    id: 'forca',
    nome: 'Força',
    descricao: 'Aumentar força máxima',
    icon: '⚡',
    foco: ['Cargas pesadas', 'Baixas repetições', 'Descanso longo', 'Compostos']
  },
  {
    id: 'resistencia',
    nome: 'Resistência',
    descricao: 'Melhorar condicionamento físico',
    icon: '🏃',
    foco: ['Cardio', 'Corrida', 'Ciclismo', 'Alta duração']
  },
  {
    id: 'saude',
    nome: 'Saúde Geral',
    descricao: 'Bem-estar e qualidade de vida',
    icon: '🥗',
    foco: ['Alimentação saudável', 'Equilíbrio', 'Nutrição', 'Longevidade']
  },
  {
    id: 'definicao',
    nome: 'Definição',
    descricao: 'Manter massa e perder gordura',
    icon: '✨',
    foco: ['Treino misto', 'Cardio + Musculação', 'Dieta controlada', 'Cutting']
  }
];

// ============================================
// EXERCÍCIOS PARA HIPERTROFIA
// ============================================

export const exerciciosHipertrofia: Exercicio[] = [
  // PEITO
  {
    id: 'hip_supino_reto',
    nome: 'Supino Reto',
    grupoMuscular: 'Peito',
    tipo: 'academia',
    series: '4',
    repeticoes: '8-10',
    descanso: 90,
    cadencia: '2-0-2-0',
    dica: 'Controle total do movimento, desça até o peito',
    errosComuns: ['Tirar o bumbum do banco', 'Não controlar a descida'],
    alternativas: ['Supino com halteres', 'Supino inclinado'],
    dificuldade: 'intermediario',
    equipamento: ['Barra', 'Banco'],
    calorias: 15
  },
  {
    id: 'hip_crucifixo',
    nome: 'Crucifixo Inclinado',
    grupoMuscular: 'Peito',
    tipo: 'academia',
    series: '4',
    repeticoes: '10-12',
    descanso: 60,
    cadencia: '2-1-2-0',
    dica: 'Mantenha leve flexão nos cotovelos',
    errosComuns: ['Dobrar muito os cotovelos'],
    alternativas: ['Crucifixo reto', 'Peck deck'],
    dificuldade: 'intermediario',
    equipamento: ['Halteres', 'Banco inclinado'],
    calorias: 12
  },
  // COSTAS
  {
    id: 'hip_barra_fixa',
    nome: 'Barra Fixa',
    grupoMuscular: 'Costas',
    tipo: 'ambos',
    series: '4',
    repeticoes: '6-10',
    descanso: 90,
    cadencia: '2-0-2-1',
    dica: 'Puxe com os cotovelos, não com as mãos',
    errosComuns: ['Usar muito os braços'],
    alternativas: ['Pulldown', 'Remada'],
    dificuldade: 'avancado',
    equipamento: ['Barra fixa'],
    calorias: 18
  },
  {
    id: 'hip_remada_curvada',
    nome: 'Remada Curvada',
    grupoMuscular: 'Costas',
    tipo: 'academia',
    series: '4',
    repeticoes: '8-10',
    descanso: 90,
    cadencia: '2-0-2-0',
    dica: 'Mantenha as costas retas',
    errosComuns: ['Arredondar as costas'],
    alternativas: ['Remada cavalinho', 'Remada unilateral'],
    dificuldade: 'intermediario',
    equipamento: ['Barra'],
    calorias: 16
  },
  // PERNAS
  {
    id: 'hip_agachamento',
    nome: 'Agachamento Livre',
    grupoMuscular: 'Pernas',
    tipo: 'academia',
    series: '4',
    repeticoes: '8-12',
    descanso: 120,
    cadencia: '3-0-2-0',
    dica: 'Desça até paralelo ou abaixo',
    errosComuns: ['Joelhos para dentro', 'Não descer o suficiente'],
    alternativas: ['Leg press', 'Agachamento hack'],
    dificuldade: 'intermediario',
    equipamento: ['Barra', 'Rack'],
    calorias: 20
  },
  {
    id: 'hip_leg_press',
    nome: 'Leg Press 45°',
    grupoMuscular: 'Pernas',
    tipo: 'academia',
    series: '4',
    repeticoes: '10-15',
    descanso: 90,
    cadencia: '2-0-2-0',
    dica: 'Não trave os joelhos no topo',
    errosComuns: ['Travar joelhos', 'Tirar o bumbum do banco'],
    alternativas: ['Agachamento', 'Hack squat'],
    dificuldade: 'iniciante',
    equipamento: ['Leg press'],
    calorias: 18
  }
];

// ============================================
// EXERCÍCIOS PARA EMAGRECIMENTO
// ============================================

export const exerciciosEmagrecimento: Exercicio[] = [
  {
    id: 'emag_burpee',
    nome: 'Burpee',
    grupoMuscular: 'Cardio',
    tipo: 'ambos',
    series: '4',
    repeticoes: '15-20',
    descanso: 45,
    cadencia: 'explosivo',
    dica: 'Mantenha ritmo constante',
    errosComuns: ['Não descer completamente'],
    alternativas: ['Mountain climber', 'Jumping jacks'],
    dificuldade: 'intermediario',
    equipamento: [],
    calorias: 25
  },
  {
    id: 'emag_mountain_climber',
    nome: 'Mountain Climber',
    grupoMuscular: 'Cardio',
    tipo: 'ambos',
    series: '4',
    repeticoes: '30-40',
    descanso: 30,
    cadencia: 'rápido',
    dica: 'Mantenha o core contraído',
    errosComuns: ['Levantar o quadril'],
    alternativas: ['Burpee', 'High knees'],
    dificuldade: 'iniciante',
    equipamento: [],
    calorias: 20
  },
  {
    id: 'emag_jump_squat',
    nome: 'Jump Squat',
    grupoMuscular: 'Pernas',
    tipo: 'ambos',
    series: '4',
    repeticoes: '15-20',
    descanso: 45,
    cadencia: 'explosivo',
    dica: 'Aterrisse suavemente',
    errosComuns: ['Aterrissagem dura'],
    alternativas: ['Agachamento', 'Box jump'],
    dificuldade: 'intermediario',
    equipamento: [],
    calorias: 22
  }
];

// ============================================
// EXERCÍCIOS PARA FORÇA
// ============================================

export const exerciciosForca: Exercicio[] = [
  {
    id: 'for_supino_reto',
    nome: 'Supino Reto (Força)',
    grupoMuscular: 'Peito',
    tipo: 'academia',
    series: '5',
    repeticoes: '3-5',
    descanso: 180,
    cadencia: '3-1-1-0',
    dica: 'Carga máxima, técnica perfeita',
    errosComuns: ['Perder a técnica com carga'],
    alternativas: ['Supino inclinado'],
    dificuldade: 'avancado',
    equipamento: ['Barra', 'Banco'],
    calorias: 18
  },
  {
    id: 'for_agachamento',
    nome: 'Agachamento (Força)',
    grupoMuscular: 'Pernas',
    tipo: 'academia',
    series: '5',
    repeticoes: '3-5',
    descanso: 240,
    cadencia: '3-1-1-0',
    dica: 'Máxima carga, máxima tensão',
    errosComuns: ['Compensar com outras partes'],
    alternativas: ['Front squat'],
    dificuldade: 'avancado',
    equipamento: ['Barra', 'Rack'],
    calorias: 22
  },
  {
    id: 'for_levantamento_terra',
    nome: 'Levantamento Terra',
    grupoMuscular: 'Costas',
    tipo: 'academia',
    series: '5',
    repeticoes: '3-5',
    descanso: 240,
    cadencia: '3-0-1-0',
    dica: 'Costas retas sempre',
    errosComuns: ['Arredondar lombar'],
    alternativas: ['Stiff', 'Sumô deadlift'],
    dificuldade: 'avancado',
    equipamento: ['Barra'],
    calorias: 25
  }
];

// ============================================
// EXERCÍCIOS PARA RESISTÊNCIA
// ============================================

export const exerciciosResistencia: Exercicio[] = [
  {
    id: 'res_corrida',
    nome: 'Corrida Contínua',
    grupoMuscular: 'Cardio',
    tipo: 'ambos',
    series: '1',
    repeticoes: '20-40min',
    descanso: 0,
    cadencia: 'moderado',
    dica: 'Mantenha ritmo constante',
    errosComuns: ['Começar muito rápido'],
    alternativas: ['Bicicleta', 'Elíptico'],
    dificuldade: 'iniciante',
    equipamento: [],
    calorias: 150
  },
  {
    id: 'res_hiit',
    nome: 'HIIT (Tiros)',
    grupoMuscular: 'Cardio',
    tipo: 'ambos',
    series: '8-10',
    repeticoes: '30s sprint / 30s descanso',
    descanso: 30,
    cadencia: 'máximo',
    dica: 'Dê tudo nos sprints',
    errosComuns: ['Não dar máximo esforço'],
    alternativas: ['Bike HIIT', 'Remo HIIT'],
    dificuldade: 'avancado',
    equipamento: [],
    calorias: 180
  },
  {
    id: 'res_pular_corda',
    nome: 'Pular Corda',
    grupoMuscular: 'Cardio',
    tipo: 'ambos',
    series: '5',
    repeticoes: '3min',
    descanso: 60,
    cadencia: 'rápido',
    dica: 'Use os pulsos, não os braços',
    errosComuns: ['Pular muito alto'],
    alternativas: ['Corrida', 'Bike'],
    dificuldade: 'intermediario',
    equipamento: ['Corda'],
    calorias: 120
  }
];

// ============================================
// EXERCÍCIOS PARA DEFINIÇÃO
// ============================================

export const exerciciosDefinicao: Exercicio[] = [
  {
    id: 'def_supino_drop',
    nome: 'Supino com Drop Set',
    grupoMuscular: 'Peito',
    tipo: 'academia',
    series: '3',
    repeticoes: '12-15',
    descanso: 60,
    cadencia: '2-0-2-0',
    dica: 'Reduza carga sem descanso',
    errosComuns: ['Descansar entre drops'],
    alternativas: ['Flexão drop'],
    dificuldade: 'intermediario',
    equipamento: ['Halteres'],
    calorias: 16
  },
  {
    id: 'def_circuito_full',
    nome: 'Circuito Full Body',
    grupoMuscular: 'Cardio',
    tipo: 'ambos',
    series: '3',
    repeticoes: '15-20',
    descanso: 45,
    cadencia: 'controlado',
    dica: 'Sem pausa entre exercícios',
    errosComuns: ['Descansar muito'],
    alternativas: ['HIIT'],
    dificuldade: 'intermediario',
    equipamento: [],
    calorias: 30
  }
];

// ============================================
// EXERCÍCIOS ACADEMIA (ORIGINAL)
// ============================================

export const exerciciosAcademia: Exercicio[] = [
  // PEITO
  {
    id: 'supino_reto',
    nome: 'Supino Reto',
    grupoMuscular: 'Peito',
    tipo: 'academia',
    series: '4',
    repeticoes: '8-12',
    descanso: 90,
    cadencia: '2-0-2-0',
    dica: 'Mantenha os pés firmes no chão e controle a descida da barra',
    errosComuns: ['Tirar o bumbum do banco', 'Não controlar a descida'],
    alternativas: ['Supino com halteres', 'Supino inclinado'],
    dificuldade: 'intermediario',
    equipamento: ['Barra', 'Banco'],
    calorias: 12
  },
  {
    id: 'supino_inclinado',
    nome: 'Supino Inclinado',
    grupoMuscular: 'Peito',
    tipo: 'academia',
    series: '4',
    repeticoes: '8-12',
    descanso: 90,
    cadencia: '2-0-2-0',
    dica: 'Foque na parte superior do peito',
    errosComuns: ['Inclinar muito o banco (máx 45°)'],
    alternativas: ['Supino inclinado com halteres'],
    dificuldade: 'intermediario',
    equipamento: ['Barra', 'Banco inclinado'],
    calorias: 12
  },
  {
    id: 'crucifixo',
    nome: 'Crucifixo',
    grupoMuscular: 'Peito',
    tipo: 'academia',
    series: '3',
    repeticoes: '10-15',
    descanso: 60,
    cadencia: '2-1-2-0',
    dica: 'Mantenha leve flexão nos cotovelos durante todo movimento',
    errosComuns: ['Dobrar muito os cotovelos', 'Usar carga excessiva'],
    alternativas: ['Crucifixo na máquina', 'Peck deck'],
    dificuldade: 'iniciante',
    equipamento: ['Halteres', 'Banco'],
    calorias: 10
  },
  {
    id: 'crossover',
    nome: 'Crossover',
    grupoMuscular: 'Peito',
    tipo: 'academia',
    series: '3',
    repeticoes: '12-15',
    descanso: 60,
    cadencia: '2-1-2-0',
    dica: 'Cruze as mãos na frente do corpo para máxima contração',
    errosComuns: ['Não cruzar as mãos', 'Usar muito os ombros'],
    alternativas: ['Crucifixo com cabos'],
    dificuldade: 'iniciante',
    equipamento: ['Polia'],
    calorias: 10
  },

  // COSTAS
  {
    id: 'barra_fixa',
    nome: 'Barra Fixa',
    grupoMuscular: 'Costas',
    tipo: 'ambos',
    series: '4',
    repeticoes: '6-12',
    descanso: 90,
    cadencia: '2-0-2-1',
    dica: 'Puxe com os cotovelos, não com as mãos. Imagine que está puxando os cotovelos para baixo',
    errosComuns: ['Usar muito os braços', 'Não descer completamente'],
    alternativas: ['Pulldown', 'Barra fixa assistida'],
    dificuldade: 'avancado',
    equipamento: ['Barra fixa'],
    calorias: 15
  },
  {
    id: 'pulldown',
    nome: 'Pulldown',
    grupoMuscular: 'Costas',
    tipo: 'academia',
    series: '4',
    repeticoes: '10-12',
    descanso: 60,
    cadencia: '2-0-2-1',
    dica: 'Puxe até a altura do peito, não atrás da cabeça',
    errosComuns: ['Puxar atrás da cabeça', 'Balançar o corpo'],
    alternativas: ['Barra fixa', 'Pulldown pegada neutra'],
    dificuldade: 'iniciante',
    equipamento: ['Polia alta'],
    calorias: 12
  },
  {
    id: 'remada_curvada',
    nome: 'Remada Curvada',
    grupoMuscular: 'Costas',
    tipo: 'academia',
    series: '4',
    repeticoes: '8-12',
    descanso: 90,
    cadencia: '2-0-2-0',
    dica: 'Mantenha as costas retas e paralelas ao chão',
    errosComuns: ['Arredondar as costas', 'Usar muito os braços'],
    alternativas: ['Remada cavalinho', 'Remada unilateral'],
    dificuldade: 'intermediario',
    equipamento: ['Barra'],
    calorias: 14
  },
  {
    id: 'remada_cavalinho',
    nome: 'Remada Cavalinho',
    grupoMuscular: 'Costas',
    tipo: 'academia',
    series: '4',
    repeticoes: '10-12',
    descanso: 60,
    cadencia: '2-0-2-1',
    dica: 'Apoie o peito no suporte e puxe os cotovelos para trás',
    errosComuns: ['Tirar o peito do suporte'],
    alternativas: ['Remada curvada', 'Remada máquina'],
    dificuldade: 'iniciante',
    equipamento: ['Máquina'],
    calorias: 12
  },

  // PERNAS
  {
    id: 'agachamento',
    nome: 'Agachamento Livre',
    grupoMuscular: 'Pernas',
    tipo: 'academia',
    series: '4',
    repeticoes: '8-12',
    descanso: 120,
    cadencia: '3-0-2-0',
    dica: 'Desça até as coxas ficarem paralelas ao chão ou abaixo',
    errosComuns: ['Joelhos para dentro', 'Não descer o suficiente', 'Levantar os calcanhares'],
    alternativas: ['Leg press', 'Agachamento hack'],
    dificuldade: 'intermediario',
    equipamento: ['Barra', 'Rack'],
    calorias: 18
  },
  {
    id: 'leg_press',
    nome: 'Leg Press 45°',
    grupoMuscular: 'Pernas',
    tipo: 'academia',
    series: '4',
    repeticoes: '10-15',
    descanso: 90,
    cadencia: '2-0-2-0',
    dica: 'Não trave os joelhos no topo do movimento',
    errosComuns: ['Travar joelhos', 'Tirar o bumbum do banco'],
    alternativas: ['Agachamento', 'Hack squat'],
    dificuldade: 'iniciante',
    equipamento: ['Leg press'],
    calorias: 16
  },
  {
    id: 'cadeira_extensora',
    nome: 'Cadeira Extensora',
    grupoMuscular: 'Pernas',
    tipo: 'academia',
    series: '3',
    repeticoes: '12-15',
    descanso: 60,
    cadencia: '2-1-2-0',
    dica: 'Contraia o quadríceps no topo do movimento',
    errosComuns: ['Usar impulso', 'Não estender completamente'],
    alternativas: ['Agachamento', 'Leg press'],
    dificuldade: 'iniciante',
    equipamento: ['Máquina'],
    calorias: 10
  },
  {
    id: 'mesa_flexora',
    nome: 'Mesa Flexora',
    grupoMuscular: 'Pernas',
    tipo: 'academia',
    series: '3',
    repeticoes: '12-15',
    descanso: 60,
    cadencia: '2-1-2-0',
    dica: 'Mantenha o quadril colado no banco',
    errosComuns: ['Levantar o quadril', 'Usar impulso'],
    alternativas: ['Stiff', 'Flexora em pé'],
    dificuldade: 'iniciante',
    equipamento: ['Máquina'],
    calorias: 10
  },

  // OMBROS
  {
    id: 'desenvolvimento',
    nome: 'Desenvolvimento com Barra',
    grupoMuscular: 'Ombros',
    tipo: 'academia',
    series: '4',
    repeticoes: '8-12',
    descanso: 90,
    cadencia: '2-0-2-0',
    dica: 'Mantenha o core contraído e não arqueie as costas',
    errosComuns: ['Arquear demais as costas', 'Travar os cotovelos'],
    alternativas: ['Desenvolvimento com halteres', 'Desenvolvimento máquina'],
    dificuldade: 'intermediario',
    equipamento: ['Barra'],
    calorias: 12
  },
  {
    id: 'elevacao_lateral',
    nome: 'Elevação Lateral',
    grupoMuscular: 'Ombros',
    tipo: 'academia',
    series: '3',
    repeticoes: '12-15',
    descanso: 60,
    cadencia: '2-1-2-0',
    dica: 'Eleve até a altura dos ombros, não mais',
    errosComuns: ['Elevar muito alto', 'Usar impulso'],
    alternativas: ['Elevação lateral na polia'],
    dificuldade: 'iniciante',
    equipamento: ['Halteres'],
    calorias: 8
  },
  {
    id: 'elevacao_frontal',
    nome: 'Elevação Frontal',
    grupoMuscular: 'Ombros',
    tipo: 'academia',
    series: '3',
    repeticoes: '12-15',
    descanso: 60,
    cadencia: '2-1-2-0',
    dica: 'Mantenha os braços levemente flexionados',
    errosComuns: ['Elevar muito alto', 'Balançar o corpo'],
    alternativas: ['Elevação frontal com barra'],
    dificuldade: 'iniciante',
    equipamento: ['Halteres'],
    calorias: 8
  },

  // BÍCEPS
  {
    id: 'rosca_direta',
    nome: 'Rosca Direta',
    grupoMuscular: 'Bíceps',
    tipo: 'academia',
    series: '3',
    repeticoes: '10-12',
    descanso: 60,
    cadencia: '2-0-2-1',
    dica: 'Mantenha os cotovelos fixos ao lado do corpo',
    errosComuns: ['Balançar o corpo', 'Mover os cotovelos'],
    alternativas: ['Rosca alternada', 'Rosca scott'],
    dificuldade: 'iniciante',
    equipamento: ['Barra'],
    calorias: 8
  },
  {
    id: 'rosca_alternada',
    nome: 'Rosca Alternada',
    grupoMuscular: 'Bíceps',
    tipo: 'academia',
    series: '3',
    repeticoes: '10-12',
    descanso: 60,
    cadencia: '2-0-2-1',
    dica: 'Gire o pulso durante a subida (supinação)',
    errosComuns: ['Não girar o pulso', 'Usar impulso'],
    alternativas: ['Rosca direta', 'Rosca martelo'],
    dificuldade: 'iniciante',
    equipamento: ['Halteres'],
    calorias: 8
  },

  // TRÍCEPS
  {
    id: 'triceps_testa',
    nome: 'Tríceps Testa',
    grupoMuscular: 'Tríceps',
    tipo: 'academia',
    series: '3',
    repeticoes: '10-12',
    descanso: 60,
    cadencia: '2-0-2-1',
    dica: 'Mantenha os cotovelos fixos apontando para cima',
    errosComuns: ['Abrir os cotovelos', 'Mover os ombros'],
    alternativas: ['Tríceps polia', 'Tríceps francês'],
    dificuldade: 'intermediario',
    equipamento: ['Barra W'],
    calorias: 8
  },
  {
    id: 'triceps_polia',
    nome: 'Tríceps Polia',
    grupoMuscular: 'Tríceps',
    tipo: 'academia',
    series: '3',
    repeticoes: '12-15',
    descanso: 60,
    cadencia: '2-0-2-1',
    dica: 'Mantenha os cotovelos colados ao corpo',
    errosComuns: ['Abrir os cotovelos', 'Inclinar o corpo'],
    alternativas: ['Tríceps corda', 'Tríceps francês'],
    dificuldade: 'iniciante',
    equipamento: ['Polia'],
    calorias: 8
  },

  // ABDÔMEN
  {
    id: 'abdominal_reto',
    nome: 'Abdominal Reto',
    grupoMuscular: 'Abdômen',
    tipo: 'ambos',
    series: '3',
    repeticoes: '15-20',
    descanso: 45,
    cadencia: '2-1-2-0',
    dica: 'Contraia o abdômen e não puxe o pescoço',
    errosComuns: ['Puxar o pescoço', 'Usar impulso'],
    alternativas: ['Abdominal na máquina', 'Prancha'],
    dificuldade: 'iniciante',
    equipamento: [],
    calorias: 6
  },
  {
    id: 'prancha',
    nome: 'Prancha',
    grupoMuscular: 'Abdômen',
    tipo: 'ambos',
    series: '3',
    repeticoes: '30-60s',
    descanso: 45,
    cadencia: 'isométrico',
    dica: 'Mantenha o corpo reto como uma prancha',
    errosComuns: ['Deixar o quadril cair', 'Elevar muito o quadril'],
    alternativas: ['Prancha lateral', 'Prancha com elevação'],
    dificuldade: 'iniciante',
    equipamento: [],
    calorias: 5
  }
];

// ============================================
// EXERCÍCIOS CASA (ORIGINAL)
// ============================================

export const exerciciosCasa: Exercicio[] = [
  // PEITO
  {
    id: 'flexao',
    nome: 'Flexão de Braço',
    grupoMuscular: 'Peito',
    tipo: 'casa',
    series: '4',
    repeticoes: '10-20',
    descanso: 60,
    cadencia: '2-0-2-0',
    dica: 'Mantenha o corpo reto e desça até o peito quase tocar o chão',
    errosComuns: ['Deixar o quadril cair', 'Não descer completamente'],
    alternativas: ['Flexão inclinada', 'Flexão com joelhos'],
    dificuldade: 'iniciante',
    equipamento: [],
    calorias: 10
  },
  {
    id: 'flexao_diamante',
    nome: 'Flexão Diamante',
    grupoMuscular: 'Tríceps',
    tipo: 'casa',
    series: '3',
    repeticoes: '8-15',
    descanso: 60,
    cadencia: '2-0-2-0',
    dica: 'Junte as mãos formando um diamante',
    errosComuns: ['Abrir muito os cotovelos'],
    alternativas: ['Flexão normal', 'Mergulho'],
    dificuldade: 'intermediario',
    equipamento: [],
    calorias: 10
  },

  // COSTAS
  {
    id: 'remada_australiana',
    nome: 'Remada Australiana',
    grupoMuscular: 'Costas',
    tipo: 'casa',
    series: '4',
    repeticoes: '10-15',
    descanso: 60,
    cadencia: '2-0-2-1',
    dica: 'Use uma mesa ou barra baixa, mantenha o corpo reto',
    errosComuns: ['Deixar o quadril cair'],
    alternativas: ['Remada com toalha'],
    dificuldade: 'iniciante',
    equipamento: ['Mesa ou barra'],
    calorias: 10
  },

  // PERNAS
  {
    id: 'agachamento_livre',
    nome: 'Agachamento Livre',
    grupoMuscular: 'Pernas',
    tipo: 'casa',
    series: '4',
    repeticoes: '15-20',
    descanso: 60,
    cadencia: '2-0-2-0',
    dica: 'Desça até as coxas ficarem paralelas ao chão',
    errosComuns: ['Joelhos para dentro', 'Não descer o suficiente'],
    alternativas: ['Agachamento sumô', 'Agachamento búlgaro'],
    dificuldade: 'iniciante',
    equipamento: [],
    calorias: 12
  },
  {
    id: 'afundo',
    nome: 'Afundo',
    grupoMuscular: 'Pernas',
    tipo: 'casa',
    series: '3',
    repeticoes: '12-15',
    descanso: 60,
    cadencia: '2-0-2-0',
    dica: 'Desça até o joelho de trás quase tocar o chão',
    errosComuns: ['Joelho da frente ultrapassar a ponta do pé'],
    alternativas: ['Afundo caminhando', 'Agachamento búlgaro'],
    dificuldade: 'iniciante',
    equipamento: [],
    calorias: 12
  },

  // OMBROS
  {
    id: 'pike_pushup',
    nome: 'Pike Push-up',
    grupoMuscular: 'Ombros',
    tipo: 'casa',
    series: '3',
    repeticoes: '10-15',
    descanso: 60,
    cadencia: '2-0-2-0',
    dica: 'Forme um V invertido com o corpo',
    errosComuns: ['Não formar o V', 'Descer reto'],
    alternativas: ['Flexão hindu'],
    dificuldade: 'intermediario',
    equipamento: [],
    calorias: 10
  },

  // ABDÔMEN
  {
    id: 'abdominal_bicicleta',
    nome: 'Abdominal Bicicleta',
    grupoMuscular: 'Abdômen',
    tipo: 'casa',
    series: '3',
    repeticoes: '20-30',
    descanso: 45,
    cadencia: '1-0-1-0',
    dica: 'Alterne cotovelo com joelho oposto',
    errosComuns: ['Ir muito rápido', 'Não tocar cotovelo no joelho'],
    alternativas: ['Abdominal reto', 'Mountain climber'],
    dificuldade: 'iniciante',
    equipamento: [],
    calorias: 8
  },
  {
    id: 'prancha_casa',
    nome: 'Prancha',
    grupoMuscular: 'Abdômen',
    tipo: 'casa',
    series: '3',
    repeticoes: '30-60s',
    descanso: 45,
    cadencia: 'isométrico',
    dica: 'Corpo reto da cabeça aos pés',
    errosComuns: ['Quadril caído', 'Quadril muito alto'],
    alternativas: ['Prancha lateral'],
    dificuldade: 'iniciante',
    equipamento: [],
    calorias: 5
  }
];

// ============================================
// FRASES MOTIVACIONAIS
// ============================================

export const frasesMotivacionais = [
  'Seu único limite é você mesmo',
  'A dor de hoje é a força de amanhã',
  'Não desista, você está mais perto do que imagina',
  'Cada treino é um passo em direção ao seu objetivo',
  'O corpo alcança o que a mente acredita',
  'Disciplina é fazer o que precisa ser feito',
  'Você é mais forte do que pensa',
  'O sucesso é a soma de pequenos esforços',
  'Treine como um campeão',
  'Sua única competição é você mesmo de ontem'
];
