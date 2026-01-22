import Image from "next/image";

function ProjectComponent() {
  return (
    <div className="flex flex-col gap-2 items-center justify-between">
      <div className="relative w-full h-[100vh] mb-4">
        <Image
          src="/hero.jpg"
          alt="Project Image"
        className="object-cover"
         fill={true}
        ></Image>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <h3 className="font-serif text-2xl">Project Title</h3>
          <h3 className="font-serif text-2xl">Project Status</h3>
        </div>
        <div>
          <p className="font-sans text-center">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
            cumque recusandae quidem quisquam, impedit temporibus iure nulla
            sint maxime corrupti distinctio ea aliquid eum sapiente
            exercitationem culpa neque inventore atque?
          </p>
        </div>
      </div>
    </div>
  );
}
export default ProjectComponent;
