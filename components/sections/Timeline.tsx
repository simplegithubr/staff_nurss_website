'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { translations, getTranslation } from '@/lib/translations';
import { cn, getDirection, getFontClass } from '@/lib/utils';
import type { Language } from '@/types';

interface TimelineProps {
  currentLang: Language;
}

export function Timeline({ currentLang }: TimelineProps) {
  const direction = getDirection(currentLang);
  const fontClass = getFontClass(currentLang);

  const events = translations.timeline.events;

  return (
    <section id="timeline" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100" dir={direction}>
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
            {getTranslation(translations.timeline.badge, currentLang)}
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
          {getTranslation(translations.timeline.title, currentLang)}
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-400 via-accent-400 to-primary-400 hidden lg:block" />

          <div className="space-y-12">
            {events.map((event, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className={cn(
                    'relative grid lg:grid-cols-2 gap-8 items-center',
                    isEven ? 'lg:text-right' : 'lg:text-left'
                  )}
                >
                  {/* Content */}
                  <div className={cn(isEven ? 'lg:order-1' : 'lg:order-2')}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
                          <Calendar className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-3xl font-bold text-primary-600">{event.year}</span>
                      </div>
                      <h3 className={cn('text-xl font-bold text-gray-900 mb-2', fontClass)}>
                        {getTranslation(event.title, currentLang)}
                      </h3>
                      <p className={cn('text-gray-600 leading-relaxed', fontClass)}>
                        {getTranslation(event.description, currentLang)}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className={cn('hidden lg:flex justify-center', isEven ? 'lg:order-2' : 'lg:order-1')}>
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 border-primary-500 shadow-lg z-10" />
                  </div>

                  {/* Empty Space for Alternating Layout */}
                  <div className={cn('hidden lg:block', isEven ? 'lg:order-2' : 'lg:order-1')} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
