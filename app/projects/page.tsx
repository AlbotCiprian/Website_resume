import { ProjectsGrid } from "@/components/ProjectsGrid";
import { Section } from "@/components/Section";
import { projects } from "@/content/projects";
import { getServerDictionary } from "@/lib/i18n-server";
import { buildMetadata, projectsJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Projects",
  description:
    "Case studies by Albot Ciprian: Corporate Man CRM (.NET, React), Xel AI Core, Instastore.md, Registrul Fermierului, MegHome, Claroche and more — APIs, data models, interfaces and integrations.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const dictionary = await getServerDictionary();
  const projectsSchema = projectsJsonLd(projects);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectsSchema),
        }}
      />

      <Section
        commandIndex="04"
        command="project_archive/"
        eyebrow={dictionary.projectsPage.eyebrow}
        title={dictionary.projectsPage.title}
        description={dictionary.projectsPage.description}
        className="pt-16"
      >
        <ProjectsGrid entries={projects} />
      </Section>
    </>
  );
}
