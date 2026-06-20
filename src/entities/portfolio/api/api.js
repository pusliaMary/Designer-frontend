import { api } from "@/shared/api/api";
import { endpoints } from "@/shared/api/endpoints";
import { createApiConfig } from "@/shared/api/helper";
import { buildQueryParams } from "@/shared/api/buildQueryParams";

const url = endpoints.path.portfolio;

const normalizePortfolioList = (response) => {
  if (!response) {
    return {
      items: [],
      totalCount: 0,
    };
  }

  if (Array.isArray(response?.items)) {
    return {
      items: response.items,
      totalCount:
        typeof response?.totalCount === "number"
          ? response.totalCount
          : response.items.length,
    };
  }

  if (Array.isArray(response?.data)) {
    return {
      items: response.data,
      totalCount:
        typeof response?.totalCount === "number"
          ? response.totalCount
          : response.data.length,
    };
  }

  if (Array.isArray(response?.results)) {
    return {
      items: response.results,
      totalCount:
        typeof response?.totalCount === "number"
          ? response.totalCount
          : response.results.length,
    };
  }

  if (Array.isArray(response)) {
    return {
      items: response,
      totalCount: response.length,
    };
  }

  return {
    items: [],
    totalCount: 0,
  };
};

const normalizePortfolioItem = (response) => {
  if (!response) {
    return null;
  }

  if (response?.data && !Array.isArray(response.data)) {
    return response.data;
  }

  if (response?.item && !Array.isArray(response.item)) {
    return response.item;
  }

  return response;
};

export const portfolioApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getPortfolio: builder.query({
      query: (params = {}) => {
        const queryString = buildQueryParams(params);

        return createApiConfig(
          "GET",
          queryString ? `${url}?${queryString}` : url
        );
      },
      transformResponse: normalizePortfolioList,
      providesTags: ["Portfolio"],
    }),

    getPortfolioById: builder.query({
      query: (id) => createApiConfig("GET", `${url}/${id}`),
      transformResponse: normalizePortfolioItem,
      providesTags: ["Portfolio"],
    }),

    createPortfolio: builder.mutation({
      query: (body) => createApiConfig("POST", url, body),
      invalidatesTags: ["Portfolio"],
    }),

    updatePortfolio: builder.mutation({
      query: ({ id, body }) =>
        createApiConfig("PUT", `${url}/${id}`, body),
      invalidatesTags: ["Portfolio"],
    }),

    deletePortfolio: builder.mutation({
      query: (id) => createApiConfig("DELETE", `${url}/${id}`),
      invalidatesTags: ["Portfolio"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetPortfolioQuery,
  useGetPortfolioByIdQuery,
  useCreatePortfolioMutation,
  useUpdatePortfolioMutation,
  useDeletePortfolioMutation,
} = portfolioApi;