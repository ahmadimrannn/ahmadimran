import { notFound } from "next/navigation";
import ProjectPageTemplate from "../ProjectPageTemplate";
import { getProjectBySlug } from "@/content/projects";

export default function CogniLeadPage() {
  const project = getProjectBySlug("cognilead");
  if (!project) notFound();
  return <ProjectPageTemplate project={project} />;
}
