import { useMemo, useState } from "react";
import { type Course, SIM_COURSES } from "../data/courses";

export default function useTable(pageSize = 10) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | "Core" | "Elective">("All");
  const [page, setPage] = useState(1);

  const filtered: Course[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SIM_COURSES.filter((course) => {
      const matchedType = filter === "All" || course.type === filter;
      const matchedQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.code.toLowerCase().includes(q) ||
        course.prerequisite.toLowerCase().includes(q);
      return matchedType && matchedQuery;
    });
  }, [query, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginated: Course[] = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, currentPage, pageSize]);

  const handleSetQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handleSetFilter = (value: "All" | "Core" | "Elective") => {
    setFilter(value);
    setPage(1);
  };

  return {
    query,
    setQuery: handleSetQuery,
    filter,
    setFilter: handleSetFilter,
    filtered,
    paginated,
    page: currentPage,
    setPage,
    totalPages,
    pageSize,
    length: SIM_COURSES.length,
  };
}
