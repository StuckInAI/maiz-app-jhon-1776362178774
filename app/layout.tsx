import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Maiz - Discover Restaurants, Order Food, Reserve Tables',
  description: 'Find restaurants, order food online, and reserve tables at the best restaurants near you.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
