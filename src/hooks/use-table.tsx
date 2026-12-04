import { useMemo, useState } from "react";
import { type Course, SIM_COURSES } from "../data/courses";

export default function useTable() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | "Core" | "Elective">("All");

  const filtered: Course[] = useMemo(() => {
    return SIM_COURSES.filter((course) => {
      const matchedType = filter === "All" || course.type === filter;

      const matchedQuery =
        course.title.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query) ||
        course.prerequisite.toLowerCase().includes(query)
      return matchedType && matchedQuery;
    });
  }, [query, filter]);

  return { query, setQuery, filter, setFilter, filtered, length: SIM_COURSES.length };
}
