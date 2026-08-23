import { ArtifactDownloads } from "./components/ArtifactDownloads";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { ExperienceEvidence } from "./components/ExperienceEvidence";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { MissionControl } from "./components/MissionControl";
import { Navbar } from "./components/Navbar";
import { PipelineFlow } from "./components/PipelineFlow";
import { ProjectRepos } from "./components/ProjectRepos";
import { SkillGrid } from "./components/SkillGrid";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ArtifactDownloads />
        <MissionControl />
        <PipelineFlow />
        <ExperienceEvidence />
        <SkillGrid />
        <ProjectRepos />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
