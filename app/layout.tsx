import './globals.css';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import { cn } from '@/lib/utils';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata = {
  title: 'Tableau de Katia | Luxury Hair Salon',
  description: 'Experience luxury hair care at its finest at Tableau de Katia.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={cn(
          cormorant.variable,
          montserrat.variable,
          'font-sans bg-black'
        )}
      >
        {children}
        <footer className="bg-black p-4 text-center text-white">
          <a className="text-sm underline" href="mailto:support@jot.rocks?subject=%5BBooking%20v2%5D%20App%20support">Booking app support</a>
        </footer>
      </body>
    </html>
  );
}