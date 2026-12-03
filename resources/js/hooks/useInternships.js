import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import api from "../lib/axios";

export const useInternships = (search = "", status = "", page = 1, workSystem = "") => {
  return useQuery({
    queryKey: ["internships", search, status, page, workSystem],
    queryFn: async () => {
      const response = await api.get("/internships", {
        params: {
          search,
          status,
          page,
          ...(workSystem && { work_system: workSystem }),
        },
      });
      return response.data;
    },
    placeholderData: keepPreviousData,
  });
};

export const useCreateInternship = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newData) => {
      const response = await api.post("/internships", newData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["internships"] });
    },
  });
};

export const useUpdateInternship = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updateData }) => {
      const response = await api.put(`/internships/${id}`, updateData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["internships"] });
    },
  });
};

export const useDeleteInternship = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const response = await api.delete(`/internships/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["internships"] });
    },
  });
};
