import { JsonLd } from "@/components/json-ld";
import { AUTHOR_ID, pageMetadata, SITE_NAME } from "@/config/metadata";
import { getSiteUrlString } from "@/config/site-url";
import { AboutSection } from "@/features/about";
import { ContactFooterSection } from "@/features/contact";
import { HeroSection } from "@/features/hero";
import { SelectedWorksSection } from "@/features/works-preview";
import { SkillsSection } from "@/features/skills";
import { SKILL_CATALOG } from "@/features/skills/data";

const description =
  "Andreas is a frontend developer in Aarhus, Denmark, building data-heavy interfaces with React, Next.js and TypeScript: dashboards, integrations and workflows.";

export const metadata = pageMetadata({
  title: "Frontend Developer in Aarhus",
  description,
  path: "/",
});

const siteUrl = getSiteUrlString();

const jsonLd = {
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: SITE_NAME,
      alternateName: "Andreas Busk",
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      url: siteUrl,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": AUTHOR_ID,
        name: SITE_NAME,
        alternateName: "Andreas Busk",
        url: siteUrl,
        jobTitle: "Frontend Developer",
        description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Aarhus",
          addressCountry: "DK",
        },
        knowsAbout: SKILL_CATALOG.flatMap((row) =>
          row.skills.map((skill) => skill.name),
        ),
        sameAs: [
          "https://linkedin.com/in/andreas-busk-mikkelsen",
          "https://github.com/andreasbbusk",
        ],
      },
    },
  ],
};

export default function HomePage() {
  return (
    <div
      id="top"
      className="pt-[84px] text-[#09090a] [font-family:var(--font-dm-sans)]"
    >
      <JsonLd data={jsonLd} />
      <HeroSection />
      <SelectedWorksSection />
      <AboutSection />
      <SkillsSection />
      <ContactFooterSection />
    </div>
  );
}
