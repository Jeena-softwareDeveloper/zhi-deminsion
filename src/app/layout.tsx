import type { Metadata } from 'next';
import { Noto_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppShell } from '@/components/AppShell';

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  fallback: ['Times New Roman', 'Georgia', 'serif'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ZHI DIMENSION | Built with Purpose. Made for Progress.',
  description:
    'ZHI DIMENSION is an independent product manufacturing brand developing practical, reliable products for agriculture, home & residential, and industrial direct orders.',
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  keywords: [
    'ZHI DIMENSION',
    'product manufacturing',
    'direct product orders',
    'agriculture products',
    'home and residential products',
    'industrial products',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${notoSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/images/logo.png" />
      </head>
      <body
        className={`${notoSerif.className} font-sans text-slate-900 bg-white selection:bg-[#0052CC] selection:text-white`}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
