import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

const tracks = [
  {
    index: "01 / TRACK",
    title: "Multimedia Systems & 3D Graphics",
    description:
      "Computer graphics pipelines, 3D modeling, rendering, shaders, and real-time visual simulation.",
  },
  {
    index: "02 / TRACK",
    title: "Full-Stack Software Engineering",
    description:
      "Scalable web architectures, backend services, databases, and modern software design patterns.",
  },
  {
    index: "03 / TRACK",
    title: "Interactive Game Development",
    description:
      "Game engines, physics simulation, AI behaviors, and interactive real-time experiences.",
  },
  {
    index: "04 / TRACK",
    title: "UI/UX & Digital Media",
    description:
      "Human-computer interaction, interface design systems, motion graphics, and digital production.",
  },
];

function Tracks() {
  return (
    <section id="tracks" className="flex flex-col gap-4">
      <div className="flex w-full justify-between max-sm:flex-col gap-2">
        <h2>Tracks</h2>
        <p className="font-light text-sm text-muted-foreground">
          4 Specialization Pathways
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tracks.map((track) => (
          <Card key={track.index} className="justify-between">
            <CardHeader>
              <CardDescription className="font-mono text-[11px] tracking-[0.14em] uppercase">
                {track.index}
              </CardDescription>
            </CardHeader>

            <CardContent className="gap-2">
              <CardTitle className="text-lg font-semibold tracking-tight">
                {track.title}
              </CardTitle>
              <CardDescription className="text-xs leading-relaxed">
                {track.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default Tracks;
