import prisma from "@/lib/prisma";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import HeroSection from "@/components/sections/HeroSection";
import MarketAnalysisSection from "@/components/sections/MarketAnalysisSection";
import CategorySection from "@/components/sections/CategorySection";
import FeaturedCoursesSection from "@/components/sections/FeaturedCoursesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import StatsBannerSection from "@/components/sections/StatsBannerSection";
import NewsletterSection from "@/components/sections/NewsletterSection";

export const revalidate = 3600;

export default async function HomePage() {
  const [featuredCourses, featuredTestimonials] = await Promise.all([
    prisma.course.findMany({
      where: { featured: true, published: true },
      include: { category: true },
      take: 6,
      orderBy: { createdAt: "desc" },
    }),
    prisma.testimonial.findMany({
      where: { featured: true },
      take: 6,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      <main>
        <HeroSection />
        <MarketAnalysisSection />
        <CategorySection />
        <FeaturedCoursesSection courses={featuredCourses} />
        <HowItWorksSection />
        <TestimonialsSection testimonials={featuredTestimonials} />
        <StatsBannerSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
