import Image from "next/image";
import Link from "next/link";

function Footer() {
  return (
    <div className=" w-full border-t border-black flex flex-col items-center justify-start pt-8 gap-8  ">
      <div className="px-40 flex items-center justify-between gap-10 w-full">
        <div className="flex flex-col gap-4 justify-evenly h-full">
          
            <p className="font-link text-sm">
              
              +91 8601 37 0766 <br />ritikarma881@gmail.com <br />
              Container Architecture & Interior Design

            </p>
            <Image src="/logo.png" alt="Logo" width={100} height={100} />

          
          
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
      </div>
      <div className="w-full flex items-center justify-center py-8 border-t border-black">
            <p className="font-sans text-xs">
              © 2024 Aakarshilp. All rights reserved.
            </p>
          </div>
    </div>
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
      <h3 className="font-serif text-2xl">{heading}</h3>
      {links.map((link, index) => (
        <Link key={index} href={"/" + link}>
          <p className="font-link text-sm">{link}</p>
        </Link>
      ))}
    </div>
  );
}

function FooterLinks({ links, heading }: FooterLinksProps) {
  return (
    <div className="flex flex-col gap-2 ">
      <h3 className="font-serif text-2xl">{heading}</h3>
      {links.map((link, index) => (
        <p key={index} className="font-link text-sm">
          {link}
        </p>
      ))}
    </div>
  );
}

export { QuickLinks, FooterLinks };
