import { api } from "@/shared/api/api";
import { endpoints } from "@/shared/api/endpoints";
import { createApiConfig } from "@/shared/api/helper";

const SERVICE_TAG = "Service";

const url = endpoints.path.services;

export const servicesApi = api.injectEndpoints({
  endpoints: (build) => ({

    // GET ALL
    getServices: build.query({
      query: (params = {}) => {
        const searchParams = new URLSearchParams(params);
        return createApiConfig("GET", `${url}?${searchParams}`);
      },  
      providesTags: [SERVICE_TAG],
    }),


    // GET BY ID
    getServiceById: build.query({
      query: (id) => createApiConfig("GET", `${url}/${id}`), 
      providesTags: [SERVICE_TAG], 
    }),


    // CREATE 
    createService: build.mutation({ 
      query: (newService) => createApiConfig("POST", `${url}`, newService),
      invalidatesTags: [SERVICE_TAG], 
    }),


    // UPDATE
    updateService: build.mutation({
      query: ({ id, serviceToUpdate }) => createApiConfig("PUT", `${url}/${id}`, serviceToUpdate),
      invalidatesTags: [SERVICE_TAG],
    }),

    
    // DELETE 
    deleteService: build.mutation({
      query: (id) => createApiConfig("DELETE", `${url}/${id}`),
      invalidatesTags: [SERVICE_TAG],
    }),

    // UPDATE FAVORITE
    updateFavorite: build.mutation({
      query: (params) =>
      createApiConfig("PUT", `${url}/favorite`, params),
      invalidatesTags: [SERVICE_TAG],
     }),
}),
  overrideExisting: false,

});

export const { 
  useGetServicesQuery,
  useGetServiceByIdQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useUpdateFavoriteMutation
} = servicesApi;