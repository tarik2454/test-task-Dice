import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "@/styles/globals.css";
import MUIThemeProvider from "@/providers/MUIThemeProvider";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Dice Game",
  description: "Simple Dice Game application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={roboto.variable}>
        <AppRouterCacheProvider options={{ key: "css" }}>
          <MUIThemeProvider>{children}</MUIThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
