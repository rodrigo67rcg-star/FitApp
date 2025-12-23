'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Shuffle, Music, X } from 'lucide-react';
import { AudioManager, Track } from '@/lib/audioManager';
import { getPhonkPlaylist, saveUserPreferences, loadUserPreferences } from '@/lib/playlist';

interface MusicPlayerProps {
  onClose?: () => void;
  isMinimized?: boolean;
}

export default function MusicPlayer({ onClose, isMinimized = false }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [volume, setVolume] = useState(0.3);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffleMode, setIsShuffleMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playlist, setPlaylist] = useState<Track[]>([]);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  
  const audioManagerRef = useRef<AudioManager | null>(null);

  // Inicializar player
  useEffect(() => {
    const phonkPlaylist = getPhonkPlaylist();
    setPlaylist(phonkPlaylist);

    // Carregar preferências salvas
    const preferences = loadUserPreferences();
    setVolume(preferences.volume);
    setIsShuffleMode(preferences.shuffle);

    // Criar instância do AudioManager
    audioManagerRef.current = new AudioManager(phonkPlaylist);
    audioManagerRef.current.setVolume(preferences.volume);
    if (preferences.shuffle) {
      audioManagerRef.current.toggleShuffle();
    }

    // Event listeners
    audioManagerRef.current.on('play', (track: Track) => {
      setIsPlaying(true);
      setCurrentTrack(track);
    });

    audioManagerRef.current.on('pause', () => {
      setIsPlaying(false);
    });

    audioManagerRef.current.on('trackchange', (track: Track) => {
      setCurrentTrack(track);
    });

    audioManagerRef.current.on('timeupdate', (data: { currentTime: number; duration: number }) => {
      setCurrentTime(data.currentTime);
      setDuration(data.duration);
    });

    audioManagerRef.current.on('volumechange', (newVolume: number) => {
      setVolume(newVolume);
    });

    audioManagerRef.current.on('shufflechange', (shuffleMode: boolean) => {
      setIsShuffleMode(shuffleMode);
    });

    // Marcar como inicializado
    setIsInitialized(true);

    // Cleanup
    return () => {
      audioManagerRef.current?.destroy();
    };
  }, []);

  // Salvar preferências quando mudarem (APENAS após inicialização)
  useEffect(() => {
    if (!isInitialized) return; // Previne salvar antes da inicialização
    
    if (typeof window !== 'undefined') {
      // Validação extra antes de salvar
      if (typeof volume === 'number' && !isNaN(volume)) {
        saveUserPreferences(volume, isShuffleMode);
      }
    }
  }, [volume, isShuffleMode, isInitialized]);

  const handlePlayPause = async () => {
    if (!audioManagerRef.current) return;
    try {
      await audioManagerRef.current.toggle();
    } catch (error) {
      console.warn('Aviso ao alternar música:', error);
    }
  };

  const handleNext = async () => {
    if (!audioManagerRef.current) return;
    try {
      await audioManagerRef.current.next();
    } catch (error) {
      console.warn('Aviso ao avançar música:', error);
    }
  };

  const handlePrevious = async () => {
    if (!audioManagerRef.current) return;
    try {
      await audioManagerRef.current.previous();
    } catch (error) {
      console.warn('Aviso ao voltar música:', error);
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    if (!audioManagerRef.current) return;
    
    // Validar volume antes de aplicar
    const validVolume = Math.max(0, Math.min(1, newVolume));
    audioManagerRef.current.setVolume(validVolume);
    
    if (validVolume === 0) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  const handleToggleMute = () => {
    if (!audioManagerRef.current) return;
    
    if (isMuted) {
      audioManagerRef.current.setVolume(0.3);
      setIsMuted(false);
    } else {
      audioManagerRef.current.setVolume(0);
      setIsMuted(true);
    }
  };

  const handleToggleShuffle = () => {
    if (!audioManagerRef.current) return;
    audioManagerRef.current.toggleShuffle();
  };

  const handleSeek = (time: number) => {
    if (!audioManagerRef.current) return;
    audioManagerRef.current.seek(time);
  };

  const formatTime = (seconds: number): string => {
    if (!isFinite(seconds) || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Player minimizado (barra flutuante)
  if (isMinimized) {
    return (
      <div className="fixed bottom-24 right-4 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-4 shadow-2xl backdrop-blur-xl z-50 w-80">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-white text-sm truncate">
                {currentTrack?.title || 'Nenhuma música'}
              </p>
              <p className="text-xs text-gray-400 truncate">{currentTrack?.artist || 'Selecione uma música'}</p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-center gap-4 mb-3">
          <button
            onClick={handlePrevious}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <SkipBack className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={handlePlayPause}
            className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full transition-all duration-300 shadow-lg shadow-purple-500/50"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 text-white" />
            ) : (
              <Play className="w-6 h-6 text-white" />
            )}
          </button>
          <button
            onClick={handleNext}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <SkipForward className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">{formatTime(currentTime)}</span>
          <div className="flex-1 h-1 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300"
              style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
            ></div>
          </div>
          <span className="text-xs text-gray-400">{formatTime(duration)}</span>
        </div>
      </div>
    );
  }

  // Player completo (modal)
  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900 via-gray-950 to-black rounded-3xl max-w-2xl w-full border border-gray-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Modo Phonk</h2>
              <p className="text-sm text-gray-400">Músicas motivacionais para treino</p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>
          )}
        </div>

        {/* Artwork e Info */}
        <div className="p-8 text-center">
          <div className="w-48 h-48 mx-auto bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-purple-500/50 animate-pulse">
            <Music className="w-24 h-24 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">
            {currentTrack?.title || 'Nenhuma música selecionada'}
          </h3>
          <p className="text-gray-400">{currentTrack?.artist || 'Clique em Play para começar'}</p>
        </div>

        {/* Progress Bar */}
        <div className="px-8 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm text-gray-400">{formatTime(currentTime)}</span>
            <div className="flex-1">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={(e) => handleSeek(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-full appearance-none cursor-pointer accent-purple-600"
              />
            </div>
            <span className="text-sm text-gray-400">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controles */}
        <div className="px-8 mb-6">
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={handleToggleShuffle}
              className={`p-3 rounded-full transition-all duration-300 ${
                isShuffleMode
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              <Shuffle className="w-5 h-5" />
            </button>

            <button
              onClick={handlePrevious}
              className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
            >
              <SkipBack className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={handlePlayPause}
              className="p-5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full transition-all duration-300 shadow-2xl shadow-purple-500/50 scale-110"
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 text-white" />
              ) : (
                <Play className="w-8 h-8 text-white" />
              )}
            </button>

            <button
              onClick={handleNext}
              className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
            >
              <SkipForward className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={() => setShowPlaylist(!showPlaylist)}
              className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
            >
              <Music className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Controle de Volume */}
        <div className="px-8 mb-6">
          <div className="flex items-center gap-4 bg-gray-800/50 rounded-2xl p-4">
            <button onClick={handleToggleMute} className="text-white hover:text-purple-400 transition-colors">
              {isMuted || volume === 0 ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={volume * 100}
              onChange={(e) => handleVolumeChange(Number(e.target.value) / 100)}
              className="flex-1 h-2 bg-gray-700 rounded-full appearance-none cursor-pointer accent-purple-600"
            />
            <span className="text-sm text-gray-400 w-12 text-right">{Math.round(volume * 100)}%</span>
          </div>
        </div>

        {/* Playlist */}
        {showPlaylist && (
          <div className="px-8 pb-6">
            <div className="bg-gray-800/50 rounded-2xl p-4 max-h-64 overflow-y-auto">
              <h4 className="text-sm font-semibold text-gray-400 mb-3">Playlist Phonk</h4>
              <div className="space-y-2">
                {playlist.map((track) => (
                  <div
                    key={track.id}
                    className={`p-3 rounded-xl transition-all duration-300 cursor-pointer ${
                      currentTrack?.id === track.id
                        ? 'bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/50'
                        : 'bg-gray-900/50 hover:bg-gray-900'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-white text-sm">{track.title}</p>
                        <p className="text-xs text-gray-400">{track.artist} • {track.genre}</p>
                      </div>
                      <span className="text-xs text-gray-500">{formatTime(track.duration)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Info */}
        <div className="px-8 pb-6">
          <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl p-4">
            <p className="text-xs text-gray-400 text-center">
              🎵 Todas as músicas são royalty-free e permitidas para uso comercial
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
