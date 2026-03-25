// pages/_app.tsx
import type { AppProps } from "next/app";
import ReduxProvider from "@/redux/provider";
import "@/app/globals.css"; // eller din normale globale css-fil
import NavBar from "@/navigation/NavBar";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ReduxProvider>
        <NavBar />
      <Component {...pageProps} />
    </ReduxProvider>
  );
}