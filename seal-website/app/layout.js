import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ThemeProvider } from '../components/ThemeProvider';
import { preloadSheets, startSheetAutoRefresh } from '../lib/sheets';

export const metadata = {
  title: 'SEAL – IIT Kharagpur',
  description: 'Secured Embedded Architecture Laboratory. Hardware security, cryptographic hardware, side-channel analysis, and PUFs at IIT Kharagpur.',
};

const SHEETS_TO_WARM = [
  'Faculty',
  'People',
  'Papers',
  'Patents',
  'News',
  'Events',
  'Projects',
  'Collaborators',
  'Tools',
];

export default async function RootLayout({ children }) {
  startSheetAutoRefresh(SHEETS_TO_WARM, 30_000);
  await preloadSheets(SHEETS_TO_WARM);

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
