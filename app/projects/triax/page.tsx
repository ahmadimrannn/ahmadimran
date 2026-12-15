import { notFound } from "next/navigation";
import ProjectPageTemplate from "../ProjectPageTemplate";
import { getProjectBySlug } from "@/content/projects";

export default function TriaxPage() {
  const project = getProjectBySlug("triax");
  if (!project) notFound();
  return <ProjectPageTemplate project={project} />;
}
