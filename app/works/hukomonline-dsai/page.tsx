import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study-page";
import { site } from "@/components/site-config";
import { getProject } from "@/components/works-data";
import "./case-study.css";

const project = getProject("hukomonline-dsai");

export const metadata: Metadata = {
  title: `${project.caseStudy?.title} — ${site.name}`,
  description:
    "Hukumonline DSAI case study — restructuring a Design System with Design Tokens so AI can interpret, apply, and generate interfaces that follow it.",
};

export default function DsaiCaseStudyPage() {
  return <CaseStudyPage slug="hukomonline-dsai" />;
}