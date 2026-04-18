import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import ProblemSolution from "@/components/ProblemSolution";
import Testimonials from "@/components/Testimonials";
import Offer from "@/components/Offer";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

/**
 * Landing Page - Kit de Limpeza de Ouvido em Silicone
 * 
 * Design Philosophy: Clean, Modern, Persuasive
 * - Color Palette: Green (primary - trust/health), Cyan (accent - energy), White/Light Gray (clean)
 * - Typography: Poppins for headlines (bold, friendly), Inter for body (readable)
 * - Spacing: Generous whitespace for breathing room and premium feel
 * - Shadows: Subtle depth for modern, professional appearance
 * - Animations: Smooth transitions and entrance animations for engagement
 * 
 * Conversion Focus:
 * - Clear value proposition in hero section
 * - Multiple CTAs (WhatsApp primary, checkout secondary)
 * - Social proof through testimonials and stats
 * - Urgency through limited-time offer
 * - Trust signals throughout (guarantee, certifications, support)
 * - Floating WhatsApp button for easy contact
 */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section - First Impression & Main CTA */}
        <Hero />

        {/* Benefits Section - Value Proposition */}
        <Benefits />

        {/* Problem vs Solution - Address Objections */}
        <ProblemSolution />

        {/* Testimonials - Social Proof */}
        <Testimonials />

        {/* Special Offer - Create Urgency */}
        <Offer />

        {/* FAQ - Remove Objections */}
        <FAQ />
      </main>

      {/* Footer - Trust & Contact */}
      <Footer />
    </div>
  );
}
