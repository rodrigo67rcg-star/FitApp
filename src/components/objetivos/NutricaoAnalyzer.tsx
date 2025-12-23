'use client';

import { useState } from 'react';
import { Camera, Loader2, X, Apple, Beef, Wheat, Droplet } from 'lucide-react';

interface NutricaoAnalyzerProps {
  onClose: () => void;
}

interface AnaliseNutricional {
  alimento: string;
  calorias: number;
  proteinas: number;
  carboidratos: number;
  gorduras: number;
  fibras: number;
  porcao: string;
  saudavel: boolean;
  dicas: string[];
}

export default function NutricaoAnalyzer({ onClose }: NutricaoAnalyzerProps) {
  const [analisando, setAnalisando] = useState(false);
  const [resultado, setResultado] = useState<AnaliseNutricional | null>(null);
  const [imagemPreview, setImagemPreview] = useState<string | null>(null);

  const analisarImagem = async (file: File) => {
    setAnalisando(true);
    setImagemPreview(URL.createObjectURL(file));

    // Simular análise (em produção, usar API de visão computacional)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Resultado simulado
    const resultadoSimulado: AnaliseNutricional = {
      alimento: 'Prato Misto (Arroz, Feijão, Frango e Salada)',
      calorias: 520,
      proteinas: 35,
      carboidratos: 65,
      gorduras: 12,
      fibras: 8,
      porcao: '1 prato médio (350g)',
      saudavel: true,
      dicas: [
        'Excelente equilíbrio de macronutrientes',
        'Boa fonte de proteína magra',
        'Considere adicionar mais vegetais',
        'Ideal para pós-treino'
      ]
    };

    setResultado(resultadoSimulado);
    setAnalisando(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      analisarImagem(file);
    }
  };

  const resetar = () => {
    setResultado(null);
    setImagemPreview(null);
  };

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl max-w-2xl w-full border border-gray-800 my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-900 to-emerald-900 p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Análise Nutricional</h2>
              <p className="text-green-200 text-sm">Tire uma foto do seu prato</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {!resultado && !analisando && (
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-3xl border-2 border-dashed border-gray-700 text-center">
                <Camera className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                <h3 className="text-xl font-bold text-white mb-2">Tire uma foto do seu prato</h3>
                <p className="text-gray-400 mb-6">
                  Nossa IA analisará os alimentos e fornecerá informações nutricionais detalhadas
                </p>
                <label className="inline-block">
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <span className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-8 py-4 rounded-2xl font-bold text-lg cursor-pointer inline-flex items-center gap-2 transition-all duration-300 shadow-lg shadow-green-500/50">
                    <Camera className="w-5 h-5" />
                    Tirar Foto
                  </span>
                </label>
              </div>

              <div className="bg-gray-800/50 p-4 rounded-2xl">
                <h4 className="font-semibold text-white mb-2">💡 Dicas para melhor análise:</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Tire a foto de cima, mostrando todo o prato</li>
                  <li>• Certifique-se de ter boa iluminação</li>
                  <li>• Evite sombras sobre os alimentos</li>
                  <li>• Quanto mais visível, mais precisa a análise</li>
                </ul>
              </div>
            </div>
          )}

          {analisando && (
            <div className="text-center py-12">
              {imagemPreview && (
                <img
                  src={imagemPreview}
                  alt="Preview"
                  className="w-full max-w-md mx-auto rounded-2xl mb-6 border-2 border-gray-700"
                />
              )}
              <Loader2 className="w-16 h-16 mx-auto mb-4 text-green-500 animate-spin" />
              <h3 className="text-xl font-bold text-white mb-2">Analisando sua refeição...</h3>
              <p className="text-gray-400">Identificando alimentos e calculando nutrientes</p>
            </div>
          )}

          {resultado && (
            <div className="space-y-4">
              {imagemPreview && (
                <img
                  src={imagemPreview}
                  alt="Prato analisado"
                  className="w-full rounded-2xl border-2 border-gray-700"
                />
              )}

              <div className={`p-6 rounded-2xl border-2 ${
                resultado.saudavel
                  ? 'bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-green-500/50'
                  : 'bg-gradient-to-br from-orange-900/30 to-red-900/30 border-orange-500/50'
              }`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl">{resultado.saudavel ? '✅' : '⚠️'}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{resultado.alimento}</h3>
                    <p className="text-sm text-gray-400">{resultado.porcao}</p>
                  </div>
                </div>
              </div>

              {/* Calorias destaque */}
              <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 p-6 rounded-2xl border border-orange-500/30 text-center">
                <p className="text-sm text-gray-400 mb-1">Calorias Totais</p>
                <p className="text-6xl font-bold text-orange-400">{resultado.calorias}</p>
                <p className="text-sm text-gray-400 mt-1">kcal</p>
              </div>

              {/* Macronutrientes */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-red-900/30 to-pink-900/30 p-4 rounded-2xl border border-red-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Beef className="w-5 h-5 text-red-400" />
                    <p className="text-sm text-gray-400">Proteínas</p>
                  </div>
                  <p className="text-3xl font-bold text-red-400">{resultado.proteinas}g</p>
                </div>

                <div className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 p-4 rounded-2xl border border-yellow-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Wheat className="w-5 h-5 text-yellow-400" />
                    <p className="text-sm text-gray-400">Carboidratos</p>
                  </div>
                  <p className="text-3xl font-bold text-yellow-400">{resultado.carboidratos}g</p>
                </div>

                <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 p-4 rounded-2xl border border-blue-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplet className="w-5 h-5 text-blue-400" />
                    <p className="text-sm text-gray-400">Gorduras</p>
                  </div>
                  <p className="text-3xl font-bold text-blue-400">{resultado.gorduras}g</p>
                </div>

                <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 rounded-2xl border border-green-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Apple className="w-5 h-5 text-green-400" />
                    <p className="text-sm text-gray-400">Fibras</p>
                  </div>
                  <p className="text-3xl font-bold text-green-400">{resultado.fibras}g</p>
                </div>
              </div>

              {/* Dicas */}
              <div className="bg-gray-800/50 p-4 rounded-2xl">
                <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                  💡 Recomendações
                </h4>
                <ul className="space-y-2">
                  {resultado.dicas.map((dica, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-green-500 mt-0.5">•</span>
                      <span>{dica}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={resetar}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg shadow-green-500/50"
              >
                Analisar Outra Refeição
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
