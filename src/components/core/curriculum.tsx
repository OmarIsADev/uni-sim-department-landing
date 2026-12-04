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

function Curriculum() {
  const { filtered, length, filter, query, setFilter, setQuery } = useTable();

  return (
    <section id="curriculum" className="flex flex-col gap-4">
      <div className="flex w-full justify-between max-sm:flex-col gap-2">
        <h2>Curriculum</h2>
        <p className="font-light text-sm">
          Showing <span className="font-semibold">{filtered.length}</span> of{" "}
          {length} Courses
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
            {filtered.map((course) => (
              <TableRow key={course.code}>
                <TableCell>{course.code}</TableCell>
                <TableCell>{course.title}</TableCell>
                <TableCell className="text-primary">{course.type}</TableCell>
                <TableCell className="text-right">{course.credits}</TableCell>
                <TableCell>{course.prerequisite}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}

export default Curriculum;
