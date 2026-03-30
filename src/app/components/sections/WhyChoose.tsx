import { motion } from 'motion/react';
import { Shield, Lightbulb, Zap, Network } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslation } from '../../data/translations';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export function WhyChoose() {
  const { language, isRTL } = useLanguage();
  const t = getTranslation(language);
  const { ref, isVisible } = useScrollAnimation();

  const reasons = [
    {
      icon: Shield,
      title: t.whyChoose.reliability.title,
      description: t.whyChoose.reliability.description,
    },
    {
      icon: Lightbulb,
      title: t.whyChoose.expertise.title,
      description: t.whyChoose.expertise.description,
    },
    {
      icon: Zap,
      title: t.whyChoose.speed.title,
      description: t.whyChoose.speed.description,
    },
    {
      icon: Network,
      title: t.whyChoose.global.title,
      description: t.whyChoose.global.description,
    },
  ];

  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} md:text-center`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.whyChoose.title}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.whyChoose.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className={`text-center ${isRTL ? 'text-right' : 'text-left'} md:text-center`}
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
