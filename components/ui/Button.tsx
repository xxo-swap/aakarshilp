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
      className="inline-flex px-4 py-2 border border-black font-link text-sm"
    >
      {text}
    </button>
  );
}
