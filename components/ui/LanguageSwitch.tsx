'use client';

import React from 'react';
import { Languages } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Language } from '@/types';

interface LanguageSwitchProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function LanguageSwitch({ currentLang, onLanguageChange }: LanguageSwitchProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const languages: { code: Language; name: string; nativeName: string }[] = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'ur', name: 'Urdu', nativeName: 'اردو' },
    { code: 'sd', name: 'Sindhi', nativeName: 'سنڌي' },
  ];

  const currentLanguage = languages.find((l) => l.code === currentLang);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300"
        aria-label="Change language"
      >
        <Languages className="w-5 h-5" />
        <span className="font-medium">{currentLanguage?.nativeName}</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-48 rounded-lg bg-white shadow-2xl border border-gray-200 overflow-hidden z-20 animate-scale-in">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  onLanguageChange(lang.code);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 flex items-center justify-between',
                  currentLang === lang.code && 'bg-primary-50 text-primary-700'
                )}
              >
                <span className="font-medium">{lang.nativeName}</span>
                <span className="text-sm text-gray-500">{lang.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
