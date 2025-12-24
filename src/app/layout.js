/**
 * Root Layout
 * Main layout component that wraps all pages
 * Includes metadata, fonts, and AuthContext provider
 */

import { Inter } from 'next/font/google';
import './globals.css';
import { AuthContextProvider } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Care.xyz - Trusted Baby Sitting & Elderly Care Services',
  description: 'Book trusted baby sitting, elderly care, and sick patient care services. Making caregiving easy, secure, and accessible.',
  keywords: 'baby sitting, elderly care, patient care, caregiver, care services',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthContextProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </AuthContextProvider>
      </body>
    </html>
  );
}

