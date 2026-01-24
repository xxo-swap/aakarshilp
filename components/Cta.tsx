import Image from "next/image";
import Button from "./ui/Button";

function Cta() {
  return (
    <section className="w-full">
      <div className="vpadding spadding max-w-7xl mx-auto flex flex-col lg:flex-row item-center justify-between gap-10">
        <div className="order-1 lg:order-2  relative w-full h-[240px] sm:h-[320px] lg:w-[40%] lg:h-[360px]">
          <Image
            src="/profile.jpg"
            alt="Cta Image"
            fill
            className="object-cover rounded-md"
          />
        </div>
        <div className="order-2 sm:order-1 flex flex-col items-start gap-2">
          <h2 className="h2font">
            Currently Accepting Freelance Projects
          </h2>
          <p className="pfont text-black max-w-[80ch] leading-relaxed">
            If you’re planning a container home, studio, or commercial space and
            need end-to-end architectural support—from concept design to
            interior, exterior, and material estimation—you can connect with me
            directly.
          </p>
          <Button text="Schedule a Google Meet" target="/contact" />
        </div>
        
      </div>
    </section>
  );
}

export default Cta;
