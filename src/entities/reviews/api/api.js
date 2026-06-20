import { api } from "@/shared/api/api";
import { createApiConfig } from "@/shared/api/helper";
import { endpoints } from "@/shared/api/endpoints";

const REVIEW_TAG = "Review";
const url = endpoints.path.reviews;

export const reviewApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getReviews: builder.query({
      query: (params = {}) => {
        const searchParams = new URLSearchParams(params);
        return createApiConfig("GET", `${url}?${searchParams.toString()}`);
      },
      providesTags: [REVIEW_TAG],
    }),

    createReview: builder.mutation({
      query: (body) => createApiConfig("POST", url, body),
      invalidatesTags: [REVIEW_TAG],
    }),

    updateReview: builder.mutation({
      query: ({ id, reviewToUpdate }) =>
        createApiConfig("PUT", `${url}/${id}`, reviewToUpdate),
      invalidatesTags: [REVIEW_TAG],
    }),

    deleteReview: builder.mutation({
      query: (id) => createApiConfig("DELETE", `${url}/${id}`),
      invalidatesTags: [REVIEW_TAG],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetReviewsQuery,
  useCreateReviewMutation,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;
