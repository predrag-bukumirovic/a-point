import type { ReactNode } from "react";
import { dictionary } from "@/content";
import { getProjects, projectHref } from "@/content/projects";
import { getServices, serviceHref } from "@/content/services";
import Footer from "./Footer";
import Header from "./Header";
import SmoothScroll from "./SmoothScroll";
import WhatsAppButton from "./WhatsAppButton";

export default function SiteFrame({
  header = "overlay",
  children,
}: {
  header?: "overlay" | "solid";
  children: ReactNode;
}) {
  const { nav, ui } = dictionary;
  const projects = getProjects().map((p) => ({
    href: projectHref(p.slug),
    title: p.title,
    image: p.cover.src,
  }));
  const services = getServices().map((s) => ({
    href: serviceHref(s.slug),
    title: s.title,
    image: s.image.src,
  }));

  return (
    <>
      <SmoothScroll />
      <Header
        nav={nav}
        labels={{
          allProjects: ui.allProjects,
          allServices: ui.allServices,
          instagram: ui.instagram,
          email: ui.email,
          call: ui.call,
        }}
        projects={projects}
        services={services}
        variant={header}
      />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
