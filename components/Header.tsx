import Image from "next/image";
import Link from "next/link";

function Header() {
  return (
    <header className="w-full">
      <div className="spadding pfont mx-auto  max-w-7xl  min-h-[80px] flex items-center justify-between">
        <nav>
          <Link href="/projets"><p className="">Projects</p></Link>
        </nav>
        <Link href="/">
          <div className="">
            <Image src="/logo.png" alt="Logo" width={120} height={20} />
          </div>
        </Link>
        <nav>
          <Link href="/contact">
            <p className="">Contact</p>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
