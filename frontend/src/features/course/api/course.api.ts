import axiosClient from "../../../lib/axios";

import type { ApiResponse, PageResponse } from "../../../types/api.types";

import type { Course } from "../types/course.types";

export const courseApi = {
  getAll: async (page = 0, size = 12) => {
    const response = await axiosClient.get<ApiResponse<PageResponse<Course>>>(
      "/courses",
      {
        params: { page, size },
      },
    );

    return response.data.data;
  },

  getBySlug: async (slug: string) => {
    const response = await axiosClient.get<ApiResponse<Course>>(
      `/courses/${slug}`,
    );

    return response.data.data;
  },
};
