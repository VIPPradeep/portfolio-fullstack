import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "../components/Nav";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Experience } from "../components/Experience";
import { FeaturedProject } from "../components/FeaturedProject";
import { Stack } from "../components/Stack";
import { Systems, EarlierExperiments } from "../components/Systems";
import { Education } from "../components/Education";
import { Contact, Footer } from "../components/Contact";

const TITLE = "Pradeep V — Full Stack Developer | Real-time & API-driven systems";
const DESCRIPTION =
  "Pradeep V is a Full Stack Developer building real-time, API-driven applications, messaging systems, integrations and automation platforms with Next.js, TypeScript, Python, Flask and PostgreSQL.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Pradeep V",
          jobTitle: "Full Stack Developer",
          email: "mailto:pradeep205.com@gmail.com",
          telephone: "+91-93441 72966",
          url: "https://portfolio-fullstack-git-main-vippradeeps-projects.vercel.app/",
          sameAs: ["https://www.linkedin.com/in/mr-v-pradeep"],
          worksFor: {
            "@type": "Organization",
            name: "Softclinch Consulting Services Pvt Ltd",
          },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Bharath Institute of Higher Education and Research",
          },
          knowsAbout: [
            "Next.js",
            "React",
            "TypeScript",
            "Python",
            "Flask",
            "PostgreSQL",
            "REST APIs",
            "Webhooks",
            "WebSockets",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <FeaturedProject />
        <Stack />
        <Systems />
        <EarlierExperiments />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
