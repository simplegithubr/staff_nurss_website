import type { Language, NavigationItem, ServiceItem, StatItem, TimelineItem, TestimonialItem } from '@/types';

export const translations = {
  // Navigation
  nav: {
    home: { en: 'Home', ur: 'ہوم', sd: 'گهر' },
    about: { en: 'About', ur: 'تعارف', sd: 'بابت' },
    services: { en: 'Services', ur: 'خدمات', sd: 'خدمتون' },
    specialization: { en: 'Professional Specialization', ur: 'پیشہ ورانہ تخصص', sd: 'پيشه ورانه تخصص' },
    timeline: { en: 'Timeline', ur: 'ٹائم لائن', sd: 'ٽائم لائن' },
    gallery: { en: 'Gallery', ur: 'گیلری', sd: 'گيلري' },
    contact: { en: 'Contact', ur: 'رابطہ', sd: 'رابطو' },
  },

  // Hero Section
  hero: {
    badge: { en: '8+ Years Experience', ur: '8+ سال تجربہ', sd: '8+ سال تجربو' },
    badge2: { en: 'Currently Working at Trauma Center', ur: 'فی الحال ٹراما سینٹر میں کام کر رہے ہیں', sd: 'في الحال ٽراما سينٽر ۾ ڪم ڪري رهيا آهي' },
    badge3: { en: 'Specialty in Pediatric Nursing (2025–2026)', ur: 'پیڈیاٹرک نرسنگ میں اسپیشلٹی (2025–2026)', sd: 'پيڊياٽرڪ نرسنگ ۾ اسپيشلٽي (2025–2026)' },
    title: { en: 'Mehfooz Ali', ur: 'محفوظ علی', sd: 'محفوظ علي' },
    subtitle: { en: 'Staff Nurse & Pediatric Technician', ur: 'اسٹاف نرس اور پیڈیاٹرک ٹیکنیشن', sd: 'اسٽاف نرس ۽ پيڊياٽرڪ ٽيڪنيشن' },
    description: {
      en: 'Dedicated healthcare professional with over 8 years of experience in patient care, NICU, ICU, Emergency Department, and General Nursing. Currently working at Trauma Center and pursuing advanced specialization in Pediatric Nursing.',
      ur: 'مریضوں کی دیکھ بھال، این آئی سی یو، آئی سی یو، ایمرجنسی ڈیپارٹمنٹ اور جنرل نرسنگ میں 8 سال سے زیادہ کے تجربے کے ساتھ وقف صحت کی دیکھ بھال کے پیشہ ور۔ فی الحال ٹراما سینٹر میں کام کر رہے ہیں اور پیڈیاٹرک نرسنگ میں جدید تخصص حاصل کر رہے ہیں۔',
      sd: 'مريضن جي سنڀال، NICU، ICU، ايمرجنسي ڊپارٽمينٽ ۽ جنرل نرسنگ ۾ 8 سالن کان وڌيڪ تجربو رکندڙ وقف صحت جي سار سنڀال جو پيشه ور. في الحال ٽراما سينٽر ۾ ڪم ڪري رهيو آهي ۽ پيڊياٽرڪ نرسنگ ۾ جديد تخصص حاصل ڪري رهيو آهي.'
    },
    cta1: { en: 'View Experience', ur: 'تجربہ دیکھیں', sd: 'تجربو ڏسو' },
    cta2: { en: 'Contact Me', ur: 'رابطہ کریں', sd: 'رابطو ڪريو' },
  },

  // About Section
  about: {
    badge: { en: 'About Me', ur: 'میرے بارے میں', sd: 'منهنجي باري ۾' },
    title: { en: 'Professional Healthcare Specialist', ur: 'پیشہ ور صحت کی دیکھ بھال کے ماہر', sd: 'پيشه ور صحت جي سار سنڀال جو ماهر' },
    intro: {
      en: 'Dedicated healthcare professional with over 8 years of comprehensive experience in pediatric care, NICU, ICU, emergency services, and general nursing. Currently working as Staff Nurse at Trauma Center while pursuing Specialty in Pediatric Nursing (2025–2026). Committed to providing exceptional patient care with compassion and clinical excellence.',
      ur: 'بچوں کی دیکھ بھال، این آئی سی یو، آئی سی یو، ایمرجنسی سروسز اور جنرل نرسنگ میں 8 سال سے زیادہ کے جامع تجربے کے ساتھ وقف صحت کی دیکھ بھال کے پیشہ ور۔ فی الحال ٹراما سینٹر میں اسٹاف نرس کے طور پر کام کر رہے ہیں جبکہ پیڈیاٹرک نرسنگ میں اسپیشلٹی (2025–2026) حاصل کر رہے ہیں۔ ہمدردی اور طبی مہارت کے ساتھ غیر معمولی مریضوں کی دیکھ بھال فراہم کرنے کے لیے پرعزم۔',
      sd: 'ٻارن جي سنڀال، NICU، ICU، ايمرجنسي خدمتن ۽ جنرل نرسنگ ۾ 8 سالن کان وڌيڪ جامع تجربو رکندڙ وقف صحت جي سار سنڀال جو پيشه ور. في الحال ٽراما سينٽر ۾ اسٽاف نرس طور ڪم ڪري رهيو آهي جڏهن ته پيڊياٽرڪ نرسنگ ۾ اسپيشلٽي (2025–2026) حاصل ڪري رهيو آهي. رحمدلي ۽ ڪلينڪل شانداريءَ سان غير معمولي مريض جي سنڀال فراهم ڪرڻ لاءِ پرعزم.'
    },
    quote: {
      en: '"To seek a challenging position as a nurse in a reputed hospital where I can utilize my knowledge and skills for the benefit of patients and contribute to the growth of the organization."',
      ur: '"ایک معروف ہسپتال میں نرس کے طور پر ایک چیلنجنگ پوزیشن کی تلاش کرنا جہاں میں مریضوں کے فائدے کے لیے اپنے علم اور مہارت کو استعمال کر سکوں اور تنظیم کی ترقی میں حصہ ڈال سکوں۔"',
      sd: '"هڪ معروف اسپتال ۾ نرس جي حيثيت سان هڪ مشڪل پوزيشن ڳولڻ جتے آئون پنهنجي علم ۽ صلاحيت کي مريضن جي فائدي لاءِ استعمال ڪري سگهان ۽ تنظيم جي ترقيءَ ۾ حصو وٺي سگهان."'
    },
    achievements: {
      title: { en: 'Current Position & Studies', ur: 'موجودہ پوزیشن اور تعلیم', sd: 'موجوده پوزيشن ۽ تعليم' },
      items: [
        {
          title: { en: 'Staff Nurse - Trauma Center', ur: 'اسٹاف نرس - ٹراما سینٹر', sd: 'اسٽاف نرس - ٽراما سينٽر' },
          description: {
            en: 'Currently working at Trauma Center providing emergency and critical care services',
            ur: 'فی الحال ٹراما سینٹر میں ایمرجنسی اور نازک نگہداشت کی خدمات فراہم کر رہے ہیں',
            sd: 'في الحال ٽراما سينٽر ۾ ايمرجنسي ۽ نازڪ نگهداشت جون خدمتون فراهم ڪري رهيو آهي'
          }
        },
        {
          title: { en: 'Specialty in Pediatric Nursing', ur: 'پیڈیاٹرک نرسنگ میں اسپیشلٹی', sd: 'پيڊياٽرڪ نرسنگ ۾ اسپيشلٽي' },
          description: {
            en: 'Advanced specialization program (2025–2026) focusing on pediatric healthcare excellence',
            ur: 'جدید تخصص پروگرام (2025–2026) جو بچوں کی صحت کی دیکھ بھال میں بہترین کارکردگی پر مرکوز ہے',
            sd: 'جديد تخصص پروگرام (2025–2026) جيڪو ٻارن جي صحت جي سار سنڀال ۾ شاندار ڪارڪردگي تي مرڪوز آهي'
          }
        },
        {
          title: { en: '8+ Years Experience', ur: '8+ سال تجربہ', sd: '8+ سال تجربو' },
          description: {
            en: 'Comprehensive experience across NICU, ICU, Emergency, and Pediatric departments',
            ur: 'این آئی سی یو، آئی سی یو، ایمرجنسی اور پیڈیاٹرک محکموں میں جامع تجربہ',
            sd: 'NICU، ICU، ايمرجنسي ۽ پيڊياٽرڪ شعبن ۾ جامع تجربو'
          }
        }
      ]
    }
  },

  // Education Section
  education: {
    badge: { en: 'Education & Qualifications', ur: 'تعلیم اور قابلیت', sd: 'تعليم ۽ قابليت' },
    title: { en: 'Academic & Professional Development', ur: 'تعلیمی اور پیشہ ورانہ ترقی', sd: 'تعليمي ۽ پيشه ورانه ترقي' },
    subtitle: {
      en: 'Continuous learning and professional development in healthcare excellence',
      ur: 'صحت کی دیکھ بھال میں بہترین کارکردگی کے لیے مسلسل سیکھنا اور پیشہ ورانہ ترقی',
      sd: 'صحت جي سار سنڀال ۾ شاندار ڪارڪردگي لاءِ مسلسل سکڻ ۽ پيشه ورانه ترقي'
    },
    professionalTitle: { en: 'Professional Qualifications', ur: 'پیشہ ورانہ قابلیت', sd: 'پيشه ورانه قابليت' },
    academicTitle: { en: 'Academic Qualifications', ur: 'تعلیمی قابلیت', sd: 'تعليمي قابليت' },
    professional: [
      {
        title: { en: 'Specialty in Pediatric Nursing', ur: 'پیڈیاٹرک نرسنگ میں اسپیشلٹی', sd: 'پيڊياٽرڪ نرسنگ ۾ اسپيشلٽي' },
        institution: { en: 'Advanced Specialization Program', ur: 'جدید تخصص پروگرام', sd: 'جديد تخصص پروگرام' },
        year: '2025–2026',
        current: true
      },
      {
        title: { en: 'Pediatric Technician Course', ur: 'پیڈیاٹرک ٹیکنیشن کورس', sd: 'پيڊياٽرڪ ٽيڪنيشن ڪورس' },
        institution: { en: 'Kharadar General Hospital', ur: 'خاراد ار جنرل ہسپتال', sd: 'خاراد ار جنرل اسپتال' },
        year: 'Completed',
        current: false
      },
      {
        title: { en: 'General Nursing', ur: 'جنرل نرسنگ', sd: 'جنرل نرسنگ' },
        institution: { en: 'Lyari General Hospital', ur: 'لیاری جنرل ہسپتال', sd: 'لياري جنرل اسپتال' },
        year: 'Completed',
        current: false
      }
    ],
    academic: [
      {
        title: { en: 'Intermediate (Pre Medical)', ur: 'انٹرمیڈیٹ (پری میڈیکل)', sd: 'انٽرميڊيٽ (پري ميڊيڪل)' },
        institution: { en: 'Sukkur Board', ur: 'سکھر بورڈ', sd: 'سکر بورڊ' },
        year: 'Completed'
      },
      {
        title: { en: 'Matriculation (Science)', ur: 'میٹرک (سائنس)', sd: 'ميٽرڪ (سائنس)' },
        institution: { en: 'Sukkur Board', ur: 'سکھر بورڈ', sd: 'سکر بورڊ' },
        year: 'Completed'
      }
    ]
  },

  // Timeline Section
  timeline: {
    badge: { en: 'My Journey', ur: 'میرا سفر', sd: 'منهنجو سفر' },
    title: { en: 'Professional Experience', ur: 'پیشہ ورانہ تجربہ', sd: 'پيشه ورانه تجربو' },
    events: [
      {
        year: '8 Years',
        title: { en: 'Pediatric Technician', ur: 'پیڈیاٹرک ٹیکنیشن', sd: 'پيڊياٽرڪ ٽيڪنيشن' },
        description: {
          en: 'Kharadar General Hospital - Specialized in pediatric patient care and treatment',
          ur: 'خاراد ار جنرل ہسپتال - بچوں کے مریضوں کی دیکھ بھال اور علاج میں مہارت',
          sd: 'خاراد ار جنرل اسپتال - ٻارن جي مريضن جي سنڀال ۽ علاج ۾ ماهر'
        }
      },
      {
        year: '3 Years',
        title: { en: 'Train Nurse', ur: 'ٹرین نرس', sd: 'ٽرين نرس' },
        description: {
          en: 'Lyari General Hospital - Comprehensive nursing training and patient care across multiple departments',
          ur: 'لیاری جنرل ہسپتال - متعدد محکموں میں جامع نرسنگ تربیت اور مریضوں کی دیکھ بھال',
          sd: 'لياري جنرل اسپتال - ڪيترن ئي شعبن ۾ جامع نرسنگ ٽريننگ ۽ مريض جي سنڀال'
        }
      },
      {
        year: '2 Years',
        title: { en: 'NICU Specialist', ur: 'این آئی سی یو ماہر', sd: 'NICU ماهر' },
        description: {
          en: 'Molu Juma Hospital - Neonatal Intensive Care Unit, caring for critically ill newborns',
          ur: 'مولو جمعہ ہسپتال - نوزائیدہ انتہائی نگہداشت یونٹ، شدید بیمار نوزائیدہ بچوں کی دیکھ بھال',
          sd: 'مولو جمعو اسپتال - نون ڄاول ٻارن جي انتهائي نگهداشت يونٽ، سخت بيمار نون ڄاول ٻارن جي سنڀال'
        }
      },
      {
        year: '1 Year',
        title: { en: 'COVID-19 ICU Nurse', ur: 'کوویڈ-19 آئی سی یو نرس', sd: 'COVID-19 ICU نرس' },
        description: {
          en: 'Lyari General Hospital - Frontline service during COVID-19 pandemic in Intensive Care Unit',
          ur: 'لیاری جنرل ہسپتال - کوویڈ-19 وبائی مرض کے دوران انتہائی نگہداشت یونٹ میں فرنٹ لائن سروس',
          sd: 'لياري جنرل اسپتال - COVID-19 وبائي مرض دوران انتهائي نگهداشت يونٽ ۾ فرنٽ لائن سروس'
        }
      },
      {
        year: '7 Months',
        title: { en: 'Staff Nurse', ur: 'اسٹاف نرس', sd: 'اسٽاف نرس' },
        description: {
          en: 'Hamdard Hospital - General nursing duties and emergency department support',
          ur: 'ہمدرد ہسپتال - جنرل نرسنگ فرائض اور ایمرجنسی ڈیپارٹمنٹ سپورٹ',
          sd: 'همدرد اسپتال - جنرل نرسنگ فرض ۽ ايمرجنسي ڊپارٽمينٽ جي مدد'
        }
      }
    ] as TimelineItem[]
  },

  // Services Section
  services: {
    badge: { en: 'Areas of Expertise', ur: 'مہارت کے شعبے', sd: 'مهارت جا شعبا' },
    title: { en: 'Healthcare Services', ur: 'صحت کی دیکھ بھال کی خدمات', sd: 'صحت جي سار سنڀال جون خدمتون' },
    subtitle: {
      en: 'Specialized nursing care across multiple healthcare domains',
      ur: 'متعدد صحت کی دیکھ بھال کے شعبوں میں خصوصی نرسنگ کی دیکھ بھال',
      sd: 'ڪيترن ئي صحت جي سار سنڀال جي شعبن ۾ خاص نرسنگ سنڀال'
    },
    items: [
      {
        icon: 'Heart',
        title: { en: 'Pediatric Care', ur: 'بچوں کی دیکھ بھال', sd: 'ٻارن جي سنڀال' },
        description: {
          en: '8+ years of specialized experience in pediatric nursing and child healthcare management',
          ur: 'بچوں کی نرسنگ اور بچوں کی صحت کی دیکھ بھال کے انتظام میں 8+ سال کا خصوصی تجربہ',
          sd: 'ٻارن جي نرسنگ ۽ ٻارن جي صحت جي سار سنڀال جي انتظام ۾ 8+ سال جو خاص تجربو'
        }
      },
      {
        icon: 'Shield',
        title: { en: 'NICU Experience', ur: 'این آئی سی یو تجربہ', sd: 'NICU تجربو' },
        description: {
          en: 'Expert care for critically ill newborns in Neonatal Intensive Care Unit settings',
          ur: 'نوزائیدہ انتہائی نگہداشت یونٹ کی ترتیبات میں شدید بیمار نوزائیدہ بچوں کے لیے ماہرانہ دیکھ بھال',
          sd: 'نون ڄاول ٻارن جي انتهائي نگهداشت يونٽ جي سيٽنگن ۾ سخت بيمار نون ڄاول ٻارن لاءِ ماهرانه سنڀال'
        }
      },
      {
        icon: 'BookOpen',
        title: { en: 'ICU Experience', ur: 'آئی سی یو تجربہ', sd: 'ICU تجربو' },
        description: {
          en: 'Proven track record in intensive care, including COVID-19 frontline service',
          ur: 'کوویڈ-19 فرنٹ لائن سروس سمیت انتہائی نگہداشت میں ثابت شدہ ٹریک ریکارڈ',
          sd: 'COVID-19 فرنٽ لائن سروس سميت انتهائي نگهداشت ۾ ثابت ٿيل ٽريڪ رڪارڊ'
        }
      },
      {
        icon: 'Users',
        title: { en: 'Emergency Care', ur: 'ایمرجنسی دیکھ بھال', sd: 'ايمرجنسي سنڀال' },
        description: {
          en: 'Quick response and critical decision-making in emergency department situations',
          ur: 'ایمرجنسی ڈیپارٹمنٹ کی صورتحال میں فوری ردعمل اور اہم فیصلہ سازی',
          sd: 'ايمرجنسي ڊپارٽمينٽ جي حالتن ۾ تيز جواب ۽ اهم فيصلا ڪرڻ'
        }
      },
      {
        icon: 'Award',
        title: { en: 'Patient Support', ur: 'مریض کی مدد', sd: 'مريض جي مدد' },
        description: {
          en: 'Compassionate patient care with focus on comfort, dignity, and holistic well-being',
          ur: 'آرام، وقار اور مجموعی بہبود پر توجہ کے ساتھ ہمدردانہ مریضوں کی دیکھ بھال',
          sd: 'آرام، عزت ۽ مجموعي ڀلائي تي ڌيان ڏيڻ سان رحمدل مريض جي سنڀال'
        }
      },
      {
        icon: 'Globe',
        title: { en: 'General Nursing', ur: 'جنرل نرسنگ', sd: 'جنرل نرسنگ' },
        description: {
          en: 'Comprehensive nursing services across multiple departments and medical specialties',
          ur: 'متعدد محکموں اور طبی خصوصیات میں جامع نرسنگ خدمات',
          sd: 'ڪيترن ئي شعبن ۽ طبي خاصيتن ۾ جامع نرسنگ خدمتون'
        }
      }
    ] as ServiceItem[]
  },

  // Statistics Section
  statistics: {
    badge: { en: 'Achievements', ur: 'کامیابیاں', sd: 'ڪاميابيون' },
    title: { en: 'Professional Milestones', ur: 'پیشہ ورانہ سنگ میل', sd: 'پيشه ورانه سنگ ميل' },
    stats: [
      {
        value: '8+',
        label: { en: 'Years Experience', ur: 'سال تجربہ', sd: 'سال تجربو' }
      },
      {
        value: '5',
        label: { en: 'Healthcare Facilities', ur: 'صحت کی سہولیات', sd: 'صحت جون سهوليتون' }
      },
      {
        value: '3',
        label: { en: 'Certifications', ur: 'سرٹیفیکیشنز', sd: 'سرٽيفڪيشنس' }
      },
      {
        value: '100%',
        label: { en: 'Dedication', ur: 'لگن', sd: 'وقف' }
      }
    ] as StatItem[]
  },

  // Testimonials Section
  testimonials: {
    badge: { en: 'Certifications', ur: 'سرٹیفیکیٹس', sd: 'سرٽيفڪيٽس' },
    title: { en: 'Awards & Recognition', ur: 'ایوارڈز اور پہچان', sd: 'انعام ۽ سڃاڻپ' },
    items: [
      {
        name: { en: 'Best of the Month', ur: 'مہینے کا بہترین', sd: 'مهيني جو بهترين' },
        role: { en: 'Emergency Department - 2019', ur: 'ایمرجنسی ڈیپارٹمنٹ - 2019', sd: 'ايمرجنسي ڊپارٽمينٽ - 2019' },
        content: {
          en: 'Certificate of Appreciation awarded for outstanding performance and dedication in the Emergency Department. Recognized for exceptional patient care and teamwork during critical situations.',
          ur: 'ایمرجنسی ڈیپارٹمنٹ میں شاندار کارکردگی اور لگن کے لیے تعریفی سرٹیفکیٹ سے نوازا گیا۔ نازک حالات میں غیر معمولی مریضوں کی دیکھ بھال اور ٹیم ورک کے لیے پہچانا گیا۔',
          sd: 'ايمرجنسي ڊپارٽمينٽ ۾ شاندار ڪارڪردگي ۽ وقف لاءِ تعريفي سرٽيفڪيٽ سان نوازيو ويو. نازڪ حالتن ۾ غير معمولي مريضن جي سنڀال ۽ ٽيم ورڪ لاءِ سڃاتو ويو.'
        },
        image: 'https://placehold.co/400x400/e84c64/ffffff?text=Award+2019'
      },
      {
        name: { en: 'Neonatal Resuscitation', ur: 'نوزائیدہ بحالی', sd: 'نون ڄاول ٻارن جي بحالي' },
        role: { en: 'NRP Certificate - Oct 2018', ur: 'NRP سرٹیفکیٹ - اکتوبر 2018', sd: 'NRP سرٽيفڪيٽ - آڪٽوبر 2018' },
        content: {
          en: 'Successfully completed Neonatal Resuscitation Program (NRP), demonstrating advanced skills in emergency neonatal care and life-saving interventions for newborns.',
          ur: 'نوزائیدہ بحالی پروگرام (NRP) کامیابی سے مکمل کیا، نوزائیدہ بچوں کے لیے ایمرجنسی نوزائیدہ دیکھ بھال اور زندگی بچانے والی مداخلتوں میں جدید مہارت کا مظاہرہ کیا۔',
          sd: 'نون ڄاول ٻارن جي بحالي پروگرام (NRP) ڪاميابيءَ سان مڪمل ڪيو، نون ڄاول ٻارن لاءِ ايمرجنسي نون ڄاول سنڀال ۽ زندگي بچائڻ واري مداخلت ۾ جديد صلاحيت جو مظاهرو ڪيو.'
        },
        image: 'https://placehold.co/400x400/0ba5e9/ffffff?text=NRP+2018'
      },
      {
        name: { en: 'Nurses Day Excellence', ur: 'نرسز ڈے ایکسیلنس', sd: 'نرسز ڊي ايڪسيلنس' },
        role: { en: 'Florence International - 2022', ur: 'فلورنس انٹرنیشنل - 2022', sd: 'فلورنس انٽرنيشنل - 2022' },
        content: {
          en: 'Florence International Nurses Day Excellence Certificate recognizing commitment to nursing profession, patient care excellence, and contribution to healthcare community.',
          ur: 'فلورنس انٹرنیشنل نرسز ڈے ایکسیلنس سرٹیفکیٹ نرسنگ پیشے کے عزم، مریضوں کی دیکھ بھال میں بہترین کارکردگی، اور صحت کی دیکھ بھال کی کمیونٹی میں شراکت کو تسلیم کرتا ہے۔',
          sd: 'فلورنس انٽرنيشنل نرسز ڊي ايڪسيلنس سرٽيفڪيٽ نرسنگ پيشي جي عزم، مريضن جي سنڀال ۾ شاندار ڪارڪردگي، ۽ صحت جي سار سنڀال ڪميونٽي ۾ حصيداري کي تسليم ڪري ٿو.'
        },
        image: 'https://placehold.co/400x400/b22240/ffffff?text=Florence+2022'
      }
    ] as TestimonialItem[]
  },

  // Gallery Section
  gallery: {
    badge: { en: 'Portfolio', ur: 'پورٹ فولیو', sd: 'پورٽ فوليو' },
    title: { en: 'Professional Journey', ur: 'پیشہ ورانہ سفر', sd: 'پيشه ورانه سفر' },
    subtitle: {
      en: 'A visual showcase of dedication to healthcare excellence',
      ur: 'صحت کی دیکھ بھال میں بہترین کارکردگی کے لیے وقف کا بصری نمائش',
      sd: 'صحت جي سار سنڀال ۾ شاندار ڪارڪردگي لاءِ وقف جو بصري نمائش'
    }
  },

  // Contact Section
  contact: {
    badge: { en: 'Get in Touch', ur: 'رابطہ کریں', sd: 'رابطي ۾ رهو' },
    title: { en: 'Contact Me', ur: 'مجھ سے رابطہ کریں', sd: 'مون سان رابطو ڪريو' },
    subtitle: {
      en: 'Available for healthcare opportunities and consultations',
      ur: 'صحت کی دیکھ بھال کے مواقع اور مشاورت کے لیے دستیاب',
      sd: 'صحت جي سار سنڀال جي موقعن ۽ مشاورت لاءِ دستياب'
    },
    form: {
      name: { en: 'Name', ur: 'نام', sd: 'نالو' },
      email: { en: 'Email', ur: 'ای میل', sd: 'اي ميل' },
      message: { en: 'Message', ur: 'پیغام', sd: 'پيغام' },
      send: { en: 'Send Message', ur: 'پیغام بھیجیں', sd: 'پيغام موڪليو' }
    },
    info: {
      email: { en: 'Email', ur: 'ای میل', sd: 'اي ميل' },
      phone: { en: 'Phone', ur: 'فون', sd: 'فون' },
      address: { en: 'Address', ur: 'پتہ', sd: 'پتو' }
    }
  },

  // Footer
  footer: {
    description: {
      en: 'Dedicated healthcare professional with 8+ years of experience in pediatric care, NICU, ICU, and emergency nursing.',
      ur: 'بچوں کی دیکھ بھال، این آئی سی یو، آئی سی یو اور ایمرجنسی نرسنگ میں 8+ سال کے تجربے کے ساتھ وقف صحت کی دیکھ بھال کے پیشہ ور۔',
      sd: 'ٻارن جي سنڀال، NICU، ICU ۽ ايمرجنسي نرسنگ ۾ 8+ سالن جي تجربي سان وقف صحت جي سار سنڀال جو پيشه ور.'
    },
    quickLinks: { en: 'Quick Links', ur: 'فوری لنکس', sd: 'جلدي لنڪس' },
    followUs: { en: 'Follow Me', ur: 'مجھے فالو کریں', sd: 'منهنجي پيروي ڪريو' },
    copyright: {
      en: '© 2024 Mehfooz Ali. All rights reserved.',
      ur: '© 2024 محفوظ علی۔ تمام حقوق محفوظ ہیں۔',
      sd: '© 2024 محفوظ علي. سڀ حق محفوظ.'
    }
  }
};

export function getTranslation(obj: any, lang: Language): string {
  return obj?.[lang] || obj?.en || '';
}
