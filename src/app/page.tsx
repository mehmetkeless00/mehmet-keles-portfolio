import { About, Skills } from "@/components/home/about";
import { AdditionalWork } from "@/components/home/additional-work";
import { Education } from "@/components/home/education";
import { Experience } from "@/components/home/experience";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { Contact } from "@/components/layout/contact";
import { SectionSpy } from "@/components/layout/section-spy";
import { jsonLdString, personJsonLd, websiteJsonLd } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString([personJsonLd(), websiteJsonLd()]) }}
      />
      <SectionSpy />
      <Hero />
      <FeaturedProjects />
      <AdditionalWork />
      <Experience />
      <Education />
      <Skills />
      <About />
      <Contact number="07" />
    </>
  );
}
