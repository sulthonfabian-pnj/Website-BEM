import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import api from "../lib/axios";

export const useCompetitions = (search = "", status = "", page = 1, category = "", scale = "") => {
  return useQuery({
    queryKey: ["competitions", search, status, page, category, scale],
    queryFn: async () => {
      const response = await api.get("/competitions", {
        params: {
          search,
          status,
          page,
          ...(category && { category }),
          ...(scale && { scale }),
        },
      });
      return response.data;
    },
    placeholderData: keepPreviousData,
  });
};

export const useCreateCompetition = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newData) => {
      const response = await api.post("/competitions", newData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["competitions"] });
    },
  });
};

export const useUpdateCompetition = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updateData }) => {
      const response = await api.put(`/competitions/${id}`, updateData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["competitions"] });
    },
  });
};

export const useDeleteCompetition = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const response = await api.delete(`/competitions/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["competitions"] });
    },
  });
};
