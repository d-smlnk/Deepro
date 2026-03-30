import { useLanguage } from '../context/LanguageContext';
import { getTranslation } from '../data/translations';

export function Footer() {
  const { language, isRTL } = useLanguage();
  const t = getTranslation(language);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              {/* <img src="/logo.png" alt="Deepro" className="h-40 w-auto" /> */}
              <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                <div className="text-white font-bold text-lg leading-tight">DEEPRO</div>
                <div className="text-gray-400 text-xs leading-tight">Oilfield Supply</div>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-300"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-300"
                >
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-300"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-300"
                >
                  {t.nav.projects}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.legal}</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">
                  {t.footer.terms}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 Deepro Oilfield Supply. {t.footer.rights}
            </p>
            <p className="text-gray-500 text-sm">
              deeprooil.com
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
