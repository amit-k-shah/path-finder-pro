import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { QuickStartForm } from "./components/QuickStartForm";
import { AssessmentsSection } from "./components/AssessmentsSection";
import { GuidanceSection } from "./components/GuidanceSection";
import { ExamCounsellingSection } from "./components/ExamCounsellingSection";
import { SchemesSection } from "./components/SchemesSection";
import { StudyAbroadSection } from "./components/StudyAbroadSection";
import { MiniSkillsSection } from "./components/MiniSkillsSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <QuickStartForm />
        <AssessmentsSection />
        <GuidanceSection />
        <ExamCounsellingSection />
        <SchemesSection />
        <StudyAbroadSection />
        <MiniSkillsSection />
        <PortfolioSection />
      </main>
      <Footer />
    </div>
  );
}