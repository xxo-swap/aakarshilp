// components/ui/Button.tsx
"use client";

type ButtonProps = {
  text: string;
  target: string;
};

export default function Button({ text, target }: ButtonProps) {
  const handleClick = () => {
    (window as Window & { lenis?: { scrollTo: (target: string) => void } }).lenis?.scrollTo(target);
  };


  return (
    <button
      onClick={handleClick}
      className="bfont bpadding inline-flex  border text-black border-black"
    >
      {text}
    </button>
  );
}
