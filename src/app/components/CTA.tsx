import { useState } from 'react';
import { ArrowRight, Mail, CheckCircle } from 'lucide-react';

export function CTA() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && phone) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setPhone('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section id="cta-section" className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Начни зарабатывать сегодня!
            </h2>
            <p className="text-xl md:text-2xl text-green-100">
              Присоединяйся к экосообществу Казахстана и получи приветственный бонус 1000 ₸
            </p>
          </div>
          
          {!submitted ? (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl">
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none transition-colors"
                />
              </div>
              
              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Телефон
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (___) ___-__-__"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none transition-colors"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-lg font-bold text-lg hover:from-green-700 hover:to-emerald-700 transition-all flex items-center justify-center gap-2 group shadow-lg"
              >
                Зарегистрироваться бесплатно
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-center text-gray-600 mt-6 text-sm">
                Регистрируясь, вы соглашаетесь с условиями использования и политикой конфиденциальности
              </p>
            </form>
          ) : (
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl text-center">
              <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Спасибо за регистрацию!
              </h3>
              <p className="text-xl text-gray-600 mb-6">
                Мы отправили вам письмо с инструкциями на {email}
              </p>
              <p className="text-green-600 font-semibold">
                🎉 Ваш приветственный бонус 1000 ₸ уже ждет вас!
              </p>
            </div>
          )}
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-white text-center">
            <div className="p-6">
              <div className="text-3xl mb-2">✅</div>
              <p className="font-semibold">Бесплатная регистрация</p>
            </div>
            <div className="p-6">
              <div className="text-3xl mb-2">💰</div>
              <p className="font-semibold">Бонус 1000 ₸ при регистрации</p>
            </div>
            <div className="p-6">
              <div className="text-3xl mb-2">🚀</div>
              <p className="font-semibold">Начни зарабатывать сразу</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
