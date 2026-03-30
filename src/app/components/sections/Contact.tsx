import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslation } from '../../data/translations';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

export function Contact() {
  const { language, isRTL } = useLanguage();
  const t = getTranslation(language);
  const { ref, isVisible } = useScrollAnimation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    alert('Thank you for your message! We will contact you soon.');
    setFormData({ name: '', email: '', company: '', phone: '', message: '' });
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: t.contact.location,
      value: 'Business Bay, Dubai, UAE',
    },
    {
      icon: Phone,
      label: t.contact.phone_label,
      value: '+971 4 XXX XXXX',
    },
    {
      icon: Mail,
      label: t.contact.email_label,
      value: 'info@deeprooil.com',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} md:text-center`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.contact.title}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Get In Touch
              </h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                Ready to discuss your project requirements? Our team of experts is available to provide tailored solutions for your oilfield operations.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse text-right' : ''}`}
                  >
                    <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">{item.label}</div>
                      <div className="text-white font-medium">{item.value}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-gray-300 mb-2 block">
                  {t.contact.name}
                </Label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-slate-900 border-slate-700 text-white focus:border-orange-500"
                  placeholder={t.contact.name}
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-gray-300 mb-2 block">
                  {t.contact.email}
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-slate-900 border-slate-700 text-white focus:border-orange-500"
                  placeholder={t.contact.email}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="company" className="text-gray-300 mb-2 block">
                    {t.contact.company}
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white focus:border-orange-500"
                    placeholder={t.contact.company}
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-gray-300 mb-2 block">
                    {t.contact.phone}
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white focus:border-orange-500"
                    placeholder={t.contact.phone}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="message" className="text-gray-300 mb-2 block">
                  {t.contact.message}
                </Label>
                <Textarea
                  id="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-slate-900 border-slate-700 text-white focus:border-orange-500 resize-none"
                  placeholder={t.contact.message}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className={`w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/50 gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                {t.contact.send}
                <Send className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
