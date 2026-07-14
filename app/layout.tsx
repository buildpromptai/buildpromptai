import "./globals.css";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "BuildPrompt AI",
  description: "AI Prompt Library",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
        >
          {children}

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 2000,
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}