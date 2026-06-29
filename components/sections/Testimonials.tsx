'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { translations, getTranslation } from '@/lib/translations';
import { cn, getDirection, getFontClass } from '@/lib/utils';
import type { Language } from '@/types';

interface TestimonialsProps {
  currentLang: Language;
}

export function Testimonials({ currentLang }: TestimonialsProps) {
  const direction = getDirection(currentLang);
  const fontClass = getFontClass(currentLang);

  const testimonials = translations.testimonials.items;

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
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100" dir={direction}>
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
            {getTranslation(translations.testimonials.badge, currentLang)}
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
          {getTranslation(translations.testimonials.title, currentLang)}
        </motion.h2>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card hover className="h-full">
                <div className="flex flex-col h-full">
                  {/* Quote Icon */}
                  <div className="mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
                      <Quote className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <p className={cn('text-gray-700 leading-relaxed mb-6 flex-grow', fontClass)}>
                    {getTranslation(testimonial.content, currentLang)}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                    <img
                      src={testimonial.image}
                      alt={getTranslation(testimonial.name, currentLang)}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary-200"
                    />
                    <div>
                      <h4 className={cn('font-bold text-gray-900', fontClass)}>
                        {getTranslation(testimonial.name, currentLang)}
                      </h4>
                      <p className={cn('text-sm text-gray-600', fontClass)}>
                        {getTranslation(testimonial.role, currentLang)}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
