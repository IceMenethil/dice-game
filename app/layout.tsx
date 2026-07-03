import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import ThemeRegistry from './theme';
import './globals.css';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--my-font-family',
});

export const metadata: Metadata = {
  title: 'Dice Game',
  description: 'Dice Game',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${roboto.variable}`}>
      <link rel='icon' href='/dice-game-icon.svg' sizes='any' />
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
