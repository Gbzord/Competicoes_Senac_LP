import { ArrowRight, Check } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <div className="inline-block mb-4 px-4 py-2 bg-purple-500/20 rounded-full border border-purple-500/30">
          <span className="text-purple-300 text-sm font-semibold">
            🚀 Novidade: Nova versão disponível
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Transforme Suas Ideias em
          <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Realidade Digital
          </span>
        </h1>
        
        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
          A plataforma completa para criar, gerenciar e escalar seus projetos com tecnologia de ponta
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button className="group bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center space-x-2">
            <span>Começar Agora</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20">
            Ver Demo
          </button>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
          <div className="flex items-center space-x-2">
            <Check className="w-5 h-5 text-green-400" />
            <span>Sem cartão de crédito</span>
          </div>
          <div className="flex items-center space-x-2">
            <Check className="w-5 h-5 text-green-400" />
            <span>Teste grátis 14 dias</span>
          </div>
        </div>
      </div>
    </section>
  );
}
