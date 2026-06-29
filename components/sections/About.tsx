'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Award, TrendingUp, Users } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { translations, getTranslation } from '@/lib/translations';
import { cn, getDirection, getFontClass } from '@/lib/utils';
import type { Language } from '@/types';

interface AboutProps {
  currentLang: Language;
}

export function About({ currentLang }: AboutProps) {
  const direction = getDirection(currentLang);
  const fontClass = getFontClass(currentLang);

  const achievements = translations.about.achievements.items;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 bg-white" dir={direction}>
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
            {getTranslation(translations.about.badge, currentLang)}
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={cn('text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-16', fontClass)}
        >
          {getTranslation(translations.about.title, currentLang)}
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative px-4 sm:px-0"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/about.PNG"
                alt="Professional Healthcare"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-900/30 to-transparent" />
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-24 h-24 sm:w-32 sm:h-32 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" />
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 w-24 h-24 sm:w-32 sm:h-32 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '2s' }} />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className={cn('text-lg text-gray-700 leading-relaxed mb-8', fontClass)}>
              {getTranslation(translations.about.intro, currentLang)}
            </p>

            {/* Quote */}
            <Card glass className="relative p-6 mb-8">
              <Quote className="absolute top-4 left-4 w-8 h-8 text-primary-400 opacity-50" />
              <p className={cn('text-lg italic text-gray-700 leading-relaxed pl-12', fontClass)}>
                {getTranslation(translations.about.quote, currentLang)}
              </p>
              <p className={cn('text-sm text-primary-600 font-semibold mt-4 pl-12', fontClass)}>
                - Florence Nightingale
              </p>
            </Card>
          </motion.div>
        </div>

        {/* Achievements */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={cn('text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12', fontClass)}
          >
            {getTranslation(translations.about.achievements.title, currentLang)}
          </motion.h3>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {achievements.map((achievement, index) => {
              const icons = [Award, TrendingUp, Users];
              const Icon = icons[index];

              return (
                <motion.div key={index} variants={itemVariants}>
                  <Card hover className="h-full">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mb-4 shadow-lg">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h4 className={cn('text-xl font-bold text-gray-900 mb-3', fontClass)}>
                        {getTranslation(achievement.title, currentLang)}
                      </h4>
                      <p className={cn('text-gray-600 leading-relaxed', fontClass)}>
                        {getTranslation(achievement.description, currentLang)}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
