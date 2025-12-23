'use client';

import { useState, useEffect } from 'react';
import { MapPin, Timer, Flame, Activity, Play, Pause, Square } from 'lucide-react';

interface ResistenciaTrackerProps {
  onClose: () => void;
}

export default function ResistenciaTracker({ onClose }: ResistenciaTrackerProps) {
  const [ativo, setAtivo] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [tempo, setTempo] = useState(0);
  const [distancia, setDistancia] = useState(0);
  const [calorias, setCalorias] = useState(0);
  const [velocidade, setVelocidade] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (ativo && !pausado) {
      interval = setInterval(() => {
        setTempo(prev => prev + 1);
        
        // Simular distância (aumenta a cada segundo)
        setDistancia(prev => {
          const novaDistancia = prev + (velocidade / 3600); // km por segundo
          return parseFloat(novaDistancia.toFixed(3));
        });
        
        // Calcular calorias (aproximadamente 10 cal/min correndo)
        setCalorias(prev => Math.floor(prev + (10 / 60)));
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [ativo, pausado, velocidade]);

  const iniciar = () => {
    setAtivo(true);
    setPausado(false);
    if (velocidade === 0) setVelocidade(8); // Velocidade padrão 8 km/h
  };

  const pausar = () => {
    setPausado(!pausado);
  };

  const parar = () => {
    setAtivo(false);
    setPausado(false);
  };

  const resetar = () => {
    setAtivo(false);
    setPausado(false);
    setTempo(0);
    setDistancia(0);
    setCalorias(0);
    setVelocidade(0);
  };

  const formatarTempo = (segundos: number) => {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segs = segundos % 60;
    return `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}:${segs.toString().padStart(2, '0')}`;
  };

  const calcularRitmo = () => {
    if (distancia === 0) return '0:00';
    const minutosPorKm = (tempo / 60) / distancia;
    const mins = Math.floor(minutosPorKm);
    const segs = Math.floor((minutosPorKm - mins) * 60);
    return `${mins}:${segs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl max-w-2xl w-full border border-gray-800 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-cyan-900 p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Rastreador de Corrida</h2>
              <p className="text-blue-200 text-sm">Acompanhe sua performance</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            >
              <Square className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Stats principais */}
        <div className="p-6 space-y-6">
          {/* Tempo grande */}
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-2">Tempo</p>
            <p className="text-6xl font-bold text-white font-mono">{formatarTempo(tempo)}</p>
          </div>

          {/* Grid de métricas */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-6 rounded-2xl border border-green-500/20">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-green-400" />
                <p className="text-sm text-gray-400">Distância</p>
              </div>
              <p className="text-4xl font-bold text-green-400">{distancia.toFixed(2)}</p>
              <p className="text-xs text-gray-500 mt-1">km</p>
            </div>

            <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-6 rounded-2xl border border-orange-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-5 h-5 text-orange-400" />
                <p className="text-sm text-gray-400">Calorias</p>
              </div>
              <p className="text-4xl font-bold text-orange-400">{calorias}</p>
              <p className="text-xs text-gray-500 mt-1">kcal</p>
            </div>

            <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 p-6 rounded-2xl border border-blue-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-blue-400" />
                <p className="text-sm text-gray-400">Velocidade</p>
              </div>
              <p className="text-4xl font-bold text-blue-400">{velocidade.toFixed(1)}</p>
              <p className="text-xs text-gray-500 mt-1">km/h</p>
            </div>

            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-6 rounded-2xl border border-purple-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Timer className="w-5 h-5 text-purple-400" />
                <p className="text-sm text-gray-400">Ritmo</p>
              </div>
              <p className="text-4xl font-bold text-purple-400">{calcularRitmo()}</p>
              <p className="text-xs text-gray-500 mt-1">min/km</p>
            </div>
          </div>

          {/* Controle de velocidade */}
          {ativo && (
            <div className="bg-gray-800/50 p-4 rounded-2xl">
              <label className="block text-sm font-semibold mb-3 text-gray-400">
                Ajustar Velocidade: {velocidade.toFixed(1)} km/h
              </label>
              <input
                type="range"
                min="3"
                max="20"
                step="0.5"
                value={velocidade}
                onChange={(e) => setVelocidade(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Caminhada (3 km/h)</span>
                <span>Corrida (20 km/h)</span>
              </div>
            </div>
          )}

          {/* Botões de controle */}
          <div className="flex gap-3">
            {!ativo ? (
              <button
                onClick={iniciar}
                className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-green-500/50"
              >
                <Play className="w-6 h-6" />
                Iniciar
              </button>
            ) : (
              <>
                <button
                  onClick={pausar}
                  className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/50"
                >
                  <Pause className="w-6 h-6" />
                  {pausado ? 'Retomar' : 'Pausar'}
                </button>
                <button
                  onClick={parar}
                  className="flex-1 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Square className="w-6 h-6" />
                  Parar
                </button>
              </>
            )}
          </div>

          {!ativo && tempo > 0 && (
            <button
              onClick={resetar}
              className="w-full bg-gray-800 hover:bg-gray-700 py-3 rounded-2xl font-semibold transition-colors"
            >
              Resetar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
