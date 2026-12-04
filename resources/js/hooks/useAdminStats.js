import { useQuery } from "@tanstack/react-query";
import api from "../lib/axios";

export const useAdminStats = () => {
  return useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const response = await api.get("/admin/stats");
      return response.data?.data;
    },
    staleTime: 30 * 1000,
    refetchOnWindowFocus: true,
  });
};