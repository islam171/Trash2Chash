import { useState } from 'react';
import { MapPin, Clock, Recycle, Battery, AlertTriangle, FileText } from 'lucide-react';

export function MapSection() {
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const categories = [
    { icon: Recycle, name: 'Пластик', color: 'text-blue-600', bg: 'bg-blue-50', activeBg: 'bg-blue-600' },
    { icon: FileText, name: 'Бумага', color: 'text-green-600', bg: 'bg-green-50', activeBg: 'bg-green-600' },
    { icon: Battery, name: 'Батарейки', color: 'text-yellow-600', bg: 'bg-yellow-50', activeBg: 'bg-yellow-600' },
    { icon: AlertTriangle, name: 'Опасные отходы', color: 'text-red-600', bg: 'bg-red-50', activeBg: 'bg-red-600' }
  ];

  // Пункты приема в Алматы
  const locations = [
    {
      name: 'Эко-пункт Алматы Центр',
      address: 'ул. Абая, 150',
      hours: 'Пн-Пт: 9:00-18:00',
      phone: '+7 (727) 250-11-22',
      types: ['Пластик', 'Бумага', 'Батарейки']
    },
    {
      name: 'Green Point Медеу',
      address: 'пр. Достык, 234',
      hours: 'Ежедневно: 8:00-20:00',
      phone: '+7 (727) 250-33-44',
      types: ['Пластик', 'Бумага', 'Опасные отходы']
    },
    {
      name: 'Eco Hub Алмалы',
      address: 'ул. Толе би, 89',
      hours: 'Пн-Сб: 10:00-19:00',
      phone: '+7 (727) 250-55-66',
      types: ['Пластик', 'Батарейки']
    },
    {
      name: 'Зеленый пункт Бостандык',
      address: 'мкр. Самал-2, 111',
      hours: 'Пн-Пт: 9:00-18:00',
      phone: '+7 (727) 250-77-88',
      types: ['Бумага', 'Пластик', 'Батарейки']
    },
    {
      name: 'ЭкоСтанция Наурызбай',
      address: 'ул. Розыбакиева, 247',
      hours: 'Ежедневно: 9:00-21:00',
      phone: '+7 (727) 250-99-00',
      types: ['Пластик', 'Бумага', 'Опасные отходы', 'Батарейки']
    },
    {
      name: 'РециклПункт Ауэзов',
      address: 'мкр. Аксай-4, 56',
      hours: 'Пн-Сб: 8:00-20:00',
      phone: '+7 (727) 251-11-22',
      types: ['Пластик', 'Бумага']
    },
    {
      name: 'ЭкоЦентр Турксибский',
      address: 'ул. Рыскулова, 103',
      hours: 'Пн-Пт: 9:00-19:00',
      phone: '+7 (727) 251-33-44',
      types: ['Бумага', 'Батарейки']
    },
    {
      name: 'Green Station Алатау',
      address: 'мкр. Мамыр-7, 8/1',
      hours: 'Ежедневно: 8:00-20:00',
      phone: '+7 (727) 251-55-66',
      types: ['Пластик', 'Бумага', 'Опасные отходы']
    }
  ];

  // Фильтрация пунктов по выбранной категории
  const filteredLocations = selectedFilter
    ? locations.filter(location => location.types.includes(selectedFilter))
    : locations;

  return (
    <section id="map-section" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Пункты приема отходов
            </h2>
            <p className="text-xl text-gray-600">
              Более 500 пунктов приема по всему Казахстану
            </p>
          </div>
          
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Фильтр по категориям</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((category, index) => {
                const isActive = selectedFilter === category.name;
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedFilter(isActive ? null : category.name)}
                    className={`p-6 rounded-xl text-center transition-all ${
                      isActive 
                        ? `${category.activeBg} text-white shadow-lg scale-105` 
                        : `${category.bg} hover:scale-105`
                    }`}
                  >
                    <category.icon className={`w-10 h-10 mx-auto mb-3 ${
                      isActive ? 'text-white' : category.color
                    }`} />
                    <p className={`font-semibold ${
                      isActive ? 'text-white' : 'text-gray-900'
                    }`}>
                      {category.name}
                    </p>
                  </button>
                );
              })}
            </div>
            {selectedFilter && (
              <div className="mt-4 text-center">
                <button
                  onClick={() => setSelectedFilter(null)}
                  className="text-green-600 hover:text-green-700 font-semibold underline"
                >
                  Сбросить фильтр
                </button>
              </div>
            )}
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                {selectedFilter ? `Пункты приема: ${selectedFilter}` : 'Все пункты приема'}
              </h3>
              <span className="text-gray-600">
                Найдено: <span className="font-bold text-green-600">{filteredLocations.length}</span>
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLocations.map((location, index) => (
                <div 
                  key={index} 
                  className="p-6 border-2 border-gray-200 rounded-xl hover:border-green-600 hover:shadow-lg transition-all"
                >
                  <h4 className="font-bold text-gray-900 mb-4 text-lg">{location.name}</h4>
                  <div className="space-y-3 text-sm text-gray-600 mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-600" />
                      <span>{location.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 flex-shrink-0 text-green-600" />
                      <span>{location.hours}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 flex-shrink-0 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span>{location.phone}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {location.types.map((type, i) => (
                      <span 
                        key={i} 
                        className={`px-3 py-1 text-xs rounded-full ${
                          selectedFilter === type
                            ? 'bg-green-600 text-white'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {filteredLocations.length === 0 && (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <p className="text-gray-600 text-lg">
                  Пунктов приема не найдено для выбранной категории
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}