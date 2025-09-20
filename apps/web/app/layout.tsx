import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Roovela | Homes without borders.',
  description:
    'Explore properties across Europe with Roovela. Map-first discovery, powerful filters, and seamless collaboration.',
  icons: [{ rel: 'icon', url: '/favicon.ico' }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-[#F6F6F6]">
      <body className={`${inter.variable} min-h-screen bg-[#F6F6F6] font-sans text-[#0B0B0B]`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
