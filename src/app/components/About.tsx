import { Heart, Leaf, TrendingUp } from 'lucide-react';

export function About() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              О сервисе
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trash2Cash KZ — это современная платформа, которая превращает заботу об экологии 
              в источник дохода. Мы помогаем каждому жителю Казахстана легко находить пункты 
              приема отходов и получать вознаграждение за их сдачу.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center mb-6">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Экология
              </h3>
              <p className="text-gray-600">
                Каждый килограмм сданных отходов — это вклад в чистоту планеты. 
                Вместе мы можем изменить будущее Казахстана.
              </p>
            </div>
            
            <div className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Доход
              </h3>
              <p className="text-gray-600">
                Зарабатывайте реальные деньги или накапливайте бонусы. 
                Чем больше вы сдаете, тем выше ваш доход.
              </p>
            </div>
            
            <div className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Сообщество
              </h3>
              <p className="text-gray-600">
                Присоединяйтесь к тысячам экосознательных людей. 
                Соревнуйтесь в рейтинге и получайте признание.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
