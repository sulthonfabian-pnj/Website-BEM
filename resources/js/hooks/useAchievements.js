import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import api from "../lib/axios";

export const useAchievements = (params = {}) => {
  return useQuery({
    queryKey: ["achievements", params],
    queryFn: async () => {
      const response = await api.get("/achievements", { params });
      return response.data;
    },
    placeholderData: keepPreviousData,
  });
};

export const useAchievement = (id) => {
  return useQuery({
    queryKey: ["achievement", id],
    queryFn: async () => {
      const response = await api.get(`/achievements/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
};

export const useCreateAchievement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newData) => {
      const response = await api.post("/achievements", newData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["achievements"] });
    },
  });
};

export const useUpdateAchievement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updateData }) => {
      const response = await api.put(`/achievements/${id}`, updateData);
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["achievements"] });
      if (variables?.id) {
        queryClient.invalidateQueries({ queryKey: ["achievement", variables.id] });
      }
    },
  });
};

export const useDeleteAchievement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const response = await api.delete(`/achievements/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["achievements"] });
    },
  });
};
