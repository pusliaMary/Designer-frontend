import { api } from "@/shared/api/api";
import { createApiConfig } from "@/shared/api/helper";
import { endpoints } from "@/shared/api/endpoints";


export const contactApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getContacts: builder.query({
      query: () => createApiConfig("GET", endpoints.path.contacts),      
      providesTags: ["Contact"],
    }),

    createContact: builder.mutation({
      query: (body) => createApiConfig("POST", endpoints.path.contacts, body),
      invalidatesTags: ["Contact"],
   }),

   updateContact: builder.mutation({
      query: (body) =>  createApiConfig("PUT", endpoints.path.contacts, body),
      invalidatesTags: ["Contact"], 
    }),
   }),

  overrideExisting: false, 
});

export const { useGetContactsQuery, useCreateContactMutation, useUpdateContactMutation } = contactApi;

