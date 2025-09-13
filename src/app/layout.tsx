import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Rocket, Cog } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: 'SMART INFOCAMPUS',
  description: 'Your smart campus assistant',
};

const AnimatedIcon = ({ icon: Icon, className, animation }: { icon: React.ElementType, className?: string, animation: string }) => (
  <Icon className={cn("absolute text-primary/10 -z-10", className)} style={{ animation }} />
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="fixed inset-0 overflow-hidden -z-10">
              <AnimatedIcon icon={Rocket} className="w-16 h-16 top-[10%]" animation="fly-by-1 20s linear infinite" />
              <AnimatedIcon icon={Cog} className="w-12 h-12 top-[20%]" animation="fly-by-2 25s linear infinite" />
              <AnimatedIcon icon={Rocket} className="w-8 h-8 top-[50%]" animation="fly-by-3 15s linear infinite" />
              <AnimatedIcon icon={Cog} className="w-24 h-24 top-[70%]" animation="fly-by-1 30s linear infinite" />
              <AnimatedIcon icon={Rocket} className="w-10 h-10 top-[90%]" animation="fly-by-2 18s linear infinite" />
          </div>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
