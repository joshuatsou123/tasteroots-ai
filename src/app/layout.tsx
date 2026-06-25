import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../styles/globals.css';
import { CartProvider } from '@/lib/context/CartContext';
import { ProductProvider } from '@/lib/context/ProductContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TasteRoots AI — Discover Traditional Food',
  description:
    'TasteRoots AI helps traditional food brands tell their story, recommend recipes, and sell directly to modern customers.',
  keywords: [
    'traditional food',
    'Taiwanese food',
    'cultural cuisine',
    'AI food platform',
    'artisan food',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ProductProvider>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </CartProvider>
        </ProductProvider>
      </body>
    </html>
  );
}
