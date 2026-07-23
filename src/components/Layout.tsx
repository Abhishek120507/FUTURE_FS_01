import { ThemeProvider } from "../context/ThemeContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CursorGlow from "./ui/CursorGlow";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col relative">
        <CursorGlow />
        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
