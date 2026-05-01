import { Navbar } from "@/widgets/landing/ui/navbar";
import { Hero } from "@/widgets/landing/ui/hero";
import { DashboardPreview } from "@/widgets/landing/ui/dashboard-preview";
import { Brands } from "@/widgets/landing/ui/brands";
import { Templates } from "@/widgets/landing/ui/templates";
import { Ecosystem } from "@/widgets/landing/ui/ecosystem";
import { CTASection } from "@/widgets/landing/ui/cta-section";
import { ComponentsSection } from "@/widgets/landing/ui/component-section";
import { ThemeSection } from "@/widgets/landing/ui/theme-section";
import { NumbersSection } from "@/widgets/landing/ui/numbers-section";
import { Community } from "@/widgets/landing/ui/community";
import { Footer } from "@/widgets/landing/ui/footer";
import { Copyright } from "@/widgets/landing/ui/copyright";
export default function Home() {
  return (
    <main className="font-dm">
      <Navbar />
      <Hero />
      <DashboardPreview />
      <Brands />
      <Templates />
      <Ecosystem />
      <CTASection />
      <ComponentsSection />
      <ThemeSection />
      <NumbersSection />
      
      {/* <StatBadge /> */}
      <Community />
      <Footer />
      <Copyright />
    </main>
  );
}
