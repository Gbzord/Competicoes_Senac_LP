import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ChatWidget from './_components/chat/ChatWidget';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: "Competições Senac",
  description: "Plataforma que fala sobre as ocupações das competições senac.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={inter.className}>
        {/* <Navbar /> */}
        <section className='min-h-screen '>
        <ChatWidget />
        {children}
        </section>
        {/* <Footer /> */}
      </body>
    </html>
  );
}