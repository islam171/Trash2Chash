import { Recycle, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Recycle className="w-8 h-8 text-green-500" />
              <span className="text-xl font-bold text-white">Trash2Cash KZ</span>
            </div>
            <p className="text-sm text-gray-400">
              Превращай отходы в деньги и делай мир чище
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Компания</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-400 transition-colors">О нас</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Как это работает</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Партнерам</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Блог</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Поддержка</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Контакты</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Условия использования</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Конфиденциальность</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Контакты</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-green-500" />
                info@trash2cash.kz
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-500" />
                +7 (777) 123-45-67
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-green-500" />
                Алматы, Казахстан
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>© 2026 Trash2Cash KZ. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
