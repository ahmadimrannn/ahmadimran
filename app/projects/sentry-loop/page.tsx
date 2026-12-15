import { notFound } from "next/navigation";
import ProjectPageTemplate from "../ProjectPageTemplate";
import { getProjectBySlug } from "@/content/projects";

export default function SentryLoopPage() {
  const project = getProjectBySlug("sentry-loop");
  if (!project) notFound();
  return <ProjectPageTemplate project={project} />;
}
