import Image from "next/image";
import Button from "./ui/Button";

export default function Hero() {
  return (
    <section className="w-full">
      <div className=" spadding vpadding max-w-7xl flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-between gap-4 sm:gap-6 mx-auto lg:gap-10">
        <div className="flex flex-col gap-2 items-start">
          <h1 className="pageheadingfont text-left ">
            Container Architecture.
            <br />
            Designed for Modern Living.
          </h1>
          <p className="descriptionfont text-justify max-w-[50ch] lg:max-w-[30ch]">
            I’m Ritika, an architect with 3 years of experience designing
            modular, climate-responsive container homes and commercial spaces
            for Indian conditions.
          </p>
          <Button text="Explore Projects" target="#project" />
        </div>
        <div
          className="
              relative
            group
           w-full h-[240px] sm:h-[320px] lg:w-[40%] lg:h-[360px]
           cursor-pointer
         transition-transform duration-300
         active:translate-x-2 active:translate-y-2
      "
        >
          <Image
            src="/hero.jpg"
            alt="Container Architecture"
            fill
            className="object-cover"
            priority
          />

          <span
            className="
      absolute inset-0
      translate-x-2 translate-y-2
      border border-black bg-primary
      -z-10
      transition-all duration-300
      group-hover:bg-primary
      group-active:translate-x-0 group-active:translate-y-0
    "
          />
        </div>
      </div>
    </section>
  );
}
