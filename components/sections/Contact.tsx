'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { translations, getTranslation } from '@/lib/translations';
import { cn, getDirection, getFontClass } from '@/lib/utils';
import type { Language } from '@/types';

interface ContactProps {
  currentLang: Language;
}

export function Contact({ currentLang }: ContactProps) {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const direction = getDirection(currentLang);
  const fontClass = getFontClass(currentLang);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: translations.contact.info.email,
      value: 'mehfoozali23@gmail.com',
    },
    {
      icon: Phone,
      label: translations.contact.info.phone,
      value: '0309-2941823',
    },
    {
      icon: MapPin,
      label: translations.contact.info.address,
      value: 'Gulshan-e-Sikandarabad, Street No.2, Block-5 Clifton, Karachi',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100" dir={direction}>
      <Container>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className={cn('inline-block px-4 py-2 rounded-full bg-accent-100 text-accent-700 font-semibold text-sm', fontClass)}>
            {getTranslation(translations.contact.badge, currentLang)}
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={cn('text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-4', fontClass)}
        >
          {getTranslation(translations.contact.title, currentLang)}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className={cn('text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto', fontClass)}
        >
          {getTranslation(translations.contact.subtitle, currentLang)}
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="mb-8">
              <h3 className={cn('text-2xl font-bold text-gray-900 mb-4', fontClass)}>
                {getTranslation(translations.nav.contact, currentLang)}
              </h3>
              <p className={cn('text-gray-600 leading-relaxed', fontClass)}>
                {getTranslation(translations.contact.subtitle, currentLang)}
              </p>
            </div>

            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              >
                <Card hover className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={cn('text-sm text-gray-600 mb-1', fontClass)}>
                        {getTranslation(item.label, currentLang)}
                      </p>
                      <p className="text-base sm:text-lg font-semibold text-gray-900 break-words">{item.value}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className={cn('block text-sm font-medium text-gray-700 mb-2', fontClass)}
                  >
                    {getTranslation(translations.contact.form.name, currentLang)}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={cn(
                      'w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all',
                      fontClass
                    )}
                    dir={direction}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className={cn('block text-sm font-medium text-gray-700 mb-2', fontClass)}
                  >
                    {getTranslation(translations.contact.form.email, currentLang)}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={cn(
                      'w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all',
                      fontClass
                    )}
                    dir={direction}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className={cn('block text-sm font-medium text-gray-700 mb-2', fontClass)}
                  >
                    {getTranslation(translations.contact.form.message, currentLang)}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={cn(
                      'w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none',
                      fontClass
                    )}
                    dir={direction}
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className={cn('w-full', fontClass)}
                  disabled={isSubmitted}
                >
                  {isSubmitted ? (
                    <>✓ {currentLang === 'en' ? 'Sent!' : currentLang === 'ur' ? 'بھیج دیا!' : 'موڪليو!'}</>
                  ) : (
                    <>
                      {getTranslation(translations.contact.form.send, currentLang)}
                      <Send className={cn('w-5 h-5', direction === 'rtl' ? 'rotate-180' : '')} />
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
