// campus.api.ts
import { useMutation, useQuery, useQueryClient, UseQueryOptions } from '@tanstack/react-query';
import { CampusRequestDTO, CampusResponseDTO } from './campus.types';
import { axiosInstance } from '../../shared/utils/axiosInstance';
import { PageResponseDTO } from '../../shared/utils/page.type';

// ─── API Functions ──────────────────────────────────────────────

const campusApi = {
  createCampus: async (data: CampusRequestDTO): Promise<CampusResponseDTO> => {
    const { data: response } = await axiosInstance.post<CampusResponseDTO>(
      '/campuses',
      data
    );
    return response;
  },

  getCampus: async (id: number): Promise<CampusResponseDTO> => {
    const { data } = await axiosInstance.get<CampusResponseDTO>(
      `/campuses/${id}`
    );
    return data;
  },

  // Fix: Return PageResponseDTO<CampusResponseDTO> directly
  getCampuses: async (
    page: number = 0,
    size: number = 20,
    sortBy: string = 'name',
    sortDir: string = 'asc'
  ): Promise<PageResponseDTO<CampusResponseDTO>> => {
    const { data } = await axiosInstance.get<PageResponseDTO<CampusResponseDTO>>('/campuses', {
      params: {
        page,
        size,
        sortBy,
        sortDir,
      },
    });
    return data;
  },

  updateCampus: async (
    id: number,
    data: CampusRequestDTO
  ): Promise<CampusResponseDTO> => {
    const { data: response } = await axiosInstance.put<CampusResponseDTO>(
      `/campuses/${id}`,
      data
    );
    return response;
  },

  deleteCampus: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/campuses/${id}`);
  },
};

// ─── Query Keys ──────────────────────────────────────────────────

export const campusKeys = {
  all: ['campuses'] as const,
  lists: () => [...campusKeys.all, 'list'] as const,
  list: (params: UseCampusesParams) =>
    [...campusKeys.lists(), params] as const,
  details: () => [...campusKeys.all, 'detail'] as const,
  detail: (id: number) => [...campusKeys.details(), id] as const,
};

// ─── Types ──────────────────────────────────────────────────────

export interface UseCampusesParams {
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: 'asc' | 'desc';
}

// ─── Queries ─────────────────────────────────────────────────────

/**
 * Get all campuses with pagination and sorting
 */
export function useCampuses(
  params: UseCampusesParams = {},
  options?: UseQueryOptions<PageResponseDTO<CampusResponseDTO>>
) {
  const {
    page = 0,
    size = 20,
    sortBy = 'name',
    sortDir = 'asc',
  } = params;

  return useQuery({
    queryKey: campusKeys.list({ page, size, sortBy, sortDir }),
    queryFn: () => campusApi.getCampuses(page, size, sortBy, sortDir),
    ...options,
  });
}

/**
 * Get a single campus by ID
 */
export function useCampus(
  id: number,
  options?: UseQueryOptions<CampusResponseDTO>
) {
  return useQuery({
    queryKey: campusKeys.detail(id),
    queryFn: () => campusApi.getCampus(id),
    enabled: !!id,
    ...options,
  });
}

// ─── Mutations ───────────────────────────────────────────────────

export function useCreateCampus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: campusApi.createCampus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: campusKeys.lists() });
    },
  });
}

export function useUpdateCampus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: CampusRequestDTO }) =>
      campusApi.updateCampus(id, data),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(campusKeys.detail(variables.id), data);
      queryClient.invalidateQueries({ queryKey: campusKeys.lists() });
    },
  });
}

export function useDeleteCampus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: campusApi.deleteCampus,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: campusKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: campusKeys.lists() });
    },
  });
}

export function useCampusOperations() {
  const createMutation = useCreateCampus();
  const updateMutation = useUpdateCampus();
  const deleteMutation = useDeleteCampus();

  return {
    createCampus: createMutation.mutateAsync,
    updateCampus: updateMutation.mutateAsync,
    deleteCampus: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isPending: createMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
    error: createMutation.error || updateMutation.error || deleteMutation.error,
  };
}