import ProjectComponent from "./ui/ProjectComponent";

function Projects() {
  return (
    <section id="project" className="w-full">
      <div className="spadding vpadding max-w-7xl mx-auto flex flex-col gap-10 sm:gap-20" >
        <div className=" w-full">
          <h2 className="sheadingfont">Selected Work</h2>
          <p className="descriptionfont text-center leading-relaxed max-w-[50ch] mx-auto">
            A curated set of container homes, studios, and commercial
            projects designed with a focus on modularity, climate response,
            and build feasibility across Indian conditions.
          </p>
        </div>
        <ProjectComponent />
        <ProjectComponent />
        <ProjectComponent />
      </div>
    </section>
  );
}

export default Projects;
