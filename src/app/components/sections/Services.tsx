import { motion } from 'motion/react';
import { Drill, FlaskConical, PackageSearch, HardHat } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslation } from '../../data/translations';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

export function Services() {
  const { language, isRTL } = useLanguage();
  const t = getTranslation(language);
  const { ref, isVisible } = useScrollAnimation();

  const services = [
    {
      icon: Drill,
      title: t.services.drilling.title,
      description: t.services.drilling.description,
      delay: 0.1,
    },
    {
      icon: FlaskConical,
      title: t.services.chemicals.title,
      description: t.services.chemicals.description,
      delay: 0.2,
    },
    {
      icon: PackageSearch,
      title: t.services.equipment.title,
      description: t.services.equipment.description,
      delay: 0.3,
    },
    {
      icon: HardHat,
      title: t.services.engineering.title,
      description: t.services.engineering.description,
      delay: 0.4,
    },
  ];

  return (
    <section id="services" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} md:text-center`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.services.title}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.services.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: service.delay }}
              >
                <Card className="bg-slate-900/50 border-slate-800 hover:border-orange-500/50 transition-all duration-500 h-full group hover:shadow-lg hover:shadow-orange-500/10 hover:-translate-y-1">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-white text-xl mb-2">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-400 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
