import { Hero } from "@/components/Hero";
import { TreatmentsGrid } from "@/components/TreatmentsGrid";
import { DoctorSection } from "@/components/DoctorSection";
import { ClinicGallery } from "@/components/ClinicGallery";
import { ReviewsSection } from "@/components/ReviewsSection";
import { BlogPreview } from "@/components/BlogPreview";
import { FaqSection } from "@/components/FaqSection";
import { LocationSection } from "@/components/LocationSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TreatmentsGrid />
      <DoctorSection />
      <ClinicGallery />
      <ReviewsSection />
      <BlogPreview />
      <FaqSection />
      <LocationSection />
    </>
  );
}
