import Image from "next/image";
import Button from "./ui/Button";

export default function Hero() {


  return (
    <main className="h-[100vh] px-20 flex items-center justify-between">
      <section className="flex items-center justify-between">
        <div className="w-200 flex flex-col items-start justify-center gap-2">
          <h1 className="text-5xl font-serif font-bold leading-tight">
            Container Architecture.
            <br />
            Designed for Modern Living.
          </h1>
          <p className="font-sans text-black text-md">
            I’m Ritika, an architect with 3 years of experience designing
            modular, climate-responsive <br /> container homes and commercial
            spaces for Indian conditions.
          </p>
          <Button text="Explore Projects" target="#project"/>
        </div>
        <div
          className="
    relative group
    w-[30vw] h-[60vh]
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
      border border-black
      -z-10
      transition-all duration-300
      group-hover:bg-primary
      group-active:translate-x-0 group-active:translate-y-0
    "
          />
        </div>
      </section>
    </main>
  );
}
