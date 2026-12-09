import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study-page";
import { site } from "@/components/site-config";
import { getProject } from "@/components/works-data";
import "./case-study.css";

const project = getProject("cazbox-supply-management");

export const metadata: Metadata = {
  title: `${project.caseStudy?.title} — ${site.name}`,
  description:
    "Cazbox Supply Management case study — designing a connected operational workflow for merchants, operations teams, and reviewers.",
};

export default function CazboxCaseStudyPage() {
  return <CaseStudyPage slug="cazbox-supply-management" />;
}