import { notFound } from "next/navigation";
import ProjectPageTemplate from "../ProjectPageTemplate";
import { getProjectBySlug } from "@/content/projects";

export default function LumenPage() {
  const project = getProjectBySlug("lumen");
  if (!project) notFound();
  return <ProjectPageTemplate project={project} />;
}
