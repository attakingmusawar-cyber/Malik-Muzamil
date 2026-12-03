import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Muzamil Mudassar | Amazon Campaign Manager & HR Executive',
  description:
    'Personal portfolio of Muzamil Mudassar, Amazon Campaign Manager and HR Executive specializing in PPC optimization, e-commerce growth, and HR operations.',
  keywords: [
    'Muzamil Mudassar',
    'Amazon Campaign Manager',
    'Amazon PPC',
    'Sponsored Products',
    'HR Executive',
    'HR Operations',
    'E-commerce Portfolio',
  ],
  openGraph: {
    title: 'Muzamil Mudassar | Amazon Campaign Manager & HR Executive',
    description:
      'Personal portfolio of Muzamil Mudassar, Amazon Campaign Manager and HR Executive specializing in PPC optimization, e-commerce growth, and HR operations.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muzamil Mudassar | Amazon Campaign Manager & HR Executive',
    description:
      'Personal portfolio of Muzamil Mudassar, Amazon Campaign Manager and HR Executive specializing in PPC optimization, e-commerce growth, and HR operations.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
      <body
        className="bg-[#070510] text-white font-sans antialiased selection:bg-[#8B3DFF]/40 selection:text-white overflow-x-hidden"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
