import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Ana Silva',
    role: 'CEO, Tech Startup',
    comment: 'Incrível! A melhor plataforma que já usei. Transformou completamente a forma como trabalho.',
  },
  {
    name: 'Carlos Mendes',
    role: 'CTO, inovaCorp',
    comment: 'Performance excepcional e suporte impecável. Recomendo fortemente para qualquer empresa.',
  },
  {
    name: 'Marina Costa',
    role: 'Product Manager',
    comment: 'Interface intuitiva e recursos poderosos. Exatamente o que procurávamos!',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            O que dizem nossos clientes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-all"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 mb-6">{testimonial.comment}</p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full"></div>
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
