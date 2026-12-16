import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Featured } from "@/components/Featured";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { isLocale } from "@/lib/locales";
import { jsonLdScript, profileJsonLd } from "@/lib/structuredData";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return (
    // #site is made inert while a dialog (search, case study) is open.
    <div id="site">
      {isLocale(lang) && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(profileJsonLd(lang)) }} />
      )}
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Featured />
        <Experience />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
