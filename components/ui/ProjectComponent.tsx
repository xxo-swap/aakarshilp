import Image from "next/image";

function ProjectComponent() {
  return (
    <div className="flex flex-col gap-2 sm:gap-4 items-center justify-between">
      <div className="relative w-full h-[240px] sm:h-[320px] lg:w-[100%] lg:h-[400px]">
        <Image
          src="/hero.jpg"
          alt="Project Image"
        className="object-cover"
         fill={true}
        ></Image>
      </div>
      <div className="flex flex-col gap-1 sm:gap-2">
        <div className="h3font flex justify-between">
          <h3 className="">Project Title</h3>
          <h3 className="">Project Status</h3>
        </div>
        <div>
          <p className="descriptionfont text-justify">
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
