import { useState } from 'react';
import { Calculator as CalcIcon, TrendingUp } from 'lucide-react';

export function Calculator() {
  const [plastic, setPlastic] = useState(0);
  const [paper, setPaper] = useState(0);
  const [glass, setGlass] = useState(0);
  const [metal, setMetal] = useState(0);

  const rates = {
    plastic: 50, // тенге за кг
    paper: 30,
    glass: 20,
    metal: 100
  };

  const totalIncome = 
    plastic * rates.plastic + 
    paper * rates.paper + 
    glass * rates.glass + 
    metal * rates.metal;

  const monthlyIncome = totalIncome * 4; // примерно 4 раза в месяц

  return (
    <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-700 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <CalcIcon className="w-8 h-8" />
              <h2 className="text-4xl md:text-5xl font-bold">
                Калькулятор дохода
              </h2>
            </div>
            <p className="text-xl text-green-100">
              Узнай, сколько ты можешь заработать на переработке
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 md:p-12 text-gray-900">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Пластик (кг) - {rates.plastic} ₸/кг
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={plastic}
                  onChange={(e) => setPlastic(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-2xl font-bold text-green-600">{plastic} кг</span>
                  <span className="text-gray-600">{plastic * rates.plastic} ₸</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Бумага (кг) - {rates.paper} ₸/кг
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={paper}
                  onChange={(e) => setPaper(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-2xl font-bold text-green-600">{paper} кг</span>
                  <span className="text-gray-600">{paper * rates.paper} ₸</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Стекло (кг) - {rates.glass} ₸/кг
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={glass}
                  onChange={(e) => setGlass(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-2xl font-bold text-green-600">{glass} кг</span>
                  <span className="text-gray-600">{glass * rates.glass} ₸</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Металл (кг) - {rates.metal} ₸/кг
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={metal}
                  onChange={(e) => setMetal(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-2xl font-bold text-green-600">{metal} кг</span>
                  <span className="text-gray-600">{metal * rates.metal} ₸</span>
                </div>
              </div>
            </div>
            
            <div className="border-t-2 border-gray-200 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl">
                  <p className="text-sm text-gray-600 mb-2">Доход за раз</p>
                  <p className="text-4xl font-bold text-green-600">{totalIncome.toLocaleString()} ₸</p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    <p className="text-sm text-gray-600">Потенциал в месяц</p>
                  </div>
                  <p className="text-4xl font-bold text-blue-600">{monthlyIncome.toLocaleString()} ₸</p>
                </div>
              </div>
              
              {totalIncome > 0 && (
                <p className="text-center text-gray-600 mt-6">
                  💡 При регулярной сдаче отходов ты можешь зарабатывать до <span className="font-bold text-green-600">{monthlyIncome.toLocaleString()} ₸</span> в месяц!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
