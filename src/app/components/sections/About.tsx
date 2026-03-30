import { motion } from 'motion/react';
import { Award, Users, Globe, TrendingUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslation } from '../../data/translations';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useCounter } from '../../hooks/useCounter';

export function About() {
  const { language, isRTL } = useLanguage();
  const t = getTranslation(language);
  const { ref, isVisible } = useScrollAnimation();

  const years = useCounter(15, 2000, isVisible);
  const projects = useCounter(250, 2500, isVisible);
  const clients = useCounter(120, 2300, isVisible);
  const countries = useCounter(35, 2200, isVisible);

  const stats = [
    { icon: Award, value: years, suffix: '+', label: t.about.years },
    { icon: TrendingUp, value: projects, suffix: '+', label: t.about.projects },
    { icon: Users, value: clients, suffix: '+', label: t.about.clients },
    { icon: Globe, value: countries, suffix: '+', label: t.about.countries },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className={isRTL ? 'lg:order-2' : ''}
          >
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">
              {t.about.subtitle}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              {t.about.title}
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed mb-8">
              {t.about.description}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                    className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-orange-500/50 transition-all duration-300"
                  >
                    <Icon className="w-8 h-8 text-orange-500 mb-3" />
                    <div className="text-3xl font-bold text-white mb-1">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className={`relative ${isRTL ? 'lg:order-1' : ''}`}
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1773829126358-1e5f4e5aa532?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdWJhaSUyMHNreWxpbmUlMjBtb2Rlcm4lMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzc0MzIxNzI2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Dubai Headquarters"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="text-white">
                  <div className="text-sm font-semibold text-orange-500 mb-2">
                    {t.contact.location}
                  </div>
                  <div className="text-2xl font-bold">Headquarters</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
