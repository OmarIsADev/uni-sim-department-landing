import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";

const links = [
  {
    title: "Overview",
    href: "#overview",
  },
  {
    title: "3D Lab",
    href: "#3dmodel",
  },
  {
    title: "Curriculum",
    href: "#curriculum",
  },
  {
    title: "Tracks",
    href: "#tracks",
  },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="top-0 sticky bg-background z-100 px-4 sm:px-6 py-3 border-b">
      <div className="flex justify-between max-w-7xl mx-auto items-center">
        <div className="flex gap-2 items-center">
          <h2 className="text-base whitespace-nowrap">ANU / SIM</h2>
          <div className="hidden sm:block h-6 w-0.5 bg-foreground/10" />
          <h3 className="hidden sm:block text-sm text-muted-foreground">
            Software Industry &amp; Multimedia
          </h3>
        </div>

        <nav className="hidden md:block">
          <ul className="flex gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <Button variant="link" asChild>
                  <a href={link.href}>{link.title}</a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border mt-3 pt-2">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  asChild
                >
                  <a href={link.href} onClick={() => setOpen(false)}>
                    {link.title}
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
