import { Trophy, Award, Star, TrendingUp } from 'lucide-react';

export function Leaderboard() {
  const leaders = [
    { rank: 1, name: 'Айгуль К.', points: 15420, badge: '🏆', level: 'Экогерой' },
    { rank: 2, name: 'Данияр А.', points: 14230, badge: '🥈', level: 'Супер-эко' },
    { rank: 3, name: 'Асель М.', points: 12890, badge: '🥉', level: 'Супер-эко' },
    { rank: 4, name: 'Ержан Б.', points: 11540, badge: '⭐', level: 'Эко-мастер' },
    { rank: 5, name: 'Динара С.', points: 10230, badge: '⭐', level: 'Эко-мастер' }
  ];

  const achievements = [
    { icon: Trophy, title: 'Первая сдача', description: 'Сдать первую партию отходов' },
    { icon: Star, title: '100 кг переработки', description: 'Сдать 100 кг отходов' },
    { icon: Award, title: 'Экогерой недели', description: 'Войти в топ-3 недели' },
    { icon: TrendingUp, title: 'Регулярность', description: 'Сдавать отходы 4 недели подряд' }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Рейтинг пользователей
            </h2>
            <p className="text-xl text-gray-600">
              Соревнуйся с другими и получай признание за свой вклад
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Trophy className="w-7 h-7" />
                    Топ-5 экогероев
                  </h3>
                </div>
                
                <div className="divide-y divide-gray-200">
                  {leaders.map((leader) => (
                    <div 
                      key={leader.rank} 
                      className={`p-6 flex items-center gap-4 hover:bg-gray-50 transition-colors ${
                        leader.rank === 1 ? 'bg-yellow-50' : ''
                      }`}
                    >
                      <div className="text-4xl font-bold text-gray-300 w-12">
                        {leader.rank}
                      </div>
                      <div className="text-3xl">{leader.badge}</div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-900 text-lg">{leader.name}</div>
                        <div className="text-sm text-gray-600">{leader.level}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          {leader.points.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">баллов</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-10 h-10" />
                <h3 className="text-2xl font-bold">Экогерой недели</h3>
              </div>
              
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">👑</div>
                <div className="text-3xl font-bold mb-2">Айгуль К.</div>
                <div className="text-purple-200 mb-4">Алматы</div>
                <div className="bg-white/20 rounded-lg p-4">
                  <div className="text-4xl font-bold">157</div>
                  <div className="text-purple-200">кг за неделю</div>
                </div>
              </div>
              
              <p className="text-purple-100 text-center text-sm">
                Получит специальный бонус 5000 ₸ и эксклюзивный значок!
              </p>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Система достижений
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <div key={index} className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <achievement.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{achievement.title}</h4>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
