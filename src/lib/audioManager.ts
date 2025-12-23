/**
 * Sistema de Gerenciamento de Áudio para FitApp
 * Gerencia reprodução de músicas phonk motivacionais royalty-free
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  duration: number; // em segundos
  genre: 'phonk' | 'dark-trap' | 'motivational';
}

export class AudioManager {
  private audio: HTMLAudioElement | null = null;
  private currentTrackIndex: number = 0;
  private playlist: Track[] = [];
  private isPlaying: boolean = false;
  private volume: number = 0.3; // Volume padrão baixo (30%)
  private isShuffleMode: boolean = false;
  private listeners: Map<string, Function[]> = new Map();
  private isLoadingTrack: boolean = false;
  private pendingPlayPromise: Promise<void> | null = null;

  constructor(playlist: Track[]) {
    this.playlist = playlist;
    if (typeof window !== 'undefined') {
      this.audio = new Audio();
      this.audio.volume = this.volume;
      this.audio.preload = 'metadata'; // Carregar apenas metadados inicialmente
      this.setupEventListeners();
    }
  }

  /**
   * Configurar event listeners do áudio
   */
  private setupEventListeners() {
    if (!this.audio) return;

    this.audio.addEventListener('ended', () => {
      this.next();
    });

    this.audio.addEventListener('error', (e) => {
      const target = e.target as HTMLAudioElement;
      const errorMessage = this.getAudioErrorMessage(target.error);
      this.isLoadingTrack = false;
      this.emit('error', { message: errorMessage, event: e });
      
      // Tentar próxima música automaticamente
      setTimeout(() => {
        this.next();
      }, 1000);
    });

    this.audio.addEventListener('loadedmetadata', () => {
      this.isLoadingTrack = false;
      this.emit('loaded', this.getCurrentTrack());
    });

    this.audio.addEventListener('timeupdate', () => {
      this.emit('timeupdate', {
        currentTime: this.audio?.currentTime || 0,
        duration: this.audio?.duration || 0
      });
    });

    this.audio.addEventListener('canplaythrough', () => {
      this.isLoadingTrack = false;
    });

    this.audio.addEventListener('loadstart', () => {
      this.isLoadingTrack = true;
    });
  }

  /**
   * Obter mensagem de erro amigável
   */
  private getAudioErrorMessage(error: MediaError | null): string {
    if (!error) return 'Erro desconhecido';
    
    switch (error.code) {
      case MediaError.MEDIA_ERR_ABORTED:
        return 'Carregamento cancelado';
      case MediaError.MEDIA_ERR_NETWORK:
        return 'Erro de rede ao carregar música';
      case MediaError.MEDIA_ERR_DECODE:
        return 'Erro ao decodificar música';
      case MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED:
        return 'Formato de música não suportado ou URL inválida';
      default:
        return 'Erro ao carregar música';
    }
  }

  /**
   * Validar URL de áudio
   */
  private isValidAudioUrl(url: string): boolean {
    try {
      const urlObj = new URL(url);
      const validExtensions = ['.mp3', '.ogg', '.wav', '.m4a'];
      const hasValidExtension = validExtensions.some(ext => 
        urlObj.pathname.toLowerCase().includes(ext)
      );
      return urlObj.protocol === 'https:' && hasValidExtension;
    } catch {
      return false;
    }
  }

  /**
   * Tocar música atual
   */
  async play(): Promise<void> {
    if (!this.audio || this.isLoadingTrack) return;

    try {
      // Aguardar qualquer promise de play pendente
      if (this.pendingPlayPromise) {
        await this.pendingPlayPromise.catch(() => {});
      }

      if (!this.audio.src) {
        await this.loadTrack(this.currentTrackIndex);
      }
      
      // Aguardar o áudio estar pronto antes de tocar
      if (this.audio.readyState < 2) {
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => {
            this.audio?.removeEventListener('canplay', onCanPlay);
            reject(new Error('Timeout ao carregar música'));
          }, 5000);

          const onCanPlay = () => {
            clearTimeout(timeout);
            this.audio?.removeEventListener('canplay', onCanPlay);
            resolve(true);
          };
          this.audio?.addEventListener('canplay', onCanPlay);
        });
      }

      this.pendingPlayPromise = this.audio.play();
      await this.pendingPlayPromise;
      this.pendingPlayPromise = null;
      
      this.isPlaying = true;
      this.emit('play', this.getCurrentTrack());
    } catch (error: any) {
      // Ignorar erros de AbortError (interrupção normal)
      if (error.name !== 'AbortError') {
        this.emit('error', error);
      }
      this.isLoadingTrack = false;
      this.pendingPlayPromise = null;
    }
  }

  /**
   * Pausar música
   */
  pause(): void {
    if (!this.audio) return;
    
    // Cancelar qualquer play pendente
    if (this.pendingPlayPromise) {
      this.pendingPlayPromise.catch(() => {});
      this.pendingPlayPromise = null;
    }
    
    this.audio.pause();
    this.isPlaying = false;
    this.emit('pause', this.getCurrentTrack());
  }

  /**
   * Alternar entre play/pause
   */
  async toggle(): Promise<void> {
    if (this.isPlaying) {
      this.pause();
    } else {
      await this.play();
    }
  }

  /**
   * Próxima música
   */
  async next(): Promise<void> {
    const wasPlaying = this.isPlaying;
    
    // Pausar completamente antes de mudar
    this.pause();
    
    // Aguardar um momento para garantir que o áudio parou
    await new Promise(resolve => setTimeout(resolve, 150));

    if (this.isShuffleMode) {
      this.currentTrackIndex = Math.floor(Math.random() * this.playlist.length);
    } else {
      this.currentTrackIndex = (this.currentTrackIndex + 1) % this.playlist.length;
    }
    
    await this.loadTrack(this.currentTrackIndex);
    
    if (wasPlaying) {
      await this.play();
    }
  }

  /**
   * Música anterior
   */
  async previous(): Promise<void> {
    const wasPlaying = this.isPlaying;
    
    // Pausar completamente antes de mudar
    this.pause();
    
    // Aguardar um momento para garantir que o áudio parou
    await new Promise(resolve => setTimeout(resolve, 150));

    this.currentTrackIndex = this.currentTrackIndex === 0 
      ? this.playlist.length - 1 
      : this.currentTrackIndex - 1;
    
    await this.loadTrack(this.currentTrackIndex);
    
    if (wasPlaying) {
      await this.play();
    }
  }

  /**
   * Carregar uma música específica
   */
  private async loadTrack(index: number): Promise<void> {
    if (!this.audio || index < 0 || index >= this.playlist.length || this.isLoadingTrack) return;
    
    this.isLoadingTrack = true;
    
    // Garantir que o áudio está pausado e limpo
    this.audio.pause();
    this.audio.currentTime = 0;
    
    const track = this.playlist[index];
    
    // Validar URL antes de carregar
    if (!this.isValidAudioUrl(track.url)) {
      this.isLoadingTrack = false;
      this.emit('error', { message: 'URL de música inválida', track });
      // Tentar próxima música
      setTimeout(() => this.next(), 500);
      return;
    }
    
    // Aguardar um frame antes de mudar src
    await new Promise(resolve => setTimeout(resolve, 100));
    
    this.audio.src = track.url;
    this.audio.load();
    this.emit('trackchange', track);

    // Aguardar carregamento completo
    return new Promise((resolve) => {
      const onLoadedData = () => {
        this.audio?.removeEventListener('loadeddata', onLoadedData);
        this.isLoadingTrack = false;
        resolve();
      };
      this.audio?.addEventListener('loadeddata', onLoadedData);
      
      // Timeout de segurança
      setTimeout(() => {
        this.isLoadingTrack = false;
        resolve();
      }, 5000);
    });
  }

  /**
   * Definir volume (0.0 a 1.0)
   */
  setVolume(volume: number): void {
    if (!this.audio) return;
    this.volume = Math.max(0, Math.min(1, volume));
    this.audio.volume = this.volume;
    this.emit('volumechange', this.volume);
  }

  /**
   * Obter volume atual
   */
  getVolume(): number {
    return this.volume;
  }

  /**
   * Alternar modo aleatório
   */
  toggleShuffle(): void {
    this.isShuffleMode = !this.isShuffleMode;
    this.emit('shufflechange', this.isShuffleMode);
  }

  /**
   * Obter música atual
   */
  getCurrentTrack(): Track | null {
    return this.playlist[this.currentTrackIndex] || null;
  }

  /**
   * Obter playlist completa
   */
  getPlaylist(): Track[] {
    return this.playlist;
  }

  /**
   * Verificar se está tocando
   */
  getIsPlaying(): boolean {
    return this.isPlaying;
  }

  /**
   * Obter modo aleatório
   */
  getIsShuffleMode(): boolean {
    return this.isShuffleMode;
  }

  /**
   * Buscar para posição específica (em segundos)
   */
  seek(time: number): void {
    if (!this.audio) return;
    this.audio.currentTime = time;
  }

  /**
   * Obter tempo atual
   */
  getCurrentTime(): number {
    return this.audio?.currentTime || 0;
  }

  /**
   * Obter duração total
   */
  getDuration(): number {
    return this.audio?.duration || 0;
  }

  /**
   * Sistema de eventos
   */
  on(event: string, callback: Function): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)?.push(callback);
  }

  /**
   * Remover listener
   */
  off(event: string, callback: Function): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  /**
   * Emitir evento
   */
  private emit(event: string, data?: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }

  /**
   * Destruir instância
   */
  destroy(): void {
    if (this.audio) {
      this.pause();
      this.audio.src = '';
      this.audio = null;
    }
    this.listeners.clear();
    this.pendingPlayPromise = null;
  }
}
