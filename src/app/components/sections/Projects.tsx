import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslation } from '../../data/translations';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export function Projects() {
  const { language, isRTL } = useLanguage();
  const t = getTranslation(language);
  const { ref, isVisible } = useScrollAnimation();

  const projects = [
    {
      image: 'https://images.unsplash.com/photo-1758797849151-1725021be42a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZzaG9yZSUyMG9pbCUyMHJpZyUyMHBsYXRmb3JtJTIwb2NlYW4lMjBpbmR1c3RyaWFsfGVufDF8fHx8MTc3NDM1MTMzOHww&ixlib=rb-4.1.0&q=80&w=1080',
      title: t.projects.project1.title,
      location: t.projects.project1.location,
      description: t.projects.project1.description,
    },
    {
      image: 'https://images.unsplash.com/photo-1773433810622-3a92dd82c2d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwcGlwZXMlMjBwZXRyb2xldW0lMjByZWZpbmVyeXxlbnwxfHx8fDE3NzQzNTEzMzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: t.projects.project2.title,
      location: t.projects.project2.location,
      description: t.projects.project2.description,
    },
    {
      image: 'https://images.unsplash.com/photo-1648369000096-109763c11e8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmlsbGluZyUyMGVxdWlwbWVudCUyMG9pbGZpZWxkJTIwaGVhdnklMjBtYWNoaW5lcnl8ZW58MXx8fHwxNzc0MzUxMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: t.projects.project3.title,
      location: t.projects.project3.location,
      description: t.projects.project3.description,
    },
    {
      image: 'https://images.unsplash.com/photo-1625291613915-af39bf3d62b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvaWwlMjBnYXMlMjBpbmR1c3RyaWFsJTIwZmFjaWxpdHklMjBuaWdodHxlbnwxfHx8fDE3NzQzNTEzMzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: t.projects.project4.title,
      location: t.projects.project4.location,
      description: t.projects.project4.description,
    },
  ];

  return (
    <section id="projects" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} md:text-center`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.projects.title}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.projects.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div className="absolute inset-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className={`absolute inset-0 p-8 flex flex-col justify-end ${isRTL ? 'text-right' : 'text-left'}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <div className={`flex items-center gap-2 text-orange-500 text-sm mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {project.description}
                  </p>
                </motion.div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-500/50 rounded-2xl transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
