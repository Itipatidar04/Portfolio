import './globals.css';

export const metadata = {
  title: 'Iti Patidar | Full Stack Developer',
  description: 'Personal portfolio of Iti Patidar — Full Stack Developer & MCA student at IIPS, DAVV, passionate about building modern web applications and AI-powered tools.',
  keywords: ['full stack developer', 'web developer', 'react developer', 'javascript', 'node.js', 'portfolio', 'iti patidar'],
  authors: [{ name: 'Iti Patidar' }],
  openGraph: {
    title: 'Iti Patidar | Full Stack Developer',
    description: 'Full Stack Developer passionate about building modern web applications and AI-powered tools.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
