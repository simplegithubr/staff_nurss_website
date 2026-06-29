'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Shield, BookOpen, Users, Award, Globe } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { translations, getTranslation } from '@/lib/translations';
import { cn, getDirection, getFontClass } from '@/lib/utils';
import type { Language } from '@/types';

interface ServicesProps {
  currentLang: Language;
}

export function Services({ currentLang }: ServicesProps) {
  const direction = getDirection(currentLang);
  const fontClass = getFontClass(currentLang);

  const services = translations.services.items;

  const iconMap: Record<string, any> = {
    Heart,
    Shield,
    BookOpen,
    Users,
    Award,
    Globe,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="services" className="py-20 bg-white" dir={direction}>
      <Container>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className={cn('inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm', fontClass)}>
            {getTranslation(translations.services.badge, currentLang)}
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
          {getTranslation(translations.services.title, currentLang)}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className={cn('text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto', fontClass)}
        >
          {getTranslation(translations.services.subtitle, currentLang)}
        </motion.p>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];

            return (
              <motion.div key={index} variants={itemVariants}>
                <Card hover className="h-full group">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className={cn('text-xl font-bold text-gray-900 mb-3', fontClass)}>
                      {getTranslation(service.title, currentLang)}
                    </h3>
                    <p className={cn('text-gray-600 leading-relaxed', fontClass)}>
                      {getTranslation(service.description, currentLang)}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
