import './globals.css';

export const metadata = { title: 'Event Studio', description: 'Discover and create memorable events.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
