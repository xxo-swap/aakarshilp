import Image from "next/image";
import Button from "./ui/Button";

function Cta() {
  return (
    <div className="w-full h-[100vh] flex justify-between items-center px-20 ">
      <div className="flex flex-col items-start gap-2">
        <h2 className="font-serif text-4xl">
          Currently Accepting Freelance Projects
        </h2>
        <p className="font-sans text-md text-black">
          If you’re planning a container home, studio, or commercial space and
          <br /> need end-to-end architectural support—from concept design to
          interior, <br /> exterior, and material estimation—you can connect
          with me directly.
        </p>
        <Button text="Schedule a Google Meet" target="/contact" />
      </div>
      <div className="relative w-[40%] h-[50%]">
        <Image
          src="/profile.jpg"
          alt="Cta Image"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
}

export default Cta;
