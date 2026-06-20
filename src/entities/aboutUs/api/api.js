import { api } from "@/shared/api/api";
import { createApiConfig } from "@/shared/api/helper";
import { endpoints } from "@/shared/api/endpoints";

const url = endpoints.path.about;

export const aboutUsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAboutUs: build.query({
      query: (params) => {
        const searchParams = new URLSearchParams(params);
        return createApiConfig("GET", `${url}?${searchParams}`);
      },
      providesTags: ["About"],
    }),

    createAboutUs: build.mutation({
      query: (body) => createApiConfig("POST", `${url}`, body),
      invalidatesTags: ["About"],
    }),

    updateAboutUs: build.mutation({
      query: (body) => createApiConfig("PUT", `${url}`, body),
      invalidatesTags: ["About"],
    }),

    deleteAboutUs: build.mutation({
      query: () => createApiConfig("DELETE", `${url}`),
      invalidatesTags: ["About"],
    }),
  }),
});

export const {
  useGetAboutUsQuery,
  useCreateAboutUsMutation,
  useUpdateAboutUsMutation,
  useDeleteAboutUsMutation,
} = aboutUsApi;