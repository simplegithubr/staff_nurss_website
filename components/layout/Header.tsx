'use client';

import React from 'react';
import { Menu, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LanguageSwitch } from '@/components/ui/LanguageSwitch';
import { translations, getTranslation } from '@/lib/translations';
import { cn, getDirection, getFontClass } from '@/lib/utils';
import type { Language } from '@/types';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Header({ currentLang, onLanguageChange }: HeaderProps) {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: translations.nav.home, href: '#home' },
    { label: translations.nav.about, href: '#about' },
    { label: { en: 'Education', ur: 'تعلیم', sd: 'تعليم' }, href: '#education' },
    { label: translations.nav.specialization, href: '#services' },
    { label: translations.nav.timeline, href: '#timeline' },
    { label: translations.nav.gallery, href: '#gallery' },
    { label: translations.nav.contact, href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const direction = getDirection(currentLang);
  const fontClass = getFontClass(currentLang);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      )}
      dir={direction}
    >
      <Container>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className={cn(
              'text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors',
              fontClass
            )}
          >
            {currentLang === 'en' ? 'Mehfooz Ali' : getTranslation(translations.hero.title, currentLang)}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={cn(
                  'text-gray-700 hover:text-primary-600 font-medium transition-colors relative group',
                  fontClass
                )}
              >
                {getTranslation(item.label, currentLang)}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Language Switch & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <LanguageSwitch
              currentLang={currentLang}
              onLanguageChange={onLanguageChange}
            />

            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-200 animate-slide-down">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={cn(
                  'block py-3 text-gray-700 hover:text-primary-600 font-medium transition-colors',
                  fontClass
                )}
              >
                {getTranslation(item.label, currentLang)}
              </a>
            ))}
          </nav>
        )}
      </Container>
    </header>
  );
}
