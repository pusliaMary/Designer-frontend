import { useGetContactsQuery, useCreateContactMutation, useUpdateContactMutation } from './api/api';
import { contactsZodSchema } from './lib/contactZodSchema'


export { 
    useGetContactsQuery, 
    useCreateContactMutation,
    useUpdateContactMutation,
    contactsZodSchema,
};
