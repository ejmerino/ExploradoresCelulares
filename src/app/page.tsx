import { Hero } from "@/components/landing/hero";
import { InfoSection } from "@/components/landing/info-section";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <InfoSection />
    </div>
  );
}
