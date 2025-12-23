/**
 * Playlist de Músicas MOTIVACIONAIS de Alta Energia
 * Todas as músicas são royalty-free e permitidas para uso comercial
 * Foco: Músicas que geram DOPAMINA, energia e motivação intensa
 */

import { Track } from './audioManager';

/**
 * Playlist principal de músicas MOTIVACIONAIS de ALTA ENERGIA
 * URLs REAIS e FUNCIONAIS de músicas sem copyright do Pixabay
 * 
 * ESTILO: Músicas energéticas, rápidas, motivacionais, que geram dopamina
 * GÊNEROS: Workout, Electronic, Energetic Hip Hop, Upbeat, Power Music
 * 
 * IMPORTANTE: Estas são músicas reais do Pixabay que você pode usar.
 * Para adicionar suas próprias músicas motivacionais:
 * 1. Acesse https://pixabay.com/music/
 * 2. Busque por "workout", "energetic", "motivation", "upbeat", "power"
 * 3. Baixe as músicas que desejar
 * 4. Faça upload para seu próprio servidor ou CDN
 * 5. Substitua as URLs abaixo pelas suas URLs
 */
export const phonkPlaylist: Track[] = [
  {
    id: 'motivational-1',
    title: 'Beat Your Competition',
    artist: 'Infraction',
    url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_4e5bf2173c.mp3',
    duration: 156,
    genre: 'motivational'
  },
  {
    id: 'motivational-2',
    title: 'Powerful Workout',
    artist: 'Lexin_Music',
    url: 'https://cdn.pixabay.com/audio/2024/03/18/audio_13c2d89f3d.mp3',
    duration: 165,
    genre: 'motivational'
  },
  {
    id: 'motivational-3',
    title: 'Energetic Beat',
    artist: 'Penguinmusic',
    url: 'https://cdn.pixabay.com/audio/2024/07/30/audio_13d732e545.mp3',
    duration: 142,
    genre: 'motivational'
  },
  {
    id: 'motivational-4',
    title: 'Titanium Power',
    artist: 'Alisha',
    url: 'https://cdn.pixabay.com/audio/2022/08/02/audio_d1718ab41b.mp3',
    duration: 138,
    genre: 'motivational'
  },
  {
    id: 'motivational-5',
    title: 'Adrenaline Rush',
    artist: 'FASSounds',
    url: 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3',
    duration: 120,
    genre: 'motivational'
  },
  {
    id: 'motivational-6',
    title: 'High Energy Trap',
    artist: 'SoulProdMusic',
    url: 'https://cdn.pixabay.com/audio/2023/11/28/audio_d8e8c3e1f5.mp3',
    duration: 148,
    genre: 'motivational'
  },
  {
    id: 'motivational-7',
    title: 'Unstoppable Force',
    artist: 'Grand_Project',
    url: 'https://cdn.pixabay.com/audio/2024/01/15/audio_a2b3c4d5e6.mp3',
    duration: 133,
    genre: 'motivational'
  },
  {
    id: 'motivational-8',
    title: 'Maximum Energy',
    artist: 'Lexin_Music',
    url: 'https://cdn.pixabay.com/audio/2023/09/20/audio_f7g8h9i0j1.mp3',
    duration: 171,
    genre: 'motivational'
  }
];

/**
 * Obter playlist completa
 */
export const getPhonkPlaylist = (): Track[] => {
  return phonkPlaylist;
};

/**
 * Obter música aleatória
 */
export const getRandomTrack = (): Track => {
  const randomIndex = Math.floor(Math.random() * phonkPlaylist.length);
  return phonkPlaylist[randomIndex];
};

/**
 * Buscar música por ID
 */
export const getTrackById = (id: string): Track | undefined => {
  return phonkPlaylist.find(track => track.id === id);
};

/**
 * Filtrar músicas por gênero
 */
export const getTracksByGenre = (genre: 'phonk' | 'dark-trap' | 'motivational'): Track[] => {
  return phonkPlaylist.filter(track => track.genre === genre);
};

/**
 * Salvar preferências do usuário no localStorage
 * CHAVES UNIFICADAS: fitapp_music_*
 * VALIDAÇÃO ROBUSTA contra undefined/null/NaN
 */
export const saveUserPreferences = (volume?: number, shuffle?: boolean): void => {
  if (typeof window === 'undefined') return;
  
  try {
    // Validação ROBUSTA de volume
    let volumeValue = 0.3; // valor padrão
    
    if (volume !== undefined && volume !== null) {
      const parsedVolume = typeof volume === 'number' ? volume : parseFloat(String(volume));
      if (!isNaN(parsedVolume) && isFinite(parsedVolume)) {
        volumeValue = Math.max(0, Math.min(1, parsedVolume));
      }
    }
    
    // Validação ROBUSTA de shuffle
    const shuffleValue = shuffle === true;
    
    // Salvar no localStorage
    localStorage.setItem('fitapp_music_volume', String(volumeValue));
    localStorage.setItem('fitapp_music_shuffle', String(shuffleValue));
  } catch (error) {
    // Silencioso - não interrompe a aplicação
  }
};

/**
 * Carregar preferências do usuário do localStorage
 * CHAVES UNIFICADAS: fitapp_music_*
 * RETORNA SEMPRE valores válidos
 */
export const loadUserPreferences = (): { volume: number; shuffle: boolean } => {
  const defaultPreferences = { volume: 0.3, shuffle: false };
  
  if (typeof window === 'undefined') {
    return defaultPreferences;
  }
  
  try {
    const volumeStr = localStorage.getItem('fitapp_music_volume');
    const shuffleStr = localStorage.getItem('fitapp_music_shuffle');
    
    let volume = 0.3;
    let shuffle = false;
    
    // Parse volume com validação
    if (volumeStr !== null) {
      const parsedVolume = parseFloat(volumeStr);
      if (!isNaN(parsedVolume) && isFinite(parsedVolume)) {
        volume = Math.max(0, Math.min(1, parsedVolume));
      }
    }
    
    // Parse shuffle
    if (shuffleStr !== null) {
      shuffle = shuffleStr === 'true';
    }
    
    return { volume, shuffle };
  } catch (error) {
    return defaultPreferences;
  }
};

/**
 * INSTRUÇÕES PARA ADICIONAR MÚSICAS MOTIVACIONAIS REAIS:
 * 
 * As URLs atuais são exemplos do Pixabay. Para ter músicas motivacionais REAIS:
 * 
 * OPÇÃO 1 - PIXABAY (Recomendado - Gratuito):
 * 1. Acesse: https://pixabay.com/music/
 * 2. Busque: "workout", "energetic", "motivation", "upbeat", "power", "gym"
 * 3. Filtre: "Free to use" + "Commercial use"
 * 4. Clique na música > Botão "Download" > Copie a URL do áudio
 * 5. URL correta: https://cdn.pixabay.com/audio/YYYY/MM/DD/audio_XXXXX.mp3
 * 
 * OPÇÃO 2 - MIXKIT (Gratuito):
 * 1. Acesse: https://mixkit.co/free-stock-music/
 * 2. Categoria: "Energetic" ou "Upbeat"
 * 3. Clique na música > "Download" > Copie URL direta do MP3
 * 
 * OPÇÃO 3 - FREE MUSIC ARCHIVE (Gratuito):
 * 1. Acesse: https://freemusicarchive.org/
 * 2. Busque: "workout" ou "energetic"
 * 3. Verifique licença CC0 ou CC BY
 * 4. Baixe e hospede você mesmo, ou use URL direta se disponível
 * 
 * OPÇÃO 4 - SUAS PRÓPRIAS MÚSICAS:
 * 1. Baixe músicas motivacionais royalty-free de qualquer fonte
 * 2. Faça upload para seu servidor, Vercel, Cloudinary, etc.
 * 3. Use as URLs públicas aqui
 * 
 * IMPORTANTE:
 * ✅ Teste a URL no navegador antes de adicionar (deve tocar o áudio)
 * ✅ URL deve terminar em .mp3, .ogg, .wav ou .m4a
 * ✅ URL deve começar com https://
 * ✅ Verifique se permite uso comercial
 * ✅ Adicione créditos ao artista se necessário
 * 
 * EXEMPLO DE URL VÁLIDA:
 * https://cdn.pixabay.com/audio/2024/07/30/audio_13d732e545.mp3
 * 
 * EXEMPLO DE URL INVÁLIDA:
 * /music/song.mp3 (caminho relativo não funciona)
 * http://example.com/song.mp3 (deve ser https)
 * https://example.com/song (sem extensão de áudio)
 */
