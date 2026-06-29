'use client';

import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { translations, getTranslation } from '@/lib/translations';
import { cn, getDirection, getFontClass } from '@/lib/utils';
import type { Language } from '@/types';

interface FooterProps {
  currentLang: Language;
}

export function Footer({ currentLang }: FooterProps) {
  const direction = getDirection(currentLang);
  const fontClass = getFontClass(currentLang);

  const navItems = [
    { label: translations.nav.home, href: '#home' },
    { label: translations.nav.about, href: '#about' },
    { label: { en: 'Education', ur: 'تعلیم', sd: 'تعليم' }, href: '#education' },
    { label: translations.nav.specialization, href: '#services' },
    { label: translations.nav.timeline, href: '#timeline' },
    { label: translations.nav.gallery, href: '#gallery' },
    { label: translations.nav.contact, href: '#contact' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8" dir={direction}>
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-8 h-8 text-primary-500" />
              <h3 className={cn('text-xl font-bold', fontClass)}>
                {currentLang === 'en' ? 'Mehfooz Ali' : getTranslation(translations.hero.title, currentLang)}
              </h3>
            </div>
            <p className={cn('text-gray-400 text-sm leading-relaxed', fontClass)}>
              {getTranslation(translations.footer.description, currentLang)}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={cn('text-lg font-semibold mb-4', fontClass)}>
              {getTranslation(translations.footer.quickLinks, currentLang)}
            </h4>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={cn(
                      'text-gray-400 hover:text-primary-500 transition-colors text-sm',
                      fontClass
                    )}
                  >
                    {getTranslation(item.label, currentLang)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className={cn('text-lg font-semibold mb-4', fontClass)}>
              {getTranslation(translations.nav.contact, currentLang)}
            </h4>
            <ul className="space-y-2 text-sm text-gray-400 break-words">
              <li className="break-all">mehfoozali23@gmail.com</li>
              <li>0309-2941823</li>
              <li className="break-words">Gulshan-e-Sikandarabad, Street No.2, Block-5 Clifton, Karachi</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className={cn('text-lg font-semibold mb-4', fontClass)}>
              {getTranslation(translations.footer.followUs, currentLang)}
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-primary-600 hover:border-primary-600 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <p className={cn('text-center text-sm text-gray-400', fontClass)}>
            {getTranslation(translations.footer.copyright, currentLang)}
          </p>
        </div>
      </Container>
    </footer>
  );
}
