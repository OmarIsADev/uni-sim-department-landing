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
  return (
    <header className="top-0 sticky bg-background z-100 p-4  border-b">
      <div className="flex justify-between max-w-7xl mx-auto items-center">
        <div className="flex gap-2 items-center">
          <h2 className="text-base">ANU / SIM</h2>
          <div className="h-6 w-0.5 bg-foreground/10" />
          <h3>Software Industry & Multimedia</h3>
        </div>
        <nav>
          <ul className="flex gap-2">
            {links.map((link) => (
              <li key={link.href.split("#")[0]}>
                <Button variant="link" asChild>
                  <a href={link.href}>{link.title}</a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
