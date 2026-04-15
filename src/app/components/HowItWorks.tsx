import { Search, Trash2, Coins, Camera } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: 'Найди пункт приема',
      description: 'Используй карту для поиска ближайшего пункта приема отходов в твоем городе',
      color: 'bg-blue-600'
    },
    {
      icon: Trash2,
      title: 'Сдай отходы',
      description: 'Принеси рассортированные отходы в выбранный пункт приема',
      color: 'bg-green-600'
    },
    {
      icon: Coins,
      title: 'Получи деньги',
      description: 'Получи вознаграждение наличными или бонусами на свой счет',
      color: 'bg-yellow-500'
    },
    {
      icon: Camera,
      title: 'Загрузи фото',
      description: 'Сфотографируй чек для подтверждения и получения баллов в рейтинг',
      color: 'bg-purple-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Как это работает
            </h2>
            <p className="text-xl text-gray-600">
              Всего 4 простых шага отделяют тебя от заработка и вклада в экологию
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center transform rotate-6 hover:rotate-12 transition-transform`}>
                      <step.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-white border-4 border-gray-100 rounded-full flex items-center justify-center font-bold text-gray-900">
                      {index + 1}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
                
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-4 w-8 h-0.5 bg-gradient-to-r from-green-400 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
