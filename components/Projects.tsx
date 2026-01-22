import ProjectComponent from "./ui/ProjectComponent";

function Projects() {
  return (
    <div
      id="project"
      className="pt-40 w-full px-20 flex flex-col items-center justify-center gap-40"
    >
      <div className="flex flex-col items-center justify-center gap-4">
        <h2 className="font-serif text-5xl">Selected Work</h2>
        <p className="font-sans text-md text-center text-black">
          A curated set of container homes, studios, and commercial <br />{" "}
          projects designed with a focus on modularity, climate response, <br />
          and build feasibility across Indian conditions.
        </p>
      </div>
      <ProjectComponent />
      <ProjectComponent />
      <ProjectComponent />
    </div>
  );
}

export default Projects;
