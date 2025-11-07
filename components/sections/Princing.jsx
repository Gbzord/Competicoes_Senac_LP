import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '29',
    features: ['5 Projetos', '10GB Storage', 'Suporte Email', 'Analytics Básico'],
  },
  {
    name: 'Pro',
    price: '79',
    features: [
      'Projetos Ilimitados',
      '100GB Storage',
      'Suporte Prioritário',
      'Analytics Avançado',
      'API Access',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '199',
    features: [
      'Tudo do Pro',
      'Storage Ilimitado',
      'Suporte 24/7',
      'Custom Integrations',
      'SLA Garantido',
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Planos e Preços
          </h2>
          <p className="text-xl text-gray-300">
            Escolha o plano perfeito para você
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative bg-white/5 backdrop-blur-sm p-8 rounded-2xl border ${
                plan.popular
                  ? 'border-purple-500 shadow-2xl shadow-purple-500/20 scale-105'
                  : 'border-white/10'
              } hover:shadow-xl transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Mais Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">R${plan.price}</span>
                <span className="text-gray-400">/mês</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/50'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                }`}
              >
                Começar Agora
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}