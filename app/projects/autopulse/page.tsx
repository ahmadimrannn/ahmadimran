import { notFound } from "next/navigation";
import ProjectPageTemplate from "../ProjectPageTemplate";
import { getProjectBySlug } from "@/content/projects";

export default function AutoPulsePage() {
  const project = getProjectBySlug("autopulse");
  if (!project) notFound();
  return <ProjectPageTemplate project={project} />;
}
