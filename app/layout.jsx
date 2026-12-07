import './globals.css';

export const metadata = {
  title: 'Astro Rupesh (Ehaan) | Personal Consultations',
  description: 'Explore personal astrology, numerology, matchmaking, Vastu and energy consultations with Astro Rupesh (Ehaan).',
  icons: { icon: '/assets/favicon.svg' },
  openGraph: {
    title: 'Astro Rupesh | Clarity. Healing. Transformation.',
    description: 'Explore personal consultations with Astro Rupesh (Ehaan).',
  },
};

export const viewport = { themeColor: '#092e28' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
