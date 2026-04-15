import { ArrowRight, Map } from 'lucide-react';

export function Hero() {
  const scrollToMap = () => {
    document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCTA = () => {
    document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-green-600 text-white rounded-full text-sm font-medium">
            🌱 Trash2Cash KZ
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Превращай отходы <br />
            <span className="text-green-600">в деньги</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-2xl mx-auto">
            Зарабатывай на переработке отходов и делай вклад в экологию Казахстана. 
            Просто, выгодно, ответственно.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToCTA}
              className="group px-8 py-4 bg-green-600 text-white rounded-full font-semibold text-lg hover:bg-green-700 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              Начать зарабатывать
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={scrollToMap}
              className="px-8 py-4 bg-white text-green-600 rounded-full font-semibold text-lg hover:bg-gray-50 transition-all flex items-center gap-2 shadow-md"
            >
              <Map className="w-5 h-5" />
              Места для приема
            </button>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
              <div className="text-gray-600">Пунктов приема</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">10K+</div>
              <div className="text-gray-600">Активных пользователей</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">50M ₸</div>
              <div className="text-gray-600">Выплачено пользователям</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}