'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Loader2, AlertCircle } from 'lucide-react';
import { chatComIA, MensagemChat } from '@/lib/openai';

interface ChatIAProps {
  onClose: () => void;
  objetivo: string;
  nivel: string;
}

export default function ChatIA({ onClose, objetivo, nivel }: ChatIAProps) {
  const [mensagens, setMensagens] = useState<MensagemChat[]>([
    {
      role: 'assistant',
      content: `Olá! 👋 Sou seu personal trainer virtual. Vi que seu objetivo é ${objetivo} e você está no nível ${nivel}. Como posso te ajudar hoje?`
    }
  ]);
  const [inputMensagem, setInputMensagem] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [mensagens]);

  const enviarMensagem = async () => {
    if (!inputMensagem.trim() || carregando) return;

    const novaMensagem: MensagemChat = {
      role: 'user',
      content: inputMensagem
    };

    setMensagens(prev => [...prev, novaMensagem]);
    setInputMensagem('');
    setCarregando(true);
    setErro(null);

    try {
      const resposta = await chatComIA([...mensagens, novaMensagem]);
      
      setMensagens(prev => [...prev, {
        role: 'assistant',
        content: resposta
      }]);
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      const mensagemErro = error instanceof Error ? error.message : 'Erro desconhecido';
      
      setErro('Não foi possível conectar com a IA. Verifique se a chave da API está configurada.');
      
      setMensagens(prev => [...prev, {
        role: 'assistant',
        content: '❌ Desculpe, ocorreu um erro ao processar sua mensagem. Por favor, verifique se a chave da API OpenAI está configurada corretamente nas variáveis de ambiente.'
      }]);
    } finally {
      setCarregando(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      enviarMensagem();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl max-w-2xl w-full h-[600px] border border-gray-800 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Personal Trainer IA</h3>
              <p className="text-xs text-gray-400">Sempre disponível para ajudar</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Alerta de erro */}
        {erro && (
          <div className="mx-4 mt-4 p-3 bg-red-900/30 border border-red-700 rounded-xl flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-red-200">{erro}</p>
              <p className="text-xs text-red-300 mt-1">
                Configure a variável OPENAI_API_KEY nas configurações do projeto.
              </p>
            </div>
          </div>
        )}

        {/* Mensagens */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {mensagens.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user'
                  ? 'bg-blue-600'
                  : 'bg-gradient-to-r from-green-600 to-emerald-600'
              }`}>
                {msg.role === 'user' ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Bot className="w-5 h-5 text-white" />
                )}
              </div>
              <div className={`flex-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                <div className={`inline-block p-3 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-100'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            </div>
          ))}
          
          {carregando && (
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-gray-800 p-3 rounded-2xl">
                <Loader2 className="w-5 h-5 text-green-400 animate-spin" />
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputMensagem}
              onChange={(e) => setInputMensagem(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Digite sua dúvida sobre treino..."
              disabled={carregando}
              className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none transition-colors disabled:opacity-50"
            />
            <button
              onClick={enviarMensagem}
              disabled={!inputMensagem.trim() || carregando}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed p-3 rounded-xl transition-all duration-300 disabled:opacity-50"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            💡 Pergunte sobre exercícios, técnicas, nutrição e muito mais!
          </p>
        </div>
      </div>
    </div>
  );
}
