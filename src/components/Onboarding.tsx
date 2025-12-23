'use client';

import { useState } from 'react';
import { Target, Dumbbell, Calendar, Home, Building2, Clock, ChevronRight, Sparkles } from 'lucide-react';
import { PerfilUsuario, ObjetivoTipo, NivelExperiencia } from '@/lib/types';

interface OnboardingProps {
  onComplete: (perfil: PerfilUsuario) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [etapa, setEtapa] = useState(1);
  const [dados, setDados] = useState({
    objetivo: '' as ObjetivoTipo,
    nivel: '' as NivelExperiencia,
    diasPorSemana: 0,
    local: '' as 'academia' | 'casa',
    duracaoTreino: 30,
    peso: 75,
    altura: 175
  });

  const objetivos = [
    { id: 'hipertrofia', nome: 'Ganhar Massa', emoji: '💪', desc: 'Crescer músculos' },
    { id: 'emagrecimento', nome: 'Emagrecer', emoji: '🔥', desc: 'Perder gordura' },
    { id: 'forca', nome: 'Ficar Forte', emoji: '⚡', desc: 'Aumentar força' },
    { id: 'saude', nome: 'Saúde', emoji: '❤️', desc: 'Bem-estar geral' }
  ];

  const niveis = [
    { id: 'iniciante', nome: 'Iniciante', desc: 'Nunca treinei ou parei há muito tempo' },
    { id: 'intermediario', nome: 'Intermediário', desc: 'Treino há alguns meses' },
    { id: 'avancado', nome: 'Avançado', desc: 'Treino há mais de 1 ano' }
  ];

  const handleFinalizar = () => {
    const perfil: PerfilUsuario = {
      id: `user-${Date.now()}`,
      nome: 'Usuário',
      idade: 25,
      sexo: 'masculino',
      altura: Number(dados.altura) || 175,
      peso: Number(dados.peso) || 75,
      objetivo: dados.objetivo,
      nivelExperiencia: dados.nivel,
      diasDisponiveis: dados.diasPorSemana,
      duracaoTreino: dados.duracaoTreino,
      equipamentos: dados.local === 'academia' ? ['academia_completa'] : ['peso_corporal'],
      restricoes: ['nenhuma'],
      experienciaAcademia: dados.local === 'academia',
      criadoEm: new Date(),
      atualizadoEm: new Date()
    };
    onComplete(perfil);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-gradient-to-br from-[#00D4AA] to-[#00A885] p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Bem-vindo ao FitApp</h1>
          <p className="text-gray-400">Vamos criar seu treino personalizado</p>
        </div>

        {/* Progresso */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((num) => (
            <div
              key={num}
              className={`h-2 flex-1 rounded-full transition-colors ${
                num <= etapa ? 'bg-[#00D4AA]' : 'bg-[#2A2A2A]'
              }`}
            />
          ))}
        </div>

        {/* Etapa 1: Objetivo */}
        {etapa === 1 && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Qual seu objetivo?</h2>
              <p className="text-gray-400 text-sm">Escolha o principal</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {objetivos.map((obj) => (
                <button
                  key={obj.id}
                  onClick={() => {
                    setDados({ ...dados, objetivo: obj.id as ObjetivoTipo });
                    setEtapa(2);
                  }}
                  className="bg-[#1A1A1A] hover:bg-[#2A2A2A] border-2 border-[#2A2A2A] hover:border-[#00D4AA] p-6 rounded-xl transition-all text-center"
                >
                  <div className="text-4xl mb-2">{obj.emoji}</div>
                  <h3 className="font-bold mb-1">{obj.nome}</h3>
                  <p className="text-xs text-gray-400">{obj.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Etapa 2: Nível */}
        {etapa === 2 && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Qual seu nível?</h2>
              <p className="text-gray-400 text-sm">Seja honesto, isso ajuda muito</p>
            </div>
            <div className="space-y-3">
              {niveis.map((nivel) => (
                <button
                  key={nivel.id}
                  onClick={() => {
                    setDados({ ...dados, nivel: nivel.id as NivelExperiencia });
                    setEtapa(3);
                  }}
                  className="w-full bg-[#1A1A1A] hover:bg-[#2A2A2A] border-2 border-[#2A2A2A] hover:border-[#00D4AA] p-5 rounded-xl transition-all text-left flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-bold mb-1">{nivel.nome}</h3>
                    <p className="text-sm text-gray-400">{nivel.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Etapa 3: Dias por semana */}
        {etapa === 3 && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Quantos dias por semana?</h2>
              <p className="text-gray-400 text-sm">Seja realista com sua rotina</p>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[3, 4, 5, 6].map((dias) => (
                <button
                  key={dias}
                  onClick={() => {
                    setDados({ ...dados, diasPorSemana: dias });
                    setEtapa(4);
                  }}
                  className="bg-[#1A1A1A] hover:bg-[#2A2A2A] border-2 border-[#2A2A2A] hover:border-[#00D4AA] p-6 rounded-xl transition-all text-center"
                >
                  <Calendar className="w-6 h-6 mx-auto mb-2 text-[#00D4AA]" />
                  <div className="text-2xl font-bold">{dias}x</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Etapa 4: Local */}
        {etapa === 4 && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Onde vai treinar?</h2>
              <p className="text-gray-400 text-sm">Vamos adaptar os exercícios</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => {
                  setDados({ ...dados, local: 'academia' });
                  setEtapa(5);
                }}
                className="bg-[#1A1A1A] hover:bg-[#2A2A2A] border-2 border-[#2A2A2A] hover:border-[#00D4AA] p-8 rounded-xl transition-all text-center"
              >
                <Building2 className="w-12 h-12 mx-auto mb-3 text-[#00D4AA]" />
                <h3 className="font-bold text-lg">Academia</h3>
                <p className="text-xs text-gray-400 mt-1">Com equipamentos</p>
              </button>
              <button
                onClick={() => {
                  setDados({ ...dados, local: 'casa' });
                  setEtapa(5);
                }}
                className="bg-[#1A1A1A] hover:bg-[#2A2A2A] border-2 border-[#2A2A2A] hover:border-[#00D4AA] p-8 rounded-xl transition-all text-center"
              >
                <Home className="w-12 h-12 mx-auto mb-3 text-[#00D4AA]" />
                <h3 className="font-bold text-lg">Casa</h3>
                <p className="text-xs text-gray-400 mt-1">Peso corporal</p>
              </button>
            </div>
          </div>
        )}

        {/* Etapa 5: Duração */}
        {etapa === 5 && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Quanto tempo tem?</h2>
              <p className="text-gray-400 text-sm">Duração média por treino</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[20, 30, 45].map((tempo) => (
                <button
                  key={tempo}
                  onClick={() => {
                    setDados({ ...dados, duracaoTreino: tempo });
                    handleFinalizar();
                  }}
                  className="bg-[#1A1A1A] hover:bg-[#2A2A2A] border-2 border-[#2A2A2A] hover:border-[#00D4AA] p-6 rounded-xl transition-all text-center"
                >
                  <Clock className="w-6 h-6 mx-auto mb-2 text-[#00D4AA]" />
                  <div className="text-2xl font-bold">{tempo}</div>
                  <div className="text-xs text-gray-400">minutos</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Botão voltar */}
        {etapa > 1 && (
          <button
            onClick={() => setEtapa(etapa - 1)}
            className="w-full mt-6 py-3 text-gray-400 hover:text-white transition-colors"
          >
            Voltar
          </button>
        )}
      </div>
    </div>
  );
}
