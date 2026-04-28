import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from './api';

interface CrudOptions {
    endpoint: string;
    queryKey: string | string[];
}

export function createCrudService<T extends { id: number }>(options: CrudOptions) {
    const { endpoint, queryKey } = options;
    const baseQueryKey = Array.isArray(queryKey) ? queryKey : [queryKey];

    return {
        // Get all with pagination and filters
        useGetAll: (page = 1, filters?: Record<string, any>) => {
            return useQuery({
                queryKey: [...baseQueryKey, page, filters],
                queryFn: async () => {
                    const response = await api.get(`${endpoint}`, {
                        params: { page, ...filters },
                    });
                    return response.data.data;  // { items: T[], totalCount: number }
                },
            });
        },

        // Get by ID
        useGetById: (id: number | null) => {
            return useQuery({
                queryKey: [...baseQueryKey, id],
                queryFn: async () => {
                    if (!id) return null;
                    const response = await api.get(`${endpoint}/${id}`);
                    return response.data.data as T;
                },
                enabled: !!id,
            });
        },

        // Create
        useCreate: () => {
            const queryClient = useQueryClient();
            return useMutation({
                mutationFn: async (data: Omit<T, 'id'>) => {
                    const response = await api.post(endpoint, data);
                    return response.data.data as T;
                },
                onSuccess: () => {
                    queryClient.invalidateQueries({ queryKey: baseQueryKey });
                },
            });
        },

        // Update
        useUpdate: () => {
            const queryClient = useQueryClient();
            return useMutation({
                mutationFn: async ({ id, data }: { id: number; data: Partial<T> }) => {
                    const response = await api.put(`${endpoint}/${id}`, data);
                    return response.data.data as T;
                },
                onSuccess: (_, variables) => {
                    queryClient.invalidateQueries({ queryKey: [...baseQueryKey, variables.id] });
                    queryClient.invalidateQueries({ queryKey: baseQueryKey });
                },
            });
        },

        // Delete
        useDelete: () => {
            const queryClient = useQueryClient();
            return useMutation({
                mutationFn: async (id: number) => {
                    await api.delete(`${endpoint}/${id}`);
                    return id;
                },
                onSuccess: () => {
                    queryClient.invalidateQueries({ queryKey: baseQueryKey });
                },
            });
        },
    };
}
