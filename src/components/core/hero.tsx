import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "../ui/card";

const stats = [
  {
    index: "01 / CATALOG",
    value: "45",
    label: "Total Courses",
  },
  {
    index: "02 / MANDATORY",
    value: "90",
    label: "Core Credit Hours",
  },
  {
    index: "03 / ELECTIVES",
    value: "42",
    label: "Elective Credit Hours",
  },
  {
    index: "04 / DEGREE",
    value: "132",
    label: "Total Credit Hours",
    accent: true,
  },
];

function Hero() {
  return (
    <section
      id="overview"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      <div className="lg:col-span-7 flex flex-col justify-center gap-6">
        <p className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground">
          Alexandria National University — Faculty of Computers &amp; Data Science
        </p>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.08]">
          Software Industry &amp; Multimedia
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
          An undergraduate Bachelor of Science program integrating rigorous
          software engineering, computer graphics, and digital media production.
          Students build technical proficiency across programming, interactive
          3D modeling, web systems, and real-time simulation.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button size="lg" asChild>
            <a href="#tracks">View Tracks</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#curriculum">View Course Syllabus</a>
          </Button>
        </div>
      </div>

      <div className="lg:col-span-5 grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <Card key={stat.index} className="justify-between">
            <CardHeader>
              <CardDescription
                className={[
                  "font-mono text-[11px] tracking-[0.14em] uppercase",
                  stat.accent ? "text-destructive" : "",
                ].join(" ")}
              >
                {stat.index}
              </CardDescription>
            </CardHeader>

            <CardContent className="gap-1">
              <div
                className={[
                  "text-4xl font-semibold tracking-tight",
                  stat.accent ? "text-primary" : "text-foreground",
                ].join(" ")}
              >
                {stat.value}
              </div>
              <CardDescription className="text-xs">
                {stat.label}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default Hero;
