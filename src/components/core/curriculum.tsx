import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import useTable from "../../hooks/use-table";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

function Curriculum() {
  const {
    paginated,
    length,
    filter,
    query,
    page,
    totalPages,
    setFilter,
    setQuery,
    setPage,
  } = useTable(10);

  return (
    <section id="curriculum" className="flex flex-col gap-4">
      <div className="flex w-full justify-between max-sm:flex-col gap-2">
        <h2>Curriculum</h2>
        <p className="font-light text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {paginated.length}
          </span>{" "}
          of <span className="font-semibold text-foreground">{length}</span>{" "}
          Courses
        </p>
      </div>
      <div className="flex w-full justify-between max-sm:flex-col gap-2">
        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as typeof filter)}
        >
          <TabsList>
            <TabsTrigger value="All">All</TabsTrigger>
            <TabsTrigger value="Core">Core</TabsTrigger>
            <TabsTrigger value="Elective">Elective</TabsTrigger>
          </TabsList>
        </Tabs>
        <Input
          className="max-w-sm max-sm:max-w-full"
          placeholder="Search Title, Code or Prerequisites"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-32">Code</TableHead>
              <TableHead className="w-[100%-8rem-5rem-1rem-8rem]">
                Course Title
              </TableHead>
              <TableHead className="w-20">Type</TableHead>
              <TableHead className="w-4 text-right">Credits</TableHead>
              <TableHead className="w-32">Prerequisites</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginated.length > 0 ? (
              paginated.map((course) => (
                <TableRow key={course.code}>
                  <TableCell>{course.code}</TableCell>
                  <TableCell>{course.title}</TableCell>
                  <TableCell className="text-primary">{course.type}</TableCell>
                  <TableCell className="text-right">{course.credits}</TableCell>
                  <TableCell>{course.prerequisite}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-24 text-center text-muted-foreground"
                >
                  No courses match your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between max-sm:flex-col gap-3">
        <p className="text-xs text-muted-foreground">
          Page <span className="font-medium text-foreground">{page}</span> of{" "}
          <span className="font-medium text-foreground">{totalPages}</span>
        </p>

        <div className="flex items-center gap-1.5">
          <Button
            size="sm"
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="size-4" />
            Prev
          </Button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Button
              key={p}
              size="sm"
              variant={p === page ? "default" : "outline"}
              onClick={() => setPage(p)}
            >
              {p}
            </Button>
          ))}

          <Button
            size="sm"
            variant="outline"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Curriculum;
