'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { translations, getTranslation } from '@/lib/translations';
import { cn, getDirection, getFontClass } from '@/lib/utils';
import type { Language } from '@/types';

interface GalleryProps {
  currentLang: Language;
}

export function Gallery({ currentLang }: GalleryProps) {
  const direction = getDirection(currentLang);
  const fontClass = getFontClass(currentLang);

  const galleryImages = [
    {
      image: '/images/7s.PNG',
      title: { en: 'Patient Care', ur: 'مریض کی دیکھ بھال', sd: 'مريض جي سنڀال' },
      category: { en: 'General Nursing', ur: 'جنرل نرسنگ', sd: 'جنرل نرسنگ' }
    },
    {
      image: '/images/8ac.PNG',
      title: { en: 'Healthcare Team', ur: 'صحت کی ٹیم', sd: 'صحت جي ٽيم' },
      category: { en: 'Teamwork', ur: 'ٹیم ورک', sd: 'ٽيم ورڪ' }
    },
    {
      image: '/images/8ah.PNG',
      title: { en: 'ICU Care', ur: 'آئی سی یو کیئر', sd: 'ICU سنڀال' },
      category: { en: 'Intensive Care', ur: 'انتہائی نگہداشت', sd: 'انتهائي نگهداشت' }
    },
    {
      image: '/images/8c.PNG',
      title: { en: 'Pediatric Care', ur: 'بچوں کی دیکھ بھال', sd: 'ٻارن جي سنڀال' },
      category: { en: 'Pediatrics', ur: 'بچوں کا علاج', sd: 'ٻارن جو علاج' }
    },
    {
      image: '/images/9ac.PNG',
      title: { en: 'NICU Experience', ur: 'این آئی سی یو تجربہ', sd: 'NICU تجربو' },
      category: { en: 'Neonatal Care', ur: 'نوزائیدہ کی دیکھ بھال', sd: 'نون ڄاول سنڀال' }
    },
    {
      image: '/images/u7.PNG',
      title: { en: 'Emergency Response', ur: 'ایمرجنسی ردعمل', sd: 'ايمرجنسي جواب' },
      category: { en: 'Emergency Care', ur: 'ایمرجنسی کیئر', sd: 'ايمرجنسي سنڀال' }
    }
  ];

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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="gallery" className="py-20 bg-white" dir={direction}>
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
            {getTranslation(translations.gallery.badge, currentLang)}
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
          {getTranslation(translations.gallery.title, currentLang)}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className={cn('text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto', fontClass)}
        >
          {getTranslation(translations.gallery.subtitle, currentLang)}
        </motion.p>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {galleryImages.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={getTranslation(item.title, currentLang)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className={cn('inline-block px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-semibold mb-2', fontClass)}>
                    {getTranslation(item.category, currentLang)}
                  </span>
                  <h3 className={cn('text-xl font-bold text-white', fontClass)}>
                    {getTranslation(item.title, currentLang)}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
