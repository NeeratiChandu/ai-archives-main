import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// export const metadata: Metadata = {
//   title: 'AI Archives',
//   description: 'AI Archives',
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang='en'>
//       <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
//     </html>
//   );
// }

export const metadata: Metadata = {
  title: 'AI Archives - Share and Cite AI Conversations',
  description: 'Your reliable tool for citing Generative AI conversations. Easily save discussions with Gemini, ChatGPT, Meta, and Claude into a URL.',
  keywords: 'AI, ChatGPT, conversations, citations, archives',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-100 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
