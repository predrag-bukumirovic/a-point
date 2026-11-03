import { dictionary } from "@/content";
import { getFeaturedProjects, projectHref } from "@/content/projects";
import SiteFrame from "@/components/layout/SiteFrame";
import About from "@/components/sections/home/About";
import Contact from "@/components/sections/home/Contact";
import FeaturedProjects from "@/components/sections/home/FeaturedProjects";
import Hero from "@/components/sections/home/Hero";
import InstagramFeed from "@/components/sections/home/InstagramFeed";
import Services from "@/components/sections/home/Services";

export default function HomePage() {
  const { home, ui } = dictionary;
  const featured = getFeaturedProjects().map((p) => ({
    href: projectHref(p.slug),
    place: p.location,
    title: p.title,
    text: p.summary,
    note: p.scope,
    caption: p.caption,
    image: p.cover,
  }));

  return (
    <SiteFrame>
      <Hero />
      <About />
      <FeaturedProjects
        items={featured}
        labels={{
          label: home.featured.label,
          lines: home.featured.lines,
          prev: ui.prevProject,
          next: ui.nextProject,
          view: ui.viewProject,
          all: { label: ui.allProjects, href: "/projects" },
        }}
      />
      <Services />
      <InstagramFeed />
      <Contact />
    </SiteFrame>
  );
}
