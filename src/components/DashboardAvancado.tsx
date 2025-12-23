'use client';

import { useState, useEffect } from 'react';
import { X, TrendingUp, Flame, Target, Award, Zap, Brain, Loader2 } from 'lucide-react';
import { analisarProgresso, AnaliseProgresso } from '@/lib/openai';

interface DashboardAvancadoProps {
  onClose: () => void;
  dados: {
    objetivo: string;
    nivel: string;
    treinosRealizados: number;
    sequencia: number;
    pontos: number;
    fichas: number;
  };
}

export default function DashboardAvancado({ onClose, dados }: DashboardAvancadoProps) {
  const [analise, setAnalise] = useState<AnaliseProgresso | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    carregarAnalise();
  }, []);

  const carregarAnalise = async () => {
    setCarregando(true);
    try {
      const resultado = await analisarProgresso(dados);
      setAnalise(resultado);
    } catch (error) {
      console.error('Erro ao carregar análise:', error);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl max-w-4xl w-full border border-gray-800 my-8">
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between sticky top-0 bg-gray-900/95 backdrop-blur-xl rounded-t-3xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Dashboard Avançado</h3>
              <p className="text-sm text-gray-400">Análise inteligente do seu progresso</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-6 space-y-6">
          {carregando ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
              <p className="text-gray-400">Analisando seu progresso com IA...</p>
            </div>
          ) : analise ? (
            <>
              {/* Estatísticas Principais */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 p-4 rounded-2xl border border-green-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-5 h-5 text-green-400" />
                    <p className="text-xs text-gray-400">Treinos</p>
                  </div>
                  <p className="text-3xl font-bold text-green-400">{dados.treinosRealizados}</p>
                </div>

                <div className="bg-gradient-to-br from-orange-900/50 to-red-900/50 p-4 rounded-2xl border border-orange-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Flame className="w-5 h-5 text-orange-400" />
                    <p className="text-xs text-gray-400">Sequência</p>
                  </div>
                  <p className="text-3xl font-bold text-orange-400">{dados.sequencia}</p>
                </div>

                <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 p-4 rounded-2xl border border-blue-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-5 h-5 text-blue-400" />
                    <p className="text-xs text-gray-400">Pontos</p>
                  </div>
                  <p className="text-3xl font-bold text-blue-400">{dados.pontos}</p>
                </div>

                <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 p-4 rounded-2xl border border-purple-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-5 h-5 text-purple-400" />
                    <p className="text-xs text-gray-400">Fichas</p>
                  </div>
                  <p className="text-3xl font-bold text-purple-400">{dados.fichas}</p>
                </div>
              </div>

              {/* Insights da IA */}
              <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-6 rounded-2xl border border-purple-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-6 h-6 text-purple-400" />
                  <h4 className="text-xl font-bold text-white">Insights da IA</h4>
                </div>
                <div className="space-y-3">
                  {analise.insights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">{insight}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pontos Fortes */}
              <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-6 rounded-2xl border border-green-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  <h4 className="text-xl font-bold text-white">Pontos Fortes</h4>
                </div>
                <div className="space-y-3">
                  {analise.pontoFortes.map((ponto, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">{ponto}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Áreas de Melhoria */}
              <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-6 rounded-2xl border border-orange-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-6 h-6 text-orange-400" />
                  <h4 className="text-xl font-bold text-white">Áreas de Melhoria</h4>
                </div>
                <div className="space-y-3">
                  {analise.pontosFracos.map((ponto, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-orange-400 mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">{ponto}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recomendações */}
              <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 p-6 rounded-2xl border border-blue-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-6 h-6 text-blue-400" />
                  <h4 className="text-xl font-bold text-white">Recomendações Personalizadas</h4>
                </div>
                <div className="space-y-3">
                  {analise.recomendacoes.map((rec, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Botão Atualizar */}
              <button
                onClick={carregarAnalise}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg shadow-purple-500/50"
              >
                Atualizar Análise
              </button>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">Erro ao carregar análise. Tente novamente.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
