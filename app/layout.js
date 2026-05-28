import './globals.css';

export const metadata = {
  title: 'CeylonFest - Sri Lanka\'s Premier Event Platform',
  description: 'Discover and register for the best events across Sri Lanka. Cultural festivals, tech summits, sports, music, and more - all in one place.',
  keywords: 'Sri Lanka events, event registration, Kandy Perahera, Vesak, Colombo events, Sri Lanka festivals, CeylonFest',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'CeylonFest',
    description: 'Sri Lanka\'s Premier Event Registration Platform',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.0.8/css/line.css" />
        <link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.0.8/css/solid.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
