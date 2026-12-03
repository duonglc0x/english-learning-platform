import { useQuery } from "@tanstack/react-query";
import { courseApi } from "../api/course.api";

export function useCourses(page = 0, size = 12) {
  return useQuery({
    queryKey: ["courses", page, size],
    queryFn: () => courseApi.getAll(page, size),
  });
}
