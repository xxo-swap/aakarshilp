import Image from "next/image";
import Link from "next/link";

function Header() {
  return (
    <header className="w-[100wv] px-20 min-h-[80px] flex items-center justify-between">
        <nav>
            <p className="font-link">Projects</p>
        </nav>
        <Link href="/">
        <div className="">
          <Image src="/logo.png" alt="Logo" width={120} height={100} />
        </div>
        </Link>
        <nav>
            <p className="font-link">Contact</p>
        </nav>
    </header>
  );
}

export default Header;