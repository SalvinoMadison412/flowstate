import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";

// Shared by every marketing page.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-site">
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
