import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// OLD WEBSITE COMPONENTS COMMENTED
// import Hero from "@/components/home/Hero";
// import FeatureSection from "@/components/home/FeatureSection";
// import ExpertiseSection from "@/components/home/ExpertiseSection";
// import DivisionsSection from "@/components/home/DivisionsSection";
// import AchievementsSection from "@/components/home/AchievementsSection";
// import ReviewSection from "@/components/home/ReviewSection";
// import AboutImageSlider from "@/components/home/AboutImageSlider";

///////////////////////
// PUSHAAN COMPONENTS
///////////////////////

import { HeroSection } from "@/components/home/hero-section";
import { FeaturesBar } from "@/components/home/features-bar";
import { CategorySection } from "@/components/home/category-section";
import { TestimonialSection } from "@/components/home/testimonial-section";
import { EnvironmentalSection } from "@/components/home/environmental-section";

export default function Home() {
return (
<main className="relative min-h-screen bg-white">

<Header />

<HeroSection />

<FeaturesBar />

<CategorySection />

<TestimonialSection />

<EnvironmentalSection />

<Footer />

</main>
);
}