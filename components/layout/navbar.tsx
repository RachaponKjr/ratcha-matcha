import { cn } from "cn";
import localFont from "next/font/local";
import { Button } from "../ui/button";

const ratchaBrand = localFont({
  src: "../../public/font/SaintAndSocial-MA23P.otf",
  weight: "400",
  style: "normal",
  display: "swap",
});

const Navbar = () => {
  return (
    <nav className="absolute inset-x-0 top-0 z-10">
      <div className="container mx-auto flex items-center justify-between px-4 py-2">
        <div>
          <Button variant="default" size="2xl" className={"text-lg"}>
            Get Started
          </Button>
        </div>
        <h4 className={cn(ratchaBrand.className, "text-4xl text-[#455230]")}>
          Ratcha
        </h4>
        <div>
          <Button variant="default" size="2xl" className={"text-lg"}>
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
