import { Wallet, Leaf, Smartphone, Users } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: Wallet,
      title: 'Дополнительный доход',
      description: 'Зарабатывай деньги на том, что раньше просто выбрасывал. До 50 000 ₸ в месяц при регулярной сдаче отходов.',
      gradient: 'from-green-400 to-emerald-600'
    },
    {
      icon: Leaf,
      title: 'Вклад в экологию',
      description: 'Каждый килограмм переработанных отходов — это чистый воздух, меньше свалок и здоровое будущее для наших детей.',
      gradient: 'from-blue-400 to-cyan-600'
    },
    {
      icon: Smartphone,
      title: 'Удобство использования',
      description: 'Простой интерфейс, быстрый поиск пунктов приема, мгновенные выплаты. Все под рукой в одном приложении.',
      gradient: 'from-purple-400 to-pink-600'
    },
    {
      icon: Users,
      title: 'Мотивация через рейтинг',
      description: 'Соревнуйся с друзьями, получай достижения, становись экогероем недели и выигрывай специальные бонусы.',
      gradient: 'from-orange-400 to-red-600'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Преимущества
            </h2>
            <p className="text-xl text-gray-600">
              Почему тысячи людей уже выбрали Trash2Cash KZ
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-2xl p-8 hover:border-green-400 transition-all hover:shadow-xl"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${benefit.gradient} opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500`}></div>
                
                <div className="relative">
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 md:p-12 text-white text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Более 10 000 пользователей уже с нами!
            </h3>
            <p className="text-xl text-green-100 mb-6">
              Вместе мы уже переработали более 500 тонн отходов
            </p>
            <div className="flex flex-wrap justify-center gap-8 mt-8">
              <div>
                <div className="text-4xl font-bold">500+</div>
                <div className="text-green-200">тонн переработано</div>
              </div>
              <div>
                <div className="text-4xl font-bold">50M ₸</div>
                <div className="text-green-200">выплачено</div>
              </div>
              <div>
                <div className="text-4xl font-bold">20+</div>
                <div className="text-green-200">городов</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
