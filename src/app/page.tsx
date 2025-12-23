'use client';

import { useState, useEffect, useRef } from 'react';
import { Dumbbell, TrendingUp, Plus, Users, User, X, Check, Zap, Home as HomeIcon, ChevronRight, Play, Info, Volume2, VolumeX, Trophy, Target, Calendar, MapPin, Award, Flame, Star, Pause, SkipForward, Clock, Activity, BarChart3, Search, Filter, ChevronLeft, Timer, Weight, Camera, Route, Settings, Brain, MessageCircle } from 'lucide-react';
import { FichaTreino, Exercicio, TipoTreino, DiaTreino, Objetivo, GrupoMuscular, NivelUsuario } from '@/lib/types';
import { exerciciosAcademia, exerciciosCasa, objetivosDisponiveis, frasesMotivacionais, exerciciosHipertrofia, exerciciosEmagrecimento, exerciciosForca, exerciciosResistencia, exerciciosDefinicao } from '@/lib/data';
import { SistemaGamificacao } from '@/lib/gamificacao';
import ResistenciaTracker from '@/components/objetivos/ResistenciaTracker';
import NutricaoAnalyzer from '@/components/objetivos/NutricaoAnalyzer';
import ChatIA from '@/components/ChatIA';
import DashboardAvancado from '@/components/DashboardAvancado';
import * as db from '@/lib/database';

type Aba = 'treino' | 'evolucao' | 'registrar' | 'comunidade' | 'perfil';

type OnboardingStep = 'cadastro' | 'objetivo' | 'nivel' | 'dias' | 'local' | 'completo';

interface DadosCadastro {
  nome: string;
  altura: string;
  peso: string;
  meta: string;
}

interface DadosOnboarding {
  objetivo: string;
  nivel: NivelUsuario | null;
  diasPorSemana: number;
  local: 'academia' | 'casa' | 'ambos' | null;
}

interface TreinoEmAndamento {
  ficha: FichaTreino;
  exercicioAtual: number;
  serieAtual: number;
  tempoInicio: Date;
  tempoDescanso: number;
  descansando: boolean;
  exerciciosConcluidos: string[];
}

interface UsuarioRanking {
  nome: string;
  pontos: number;
  nivel: number;
  sequencia: number;
}

export default function Home() {
  // Estados principais
  const [mostrarOnboarding, setMostrarOnboarding] = useState(true);
  const [stepOnboarding, setStepOnboarding] = useState<OnboardingStep>('cadastro');
  const [dadosCadastro, setDadosCadastro] = useState<DadosCadastro>({
    nome: '',
    altura: '',
    peso: '',
    meta: ''
  });
  const [dadosOnboarding, setDadosOnboarding] = useState<DadosOnboarding>({
    objetivo: '',
    nivel: null,
    diasPorSemana: 3,
    local: null
  });

  const [abaAtiva, setAbaAtiva] = useState<Aba>('treino');
  const [fichas, setFichas] = useState<FichaTreino[]>([]);
  const [criandoFicha, setCriandoFicha] = useState(false);
  const [objetivoSelecionado, setObjetivoSelecionado] = useState<Objetivo | null>(null);
  const [fraseMotivacional, setFraseMotivacional] = useState('');
  const [grupoMuscularFiltro, setGrupoMuscularFiltro] = useState<GrupoMuscular | 'Todos'>('Todos');
  const [exercicioDetalhes, setExercicioDetalhes] = useState<Exercicio | null>(null);
  const [busca, setBusca] = useState('');
  const [mounted, setMounted] = useState(false);

  // Estados de treino em andamento
  const [treinoEmAndamento, setTreinoEmAndamento] = useState<TreinoEmAndamento | null>(null);
  const [tempoDecorrido, setTempoDecorrido] = useState(0);
  const [tempoDescansoRestante, setTempoDescansoRestante] = useState(0);

  // Estados de gamificação
  const [pontos, setPontos] = useState(0);
  const [nivel, setNivel] = useState(1);
  const [badges, setBadges] = useState<string[]>([]);
  const [sequencia, setSequencia] = useState(3);
  const [ranking, setRanking] = useState<UsuarioRanking[]>([]);

  // Estados para funcionalidades específicas de objetivos
  const [mostrarResistenciaTracker, setMostrarResistenciaTracker] = useState(false);
  const [mostrarNutricaoAnalyzer, setMostrarNutricaoAnalyzer] = useState(false);

  // Estados de IA
  const [mostrarChatIA, setMostrarChatIA] = useState(false);
  const [mostrarDashboardAvancado, setMostrarDashboardAvancado] = useState(false);

  // Estado do usuário no banco
  const [usuarioId, setUsuarioId] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [treinosRealizados, setTreinosRealizados] = useState(0);

  // Estado para criar nova ficha
  const [novaFicha, setNovaFicha] = useState<{
    nome: string;
    dia: DiaTreino;
    tipo: TipoTreino;
    exerciciosSelecionados: Exercicio[];
  }>({
    nome: '',
    dia: 'A',
    tipo: 'academia',
    exerciciosSelecionados: []
  });

  const videoRef = useRef<HTMLVideoElement>(null);

  // Marcar componente como montado
  useEffect(() => {
    setMounted(true);
    carregarDadosIniciais();
  }, []);

  // Carregar dados do banco ao iniciar
  const carregarDadosIniciais = async () => {
    try {
      const usuarioIdSalvo = localStorage.getItem('usuarioId');
      
      if (usuarioIdSalvo) {
        const usuario = await db.buscarUsuario(usuarioIdSalvo);
        
        if (usuario) {
          setUsuarioId(usuario.id);
          setDadosCadastro({
            nome: usuario.nome,
            altura: usuario.altura.toString(),
            peso: usuario.peso.toString(),
            meta: usuario.meta
          });
          setDadosOnboarding({
            objetivo: usuario.objetivo,
            nivel: usuario.nivel as NivelUsuario,
            diasPorSemana: usuario.dias_por_semana,
            local: usuario.local as any
          });
          setPontos(usuario.pontos);
          setNivel(usuario.nivel_atual);
          setSequencia(usuario.sequencia);
          
          const obj = objetivosDisponiveis.find(o => o.nome === usuario.objetivo);
          if (obj) setObjetivoSelecionado(obj);
          
          const fichasCarregadas = await db.buscarFichas(usuario.id);
          setFichas(fichasCarregadas);
          
          const badgesCarregadas = await db.buscarBadges(usuario.id);
          setBadges(badgesCarregadas.map(b => b.nome));

          // Carregar estatísticas
          const stats = await db.buscarEstatisticas(usuario.id);
          setTreinosRealizados(stats.totalTreinos);
          
          setMostrarOnboarding(false);
        } else {
          localStorage.removeItem('usuarioId');
        }
      }
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setCarregando(false);
    }
  };

  // Carregar ranking
  useEffect(() => {
    const carregarRanking = async () => {
      try {
        const usuarios = await db.buscarRanking(10);
        const rankingFormatado = usuarios.map(u => ({
          nome: u.nome,
          pontos: u.pontos,
          nivel: u.nivel_atual,
          sequencia: u.sequencia
        }));
        setRanking(rankingFormatado);
      } catch (error) {
        console.error('Erro ao carregar ranking:', error);
      }
    };

    if (!mostrarOnboarding) {
      carregarRanking();
    }
  }, [mostrarOnboarding, pontos]);

  // Timer do treino
  useEffect(() => {
    if (!treinoEmAndamento) return;

    const interval = setInterval(() => {
      setTempoDecorrido(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [treinoEmAndamento]);

  // Timer de descanso
  useEffect(() => {
    if (!treinoEmAndamento?.descansando || tempoDescansoRestante <= 0) return;

    const interval = setInterval(() => {
      setTempoDescansoRestante(prev => {
        if (prev <= 1) {
          setTreinoEmAndamento(prev => prev ? { ...prev, descansando: false } : null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [treinoEmAndamento?.descansando, tempoDescansoRestante]);

  // Inicializar frase motivacional
  useEffect(() => {
    if (mounted) {
      setFraseMotivacional(frasesMotivacionais[Math.floor(Math.random() * frasesMotivacionais.length)]);
    }
  }, [mounted]);

  const voltarParaObjetivos = () => {
    if (confirm('Deseja voltar e alterar seu objetivo? Suas fichas serão mantidas.')) {
      setStepOnboarding('objetivo');
      setMostrarOnboarding(true);
      setDadosOnboarding({ ...dadosOnboarding, objetivo: '' });
      setObjetivoSelecionado(null);
    }
  };

  const gerarTreinoAutomatico = async () => {
    const { nivel, diasPorSemana, local } = dadosOnboarding;
    
    const fichasGeradas: FichaTreino[] = [];
    const dias: DiaTreino[] = ['A', 'B', 'C', 'D', 'E'];
    
    let splits: { dia: DiaTreino; nome: string; grupos: GrupoMuscular[] }[] = [];
    
    if (diasPorSemana === 3) {
      splits = [
        { dia: 'A', nome: 'Peito e Tríceps', grupos: ['Peito', 'Tríceps'] },
        { dia: 'B', nome: 'Costas e Bíceps', grupos: ['Costas', 'Bíceps'] },
        { dia: 'C', nome: 'Pernas e Ombros', grupos: ['Pernas', 'Ombros'] }
      ];
    } else if (diasPorSemana === 4) {
      splits = [
        { dia: 'A', nome: 'Peito', grupos: ['Peito'] },
        { dia: 'B', nome: 'Costas', grupos: ['Costas'] },
        { dia: 'C', nome: 'Pernas', grupos: ['Pernas'] },
        { dia: 'D', nome: 'Ombros e Braços', grupos: ['Ombros', 'Bíceps', 'Tríceps'] }
      ];
    } else if (diasPorSemana === 5) {
      splits = [
        { dia: 'A', nome: 'Peito', grupos: ['Peito'] },
        { dia: 'B', nome: 'Costas', grupos: ['Costas'] },
        { dia: 'C', nome: 'Pernas', grupos: ['Pernas'] },
        { dia: 'D', nome: 'Ombros', grupos: ['Ombros'] },
        { dia: 'E', nome: 'Braços', grupos: ['Bíceps', 'Tríceps'] }
      ];
    } else {
      splits = [
        { dia: 'A', nome: 'Corpo Todo', grupos: ['Peito', 'Costas', 'Pernas'] },
        { dia: 'B', nome: 'Corpo Todo', grupos: ['Ombros', 'Bíceps', 'Tríceps', 'Abdômen'] }
      ];
    }

    const exerciciosBase = local === 'casa' ? exerciciosCasa : exerciciosAcademia;

    splits.forEach(split => {
      const exerciciosFicha: Exercicio[] = [];
      
      split.grupos.forEach(grupo => {
        const exerciciosGrupo = exerciciosBase.filter(ex => ex.grupoMuscular === grupo);
        let qtdExercicios = nivel === 'iniciante' ? 2 : nivel === 'intermediario' ? 3 : 4;
        const exerciciosSelecionados = exerciciosGrupo
          .sort(() => Math.random() - 0.5)
          .slice(0, Math.min(qtdExercicios, exerciciosGrupo.length));
        exerciciosFicha.push(...exerciciosSelecionados);
      });

      if (Math.random() > 0.5) {
        const abdomen = exerciciosBase.filter(ex => ex.grupoMuscular === 'Abdômen');
        if (abdomen.length > 0) {
          exerciciosFicha.push(abdomen[0]);
        }
      }

      const ficha: FichaTreino = {
        id: `auto_${split.dia}_${Date.now()}`,
        nome: split.nome,
        dia: split.dia,
        tipo: local === 'casa' ? 'casa' : 'academia',
        exercicios: exerciciosFicha,
        criadoEm: new Date()
      };

      fichasGeradas.push(ficha);
    });

    try {
      const usuario = await db.criarUsuario({
        nome: dadosCadastro.nome,
        altura: parseFloat(dadosCadastro.altura),
        peso: parseFloat(dadosCadastro.peso),
        meta: dadosCadastro.meta,
        objetivo: dadosOnboarding.objetivo,
        nivel: dadosOnboarding.nivel!,
        diasPorSemana: dadosOnboarding.diasPorSemana,
        local: dadosOnboarding.local!
      });

      if (usuario) {
        setUsuarioId(usuario.id);
        localStorage.setItem('usuarioId', usuario.id);

        for (const ficha of fichasGeradas) {
          await db.salvarFicha(usuario.id, ficha);
        }

        const fichasCarregadas = await db.buscarFichas(usuario.id);
        setFichas(fichasCarregadas);
      }
    } catch (error) {
      console.error('Erro ao salvar no banco:', error);
      setFichas(fichasGeradas);
    }

    setStepOnboarding('completo');
    
    setTimeout(() => {
      setMostrarOnboarding(false);
    }, 2000);
  };

  const proximoStepOnboarding = () => {
    if (stepOnboarding === 'cadastro' && dadosCadastro.nome && dadosCadastro.altura && dadosCadastro.peso && dadosCadastro.meta) {
      setStepOnboarding('objetivo');
    } else if (stepOnboarding === 'objetivo' && dadosOnboarding.objetivo) {
      setStepOnboarding('nivel');
    } else if (stepOnboarding === 'nivel' && dadosOnboarding.nivel) {
      setStepOnboarding('dias');
    } else if (stepOnboarding === 'dias') {
      setStepOnboarding('local');
    } else if (stepOnboarding === 'local' && dadosOnboarding.local) {
      gerarTreinoAutomatico();
    }
  };

  const salvarFicha = async () => {
    if (novaFicha.nome && novaFicha.exerciciosSelecionados.length > 0 && usuarioId) {
      const ficha: FichaTreino = {
        id: Date.now().toString(),
        nome: novaFicha.nome,
        dia: novaFicha.dia,
        tipo: novaFicha.tipo,
        exercicios: novaFicha.exerciciosSelecionados,
        criadoEm: new Date()
      };

      try {
        await db.salvarFicha(usuarioId, ficha);
        const fichasCarregadas = await db.buscarFichas(usuarioId);
        setFichas(fichasCarregadas);
      } catch (error) {
        console.error('Erro ao salvar ficha:', error);
        setFichas([...fichas, ficha]);
      }

      setCriandoFicha(false);
      setNovaFicha({ nome: '', dia: 'A', tipo: 'academia', exerciciosSelecionados: [] });
      setGrupoMuscularFiltro('Todos');
    }
  };

  const adicionarExercicio = (exercicio: Exercicio) => {
    if (!novaFicha.exerciciosSelecionados.find(e => e.id === exercicio.id)) {
      setNovaFicha({
        ...novaFicha,
        exerciciosSelecionados: [...novaFicha.exerciciosSelecionados, exercicio]
      });
    }
  };

  const removerExercicio = (exercicioId: string) => {
    setNovaFicha({
      ...novaFicha,
      exerciciosSelecionados: novaFicha.exerciciosSelecionados.filter(e => e.id !== exercicioId)
    });
  };

  const iniciarTreino = (ficha: FichaTreino) => {
    setTreinoEmAndamento({
      ficha,
      exercicioAtual: 0,
      serieAtual: 1,
      tempoInicio: new Date(),
      tempoDescanso: 60,
      descansando: false,
      exerciciosConcluidos: []
    });
    setTempoDecorrido(0);
  };

  const concluirSerie = () => {
    if (!treinoEmAndamento) return;

    const exercicioAtual = treinoEmAndamento.ficha.exercicios[treinoEmAndamento.exercicioAtual];
    const totalSeries = parseInt(exercicioAtual.series);

    if (treinoEmAndamento.serieAtual < totalSeries) {
      setTreinoEmAndamento({
        ...treinoEmAndamento,
        serieAtual: treinoEmAndamento.serieAtual + 1,
        descansando: true
      });
      setTempoDescansoRestante(treinoEmAndamento.tempoDescanso);
    } else {
      proximoExercicio();
    }
  };

  const proximoExercicio = () => {
    if (!treinoEmAndamento) return;

    const exercicioAtualId = treinoEmAndamento.ficha.exercicios[treinoEmAndamento.exercicioAtual].id;
    const novosConcluidos = [...treinoEmAndamento.exerciciosConcluidos, exercicioAtualId];

    if (treinoEmAndamento.exercicioAtual < treinoEmAndamento.ficha.exercicios.length - 1) {
      setTreinoEmAndamento({
        ...treinoEmAndamento,
        exercicioAtual: treinoEmAndamento.exercicioAtual + 1,
        serieAtual: 1,
        descansando: false,
        exerciciosConcluidos: novosConcluidos
      });
      setTempoDescansoRestante(0);
    } else {
      finalizarTreino();
    }
  };

  const pularDescanso = () => {
    if (!treinoEmAndamento) return;
    setTreinoEmAndamento({ ...treinoEmAndamento, descansando: false });
    setTempoDescansoRestante(0);
  };

  const voltarAoInicio = () => {
    if (confirm('Deseja voltar ao início? O treino atual será cancelado.')) {
      setTreinoEmAndamento(null);
      setTempoDecorrido(0);
      setAbaAtiva('treino');
    }
  };

  const finalizarTreino = async () => {
    if (!treinoEmAndamento || !usuarioId) return;

    const novosPontos = 100 + (sequencia >= 3 ? 50 : 0);
    const pontosAtualizados = pontos + novosPontos;
    const novoNivel = SistemaGamificacao.calcularNivel(pontosAtualizados);
    const novaSequencia = sequencia + 1;

    try {
      await db.salvarTreinoRealizado({
        usuarioId,
        fichaId: treinoEmAndamento.ficha.id,
        duracaoSegundos: tempoDecorrido,
        calorias: calcularCalorias(),
        volumeKg: calcularVolume(),
        exerciciosConcluidos: treinoEmAndamento.exerciciosConcluidos.length
      });

      await db.atualizarPontos(usuarioId, pontosAtualizados, novoNivel, novaSequencia);

      if (novaSequencia === 7 && !badges.includes('Semana Completa')) {
        await db.adicionarBadge(usuarioId, 'Semana Completa', 'Treinou 7 dias seguidos');
        setBadges([...badges, 'Semana Completa']);
      }

      // Atualizar contador de treinos
      setTreinosRealizados(prev => prev + 1);
    } catch (error) {
      console.error('Erro ao salvar treino:', error);
    }

    setPontos(pontosAtualizados);
    setNivel(novoNivel);
    setSequencia(novaSequencia);
    setTreinoEmAndamento(null);
    setTempoDecorrido(0);
    
    alert(`🎉 Treino concluído! +${novosPontos} pontos`);
  };

  const formatarTempo = (segundos: number) => {
    const mins = Math.floor(segundos / 60);
    const secs = segundos % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const calcularCalorias = () => {
    return Math.floor(tempoDecorrido * 0.15);
  };

  const calcularVolume = () => {
    if (!treinoEmAndamento) return 0;
    return treinoEmAndamento.exerciciosConcluidos.length * 50;
  };

  const exerciciosDisponiveis = novaFicha.tipo === 'academia' ? exerciciosAcademia : exerciciosCasa;
  
  const exerciciosFiltrados = exerciciosDisponiveis.filter(ex => {
    const matchGrupo = grupoMuscularFiltro === 'Todos' || ex.grupoMuscular === grupoMuscularFiltro;
    const matchBusca = ex.nome.toLowerCase().includes(busca.toLowerCase()) || 
                       ex.grupoMuscular.toLowerCase().includes(busca.toLowerCase());
    return matchGrupo && matchBusca;
  });

  const gruposMusculares: (GrupoMuscular | 'Todos')[] = ['Todos', ...Array.from(new Set(exerciciosDisponiveis.map(ex => ex.grupoMuscular)))];

  if (carregando) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <Dumbbell className="w-16 h-16 text-green-500 animate-pulse mx-auto mb-4" />
          <p className="text-white text-xl font-bold">Carregando...</p>
        </div>
      </div>
    );
  }

  // ONBOARDING
  if (mostrarOnboarding) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-black">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        >
          <source src="https://cdn.pixabay.com/video/2022/12/07/142389-779148896_large.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80"></div>

        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <div className="max-w-2xl w-full">
            {stepOnboarding === 'cadastro' && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-center mb-8">
                  <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 mb-2">FitApp</h1>
                  <p className="text-gray-400 text-lg">Vamos começar sua jornada!</p>
                </div>

                <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl p-8 rounded-3xl border border-gray-800 shadow-2xl">
                  <h2 className="text-3xl font-bold text-white mb-6">Conte-nos sobre você</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-gray-400">Nome</label>
                      <input
                        type="text"
                        value={dadosCadastro.nome}
                        onChange={(e) => setDadosCadastro({ ...dadosCadastro, nome: e.target.value })}
                        placeholder="Seu nome"
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-400">Altura (cm)</label>
                        <div className="relative">
                          <input
                            type="number"
                            value={dadosCadastro.altura}
                            onChange={(e) => setDadosCadastro({ ...dadosCadastro, altura: e.target.value })}
                            placeholder="170"
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none transition-colors"
                          />
                          <Activity className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-400">Peso (kg)</label>
                        <div className="relative">
                          <input
                            type="number"
                            value={dadosCadastro.peso}
                            onChange={(e) => setDadosCadastro({ ...dadosCadastro, peso: e.target.value })}
                            placeholder="70"
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none transition-colors"
                          />
                          <Weight className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2 text-gray-400">Qual sua meta?</label>
                      <textarea
                        value={dadosCadastro.meta}
                        onChange={(e) => setDadosCadastro({ ...dadosCadastro, meta: e.target.value })}
                        placeholder="Ex: Perder 5kg, ganhar massa muscular, melhorar condicionamento..."
                        rows={3}
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>

                  <button
                    onClick={proximoStepOnboarding}
                    disabled={!dadosCadastro.nome || !dadosCadastro.altura || !dadosCadastro.peso || !dadosCadastro.meta}
                    className="w-full mt-6 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed py-4 rounded-2xl font-bold text-lg text-white shadow-xl transition-all duration-300 disabled:opacity-50"
                  >
                    Continuar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // TREINO EM ANDAMENTO
  if (treinoEmAndamento) {
    const exercicioAtual = treinoEmAndamento.ficha.exercicios[treinoEmAndamento.exercicioAtual];
    const totalSeries = parseInt(exercicioAtual.series);
    const progresso = ((treinoEmAndamento.exercicioAtual + (treinoEmAndamento.serieAtual / totalSeries)) / treinoEmAndamento.ficha.exercicios.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
        <div className="bg-gradient-to-r from-gray-900 to-black border-b border-gray-800 p-4 sticky top-0 z-40">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={voltarAoInicio}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm font-semibold">Voltar ao Início</span>
              </button>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-xs text-gray-400">Duração</p>
                  <p className="text-lg font-bold text-green-400">{formatarTempo(tempoDecorrido)}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Calorias</p>
                  <p className="text-lg font-bold text-orange-400">{calcularCalorias()}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Volume</p>
                  <p className="text-lg font-bold text-blue-400">{calcularVolume()}kg</p>
                </div>
              </div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progresso}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-4 space-y-6">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border border-gray-800">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-2">{exercicioAtual.nome}</h2>
              <p className="text-gray-400 text-lg">{exercicioAtual.grupoMuscular}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-800/50 rounded-2xl p-6 text-center">
                <p className="text-gray-400 text-sm mb-2">Série Atual</p>
                <p className="text-5xl font-bold text-green-400">{treinoEmAndamento.serieAtual}/{totalSeries}</p>
              </div>
              <div className="bg-gray-800/50 rounded-2xl p-6 text-center">
                <p className="text-gray-400 text-sm mb-2">Repetições</p>
                <p className="text-5xl font-bold text-blue-400">{exercicioAtual.repeticoes}</p>
              </div>
            </div>

            {treinoEmAndamento.descansando ? (
              <div className="space-y-4">
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-6 text-center">
                  <Pause className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                  <p className="text-2xl font-bold text-orange-400 mb-2">Descansando</p>
                  <p className="text-6xl font-bold text-white mb-4">{formatarTempo(tempoDescansoRestante)}</p>
                  <button
                    onClick={pularDescanso}
                    className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-full font-semibold transition-colors flex items-center gap-2 mx-auto"
                  >
                    <SkipForward className="w-5 h-5" />
                    Pular Descanso
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={concluirSerie}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 py-6 rounded-2xl font-bold text-xl shadow-xl transition-all duration-300"
              >
                <Check className="w-8 h-8 inline-block mr-2" />
                Concluir Série
              </button>
            )}
          </div>

          <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-400" />
              Dica de Execução
            </h3>
            <p className="text-gray-300">{exercicioAtual.dica}</p>
          </div>
        </div>
      </div>
    );
  }

  // APP PRINCIPAL
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white pb-24">
      {/* Header com botões de IA */}
      <header className="bg-gradient-to-r from-gray-900 to-black border-b border-gray-800 p-4 sticky top-0 z-40 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">FitApp</h1>
              <p className="text-sm text-gray-400">
                {mounted ? fraseMotivacional : ''}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* Botão Chat IA */}
              <button
                onClick={() => setMostrarChatIA(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 p-2 rounded-full transition-all duration-300 shadow-lg shadow-purple-500/50"
                title="Chat com IA"
              >
                <MessageCircle className="w-5 h-5 text-white" />
              </button>

              {/* Botão Dashboard Avançado */}
              <button
                onClick={() => setMostrarDashboardAvancado(true)}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 p-2 rounded-full transition-all duration-300 shadow-lg shadow-blue-500/50"
                title="Dashboard Avançado"
              >
                <Brain className="w-5 h-5 text-white" />
              </button>

              <div className="bg-gray-800/50 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-400" />
                <p className="text-xs font-semibold">{sequencia} dias</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" />
                <p className="text-xs font-semibold">{pontos} pts</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Modais de IA */}
      {mostrarChatIA && objetivoSelecionado && (
        <ChatIA
          onClose={() => setMostrarChatIA(false)}
          objetivo={objetivoSelecionado.nome}
          nivel={dadosOnboarding.nivel || 'intermediario'}
        />
      )}

      {mostrarDashboardAvancado && (
        <DashboardAvancado
          onClose={() => setMostrarDashboardAvancado(false)}
          dados={{
            objetivo: dadosOnboarding.objetivo,
            nivel: dadosOnboarding.nivel || 'intermediario',
            treinosRealizados,
            sequencia,
            pontos,
            fichas: fichas.length
          }}
        />
      )}

      {/* Modal de Detalhes do Exercício */}
      {exercicioDetalhes && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setExercicioDetalhes(null)}>
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-800" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-gray-800 flex items-center justify-between sticky top-0 bg-gray-900/95 backdrop-blur-xl">
              <div>
                <h3 className="text-xl font-bold">{exercicioDetalhes.nome}</h3>
                <p className="text-sm text-gray-400">{exercicioDetalhes.grupoMuscular}</p>
              </div>
              <button
                onClick={() => setExercicioDetalhes(null)}
                className="p-2 hover:bg-gray-800 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-2">Dica de Execução:</h4>
                <p className="text-white">{exercicioDetalhes.dica}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-2">Séries e Repetições:</h4>
                <p className="text-white">{exercicioDetalhes.series} séries de {exercicioDetalhes.repeticoes} repetições</p>
              </div>
              {exercicioDetalhes.alternativas && exercicioDetalhes.alternativas.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Exercícios Alternativos:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exercicioDetalhes.alternativas.map((alt, idx) => (
                      <span key={idx} className="bg-gray-800 px-3 py-1 rounded-full text-sm">
                        {alt}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modais de funcionalidades específicas */}
      {mostrarResistenciaTracker && (
        <ResistenciaTracker onClose={() => setMostrarResistenciaTracker(false)} />
      )}

      {mostrarNutricaoAnalyzer && (
        <NutricaoAnalyzer onClose={() => setMostrarNutricaoAnalyzer(false)} />
      )}

      {/* Conteúdo Principal */}
      <main className="max-w-4xl mx-auto p-4">
        {/* ABA TREINO */}
        {abaAtiva === 'treino' && (
          <div className="space-y-6">
            {/* Card de Acesso à IA - NOVO */}
            <div className="bg-gradient-to-br from-purple-900/30 via-pink-900/20 to-purple-900/30 rounded-3xl p-6 border border-purple-500/30 shadow-xl shadow-purple-500/20">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-2xl">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Assistente IA Personal Trainer</h3>
                      <p className="text-sm text-purple-300">Tire dúvidas sobre treinos, nutrição e mais</p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setMostrarChatIA(true)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-3 rounded-2xl font-bold text-white shadow-lg shadow-purple-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Conversar com IA
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold">
                  💪 Dicas de Treino
                </span>
                <span className="bg-pink-500/20 text-pink-300 px-3 py-1 rounded-full text-xs font-semibold">
                  🥗 Orientação Nutricional
                </span>
                <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold">
                  📊 Análise de Progresso
                </span>
                <span className="bg-pink-500/20 text-pink-300 px-3 py-1 rounded-full text-xs font-semibold">
                  🎯 Recomendações Personalizadas
                </span>
              </div>
            </div>

            {/* Objetivo Atual */}
            {objetivoSelecionado && (
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-6 border border-gray-800">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-3 rounded-2xl">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{objetivoSelecionado.nome}</h3>
                      <p className="text-sm text-gray-400">{objetivoSelecionado.descricao}</p>
                    </div>
                  </div>
                  <button
                    onClick={voltarParaObjetivos}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Alterar
                  </button>
                </div>
              </div>
            )}

            {/* Fichas de Treino */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Suas Fichas de Treino</h2>
                <button
                  onClick={() => setCriandoFicha(true)}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300"
                >
                  <Plus className="w-5 h-5" />
                  Nova Ficha
                </button>
              </div>

              {fichas.length === 0 ? (
                <div className="bg-gray-900/50 rounded-2xl p-8 text-center border border-gray-800">
                  <Dumbbell className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Nenhuma ficha de treino ainda</p>
                  <p className="text-sm text-gray-500 mt-2">Crie sua primeira ficha para começar!</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {fichas.map((ficha) => (
                    <div
                      key={ficha.id}
                      className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800 hover:border-green-500/50 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-bold">
                              Treino {ficha.dia}
                            </span>
                            <span className="text-gray-400 text-sm">
                              {ficha.tipo === 'academia' ? '🏋️ Academia' : '🏠 Casa'}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold">{ficha.nome}</h3>
                          <p className="text-sm text-gray-400 mt-1">
                            {ficha.exercicios.length} exercícios
                          </p>
                        </div>
                        <button
                          onClick={() => iniciarTreino(ficha)}
                          className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all duration-300 shadow-lg shadow-green-500/50"
                        >
                          <Play className="w-5 h-5" />
                          Iniciar
                        </button>
                      </div>

                      <div className="space-y-2">
                        {ficha.exercicios.slice(0, 3).map((ex) => (
                          <div
                            key={ex.id}
                            className="flex items-center justify-between bg-gray-800/50 rounded-xl p-3"
                          >
                            <div className="flex items-center gap-3">
                              <Dumbbell className="w-4 h-4 text-green-400" />
                              <div>
                                <p className="font-semibold text-sm">{ex.nome}</p>
                                <p className="text-xs text-gray-400">{ex.grupoMuscular}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => setExercicioDetalhes(ex)}
                              className="text-gray-400 hover:text-white transition-colors"
                            >
                              <Info className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        {ficha.exercicios.length > 3 && (
                          <p className="text-center text-sm text-gray-500 pt-2">
                            +{ficha.exercicios.length - 3} exercícios
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* OUTRAS ABAS (mantidas iguais) */}
        {abaAtiva === 'evolucao' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Sua Evolução</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-6 border border-green-500/30">
                <Trophy className="w-8 h-8 text-green-400 mb-3" />
                <p className="text-3xl font-bold text-white mb-1">{treinosRealizados}</p>
                <p className="text-sm text-gray-400">Treinos Realizados</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 rounded-2xl p-6 border border-yellow-500/30">
                <Star className="w-8 h-8 text-yellow-400 mb-3" />
                <p className="text-3xl font-bold text-white mb-1">{pontos}</p>
                <p className="text-sm text-gray-400">Pontos Totais</p>
              </div>
              <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 rounded-2xl p-6 border border-orange-500/30">
                <Flame className="w-8 h-8 text-orange-400 mb-3" />
                <p className="text-3xl font-bold text-white mb-1">{sequencia}</p>
                <p className="text-sm text-gray-400">Dias de Sequência</p>
              </div>
              <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl p-6 border border-blue-500/30">
                <Award className="w-8 h-8 text-blue-400 mb-3" />
                <p className="text-3xl font-bold text-white mb-1">Nível {nivel}</p>
                <p className="text-sm text-gray-400">Seu Nível Atual</p>
              </div>
            </div>

            {badges.length > 0 && (
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Award className="w-6 h-6 text-yellow-400" />
                  Suas Conquistas
                </h3>
                <div className="flex flex-wrap gap-3">
                  {badges.map((badge, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-500/30 px-4 py-2 rounded-xl flex items-center gap-2"
                    >
                      <Trophy className="w-5 h-5 text-yellow-400" />
                      <span className="font-semibold">{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {abaAtiva === 'registrar' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Registrar Atividade</h2>
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800">
              <p className="text-gray-400 text-center">
                Selecione uma ficha de treino na aba "Treino" para começar
              </p>
            </div>
          </div>
        )}

        {abaAtiva === 'comunidade' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Ranking Global</h2>
            <div className="space-y-3">
              {ranking.map((usuario, idx) => (
                <div
                  key={idx}
                  className={`bg-gradient-to-br from-gray-900 to-black rounded-2xl p-4 border ${
                    idx === 0
                      ? 'border-yellow-500/50 shadow-lg shadow-yellow-500/20'
                      : idx === 1
                      ? 'border-gray-400/50'
                      : idx === 2
                      ? 'border-orange-500/50'
                      : 'border-gray-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
                          idx === 0
                            ? 'bg-gradient-to-r from-yellow-600 to-yellow-400 text-black'
                            : idx === 1
                            ? 'bg-gradient-to-r from-gray-500 to-gray-300 text-black'
                            : idx === 2
                            ? 'bg-gradient-to-r from-orange-600 to-orange-400 text-black'
                            : 'bg-gray-800 text-white'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div>
                        <p className="font-bold">{usuario.nome}</p>
                        <div className="flex items-center gap-3 text-sm text-gray-400">
                          <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400" />
                            {usuario.pontos} pts
                          </span>
                          <span className="flex items-center gap-1">
                            <Flame className="w-4 h-4 text-orange-400" />
                            {usuario.sequencia} dias
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Nível</p>
                      <p className="text-2xl font-bold text-green-400">{usuario.nivel}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {abaAtiva === 'perfil' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Seu Perfil</h2>
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center text-3xl font-bold">
                  {dadosCadastro.nome.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{dadosCadastro.nome}</h3>
                  <p className="text-gray-400">Nível {nivel}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <p className="text-sm text-gray-400 mb-1">Altura</p>
                  <p className="text-xl font-bold">{dadosCadastro.altura} cm</p>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <p className="text-sm text-gray-400 mb-1">Peso</p>
                  <p className="text-xl font-bold">{dadosCadastro.peso} kg</p>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <p className="text-sm text-gray-400 mb-1">Meta</p>
                  <p className="text-lg">{dadosCadastro.meta}</p>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <p className="text-sm text-gray-400 mb-1">Objetivo</p>
                  <p className="text-lg font-semibold">{dadosOnboarding.objetivo}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modal de Criar Ficha */}
      {criandoFicha && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-800">
            <div className="p-4 border-b border-gray-800 flex items-center justify-between sticky top-0 bg-gray-900/95 backdrop-blur-xl z-10">
              <h3 className="text-xl font-bold">Nova Ficha de Treino</h3>
              <button
                onClick={() => {
                  setCriandoFicha(false);
                  setNovaFicha({ nome: '', dia: 'A', tipo: 'academia', exerciciosSelecionados: [] });
                }}
                className="p-2 hover:bg-gray-800 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-400">Nome da Ficha</label>
                  <input
                    type="text"
                    value={novaFicha.nome}
                    onChange={(e) => setNovaFicha({ ...novaFicha, nome: e.target.value })}
                    placeholder="Ex: Peito e Tríceps"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-400">Dia do Treino</label>
                  <select
                    value={novaFicha.dia}
                    onChange={(e) => setNovaFicha({ ...novaFicha, dia: e.target.value as DiaTreino })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:border-green-500 focus:outline-none transition-colors"
                  >
                    <option value="A">Treino A</option>
                    <option value="B">Treino B</option>
                    <option value="C">Treino C</option>
                    <option value="D">Treino D</option>
                    <option value="E">Treino E</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-400">Local</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setNovaFicha({ ...novaFicha, tipo: 'academia' })}
                    className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      novaFicha.tipo === 'academia'
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                        : 'bg-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    🏋️ Academia
                  </button>
                  <button
                    onClick={() => setNovaFicha({ ...novaFicha, tipo: 'casa' })}
                    className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      novaFicha.tipo === 'casa'
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                        : 'bg-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    🏠 Casa
                  </button>
                </div>
              </div>

              {novaFicha.exerciciosSelecionados.length > 0 && (
                <div className="bg-gray-800/50 rounded-2xl p-4">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-400" />
                    Exercícios Selecionados ({novaFicha.exerciciosSelecionados.length})
                  </h4>
                  <div className="space-y-2">
                    {novaFicha.exerciciosSelecionados.map((ex) => (
                      <div
                        key={ex.id}
                        className="flex items-center justify-between bg-gray-900 rounded-xl p-3"
                      >
                        <div className="flex items-center gap-3">
                          <Dumbbell className="w-4 h-4 text-green-400" />
                          <div>
                            <p className="font-semibold text-sm">{ex.nome}</p>
                            <p className="text-xs text-gray-400">{ex.grupoMuscular}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => removerExercicio(ex.id)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">Adicionar Exercícios</h4>
                  <div className="flex items-center gap-2">
                    <Search className="w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={busca}
                      onChange={(e) => setBusca(e.target.value)}
                      placeholder="Buscar exercício..."
                      className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1 text-sm text-white placeholder-gray-500 focus:border-green-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide pb-2">
                  {gruposMusculares.map((grupo) => (
                    <button
                      key={grupo}
                      onClick={() => setGrupoMuscularFiltro(grupo)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                        grupoMuscularFiltro === grupo
                          ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                          : 'bg-gray-800 text-gray-400 hover:text-white'
                      }`}
                    >
                      {grupo}
                    </button>
                  ))}
                </div>

                <div className="grid gap-3 max-h-96 overflow-y-auto">
                  {exerciciosFiltrados.map((ex) => (
                    <div
                      key={ex.id}
                      className="bg-gray-800/50 rounded-xl p-4 hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold">{ex.nome}</p>
                            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                              {ex.grupoMuscular}
                            </span>
                          </div>
                          <p className="text-sm text-gray-400">
                            {ex.series} séries • {ex.repeticoes} reps
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setExercicioDetalhes(ex)}
                            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                          >
                            <Info className="w-5 h-5 text-gray-400" />
                          </button>
                          <button
                            onClick={() => adicionarExercicio(ex)}
                            disabled={novaFicha.exerciciosSelecionados.some(e => e.id === ex.id)}
                            className="p-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-lg transition-colors"
                          >
                            <Plus className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={salvarFicha}
                disabled={!novaFicha.nome || novaFicha.exerciciosSelecionados.length === 0}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed py-4 rounded-2xl font-bold text-lg transition-all duration-300 disabled:opacity-50"
              >
                Salvar Ficha
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navegação inferior */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black to-gray-900/95 border-t border-gray-800 backdrop-blur-xl z-40">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-around py-3 px-4">
            <button
              onClick={() => setAbaAtiva('treino')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                abaAtiva === 'treino'
                  ? 'text-green-400 bg-green-500/10'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Dumbbell className="w-6 h-6" />
              <span className="text-xs font-semibold">Treino</span>
            </button>

            <button
              onClick={() => setAbaAtiva('evolucao')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                abaAtiva === 'evolucao'
                  ? 'text-green-400 bg-green-500/10'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <TrendingUp className="w-6 h-6" />
              <span className="text-xs font-semibold">Evolução</span>
            </button>

            <button
              onClick={() => setAbaAtiva('registrar')}
              className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all duration-300 ${
                abaAtiva === 'registrar'
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/50 scale-110'
                  : 'text-gray-500 hover:text-gray-300 bg-gray-800/50'
              }`}
            >
              <Plus className="w-7 h-7" />
              <span className="text-xs font-semibold">Registrar</span>
            </button>

            <button
              onClick={() => setAbaAtiva('comunidade')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                abaAtiva === 'comunidade'
                  ? 'text-green-400 bg-green-500/10'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Users className="w-6 h-6" />
              <span className="text-xs font-semibold">Ranking</span>
            </button>

            <button
              onClick={() => setAbaAtiva('perfil')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                abaAtiva === 'perfil'
                  ? 'text-green-400 bg-green-500/10'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <User className="w-6 h-6" />
              <span className="text-xs font-semibold">Perfil</span>
            </button>
          </div>
        </div>
      </nav>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
