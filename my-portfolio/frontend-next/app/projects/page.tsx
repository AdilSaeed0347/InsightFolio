import type { Metadata } from "next";
import FeedbackWidget from "@/components/FeedbackWidget";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectExplorer from "@/components/ProjectExplorer";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "Projects | Adil Saeed",
  description: "Selected AI and software projects by Adil Saeed, filtered by skill.",
};

export default function Projects() {
  return (
    <>
      <Styles files={["global", "work"]} />
      <div className="page-wrapper">
        <Navbar current="/projects" />
        <main className="wk">
          <h1>Projects</h1>
          <p className="wk-lead">Pick a skill to see the work behind it.</p>
          <ProjectExplorer />
          <p><a href="https://github.com/AdilSaeed0347?tab=repositories" target="_blank" rel="noopener">More on GitHub</a></p>
        </main>
        <Footer />
      </div>
      <FeedbackWidget />
    </>
  );
}
