import Image from "next/image";
import Link from "next/link";

function Footer() {
  return (
   <footer className="w-full">
        <div className="mx-auto max-w-7xl spadding vpadding flex flex-col items-start  justify-between gap-10 w-full">
        <div className="flex flex-col gap-4 justify-evenly h-full">
          <Image  src="/logo.png" alt="Logo" width={100} height={100} />
          <div className="pfont">
            <p>
              +91 8601 37 0766</p>
            <p>ritikarma881@gmail.com</p> 
            <p>Container Architecture & Interior Design</p>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8 h-full">
          <QuickLinks heading="Quick Links" links={["Projects", "Contact"]} />
          <FooterLinks
            heading="Services"
            links={[
              "Container Homes",
              " Container Studios",
              "Commercial  Containers",
              "Interior & Exterior Design",
              " Material Estimation",
            ]}
          />
        </div>
      <div className="w-full flex items-center justify-center py-8 border-t border-black">
        <p className="pfont text-center">
          © 2024 Aakarshilp. All rights reserved.
        </p>
      </div>
      </div>
   </footer>
  );
}

export default Footer;

interface QuickLinksProps {
  links: string[];
  heading: string;
}

interface FooterLinksProps {
  links: string[];
  heading: string;
}

function QuickLinks({ links, heading }: QuickLinksProps) {
  return (
    <div className="flex flex-col gap-2 ">
      <h3 className="h3font">{heading}</h3>
      {links.map((link, index) => (
        <Link key={index} href={"/" + link}>
          <p className="pfont">{link}</p>
        </Link>
      ))}
    </div>
  );
}

function FooterLinks({ links, heading }: FooterLinksProps) {
  return (
    <div className="flex flex-col gap-2 ">
      <h3 className="h3font">{heading}</h3>
      {links.map((link, index) => (
        <p key={index} className="pfont">
          {link}
        </p>
      ))}
    </div>
  );
}

export { QuickLinks, FooterLinks };
