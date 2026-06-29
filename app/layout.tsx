import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mehfooz Ali - Staff Nurse & Pediatric Technician',
  description: 'Professional healthcare portfolio of Mehfooz Ali - 8+ years experience as Staff Nurse and Pediatric Technician specializing in NICU, ICU, Emergency Care, and Pediatric Nursing.',
  keywords: 'Mehfooz Ali, Staff Nurse, Pediatric Technician, NICU, ICU, Emergency Nursing, Healthcare Professional, Karachi Nurse, Pediatric Care',
  authors: [{ name: 'Mehfooz Ali' }],
  openGraph: {
    title: 'Mehfooz Ali - Staff Nurse & Pediatric Technician',
    description: 'Professional healthcare portfolio showcasing 8+ years of experience in pediatric care, NICU, ICU, and emergency nursing.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mehfooz Ali - Staff Nurse & Pediatric Technician',
    description: 'Professional healthcare portfolio showcasing 8+ years of experience in pediatric care, NICU, ICU, and emergency nursing.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#e84c64',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
