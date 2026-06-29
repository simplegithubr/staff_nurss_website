'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Calendar } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { translations, getTranslation } from '@/lib/translations';
import { cn, getDirection, getFontClass } from '@/lib/utils';
import type { Language } from '@/types';

interface EducationProps {
  currentLang: Language;
}

export function Education({ currentLang }: EducationProps) {
  const direction = getDirection(currentLang);
  const fontClass = getFontClass(currentLang);

  const professionalQualifications = translations.education.professional;
  const academicQualifications = translations.education.academic;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section id="education" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100" dir={direction}>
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
            {getTranslation(translations.education.badge, currentLang)}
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
          {getTranslation(translations.education.title, currentLang)}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className={cn('text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto', fontClass)}
        >
          {getTranslation(translations.education.subtitle, currentLang)}
        </motion.p>

        {/* Professional Qualifications */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={cn('text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8', fontClass)}
          >
            {getTranslation(translations.education.professionalTitle, currentLang)}
          </motion.h3>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {professionalQualifications.map((qual, index) => {
              const icons = [GraduationCap, Award, BookOpen];
              const Icon = icons[index % icons.length];

              return (
                <motion.div key={index} variants={itemVariants}>
                  <Card hover className="h-full group">
                    <div className="flex flex-col">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className={cn('text-lg font-bold text-gray-900 mb-1', fontClass)}>
                            {getTranslation(qual.title, currentLang)}
                          </h4>
                          {qual.current && (
                            <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold mb-2">
                              {currentLang === 'en' ? 'Current' : currentLang === 'ur' ? 'موجودہ' : 'موجوده'}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className={cn('text-sm text-gray-600 mb-2', fontClass)}>
                        {getTranslation(qual.institution, currentLang)}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-primary-600">
                        <Calendar className="w-4 h-4" />
                        <span className={fontClass}>{qual.year}</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Academic Qualifications */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={cn('text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8', fontClass)}
          >
            {getTranslation(translations.education.academicTitle, currentLang)}
          </motion.h3>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {academicQualifications.map((qual, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card hover className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className={cn('text-lg font-bold text-gray-900 mb-1', fontClass)}>
                        {getTranslation(qual.title, currentLang)}
                      </h4>
                      <p className={cn('text-sm text-gray-600 mb-2', fontClass)}>
                        {getTranslation(qual.institution, currentLang)}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-accent-600">
                        <Calendar className="w-4 h-4" />
                        <span className={fontClass}>{qual.year}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
