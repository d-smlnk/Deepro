import { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';
import { getTranslation } from '../data/translations';
import { Button } from './ui/button';

export function Header() {
  const { language, setLanguage, isRTL } = useLanguage();
  const t = getTranslation(language);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'ar', label: 'AR' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-slate-950/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <button onClick={() => scrollToSection('home')} className="group">
              <div className="flex items-center gap-3">
                <img src="/logo.png" alt="Deepro" className="h-40 w-auto" />
                {/* <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                  <div className="text-white font-bold text-lg leading-tight">DEEPRO</div>
                  <div className="text-gray-400 text-xs leading-tight">Oilfield Supply</div>
                </div> */}
              </div>
            </button>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-300 hover:text-orange-500 transition-colors duration-300 text-sm font-medium"
            >
              {t.nav.home}
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-300 hover:text-orange-500 transition-colors duration-300 text-sm font-medium"
            >
              {t.nav.services}
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-orange-500 transition-colors duration-300 text-sm font-medium"
            >
              {t.nav.about}
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-gray-300 hover:text-orange-500 transition-colors duration-300 text-sm font-medium"
            >
              {t.nav.projects}
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-300 hover:text-orange-500 transition-colors duration-300 text-sm font-medium"
            >
              {t.nav.contact}
            </button>
          </nav>

          {/* Language Switcher */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="text-gray-300 hover:text-orange-500 hover:bg-transparent gap-2"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">{language.toUpperCase()}</span>
            </Button>

            {isLangMenuOpen && (
              <div className="absolute top-full mt-2 bg-slate-900 border border-gray-800 rounded-lg shadow-xl overflow-hidden right-0">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsLangMenuOpen(false);
                    }}
                    className={`block w-full px-4 py-2 text-sm text-left hover:bg-slate-800 transition-colors ${
                      language === lang.code ? 'text-orange-500 bg-slate-800/50' : 'text-gray-300'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
