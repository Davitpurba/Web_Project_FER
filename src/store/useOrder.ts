import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetcher } from "@/lib/api";
import { Order } from "./useCart";

export function useOrders() {
  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      const data = localStorage.getItem("orders");
      return data ? JSON.parse(data) : [];
    },
  });
}

export function useDeleteOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["delete-order"],
    mutationFn: async (orderId: string) => {
      const orders = JSON.parse(localStorage.getItem("orders") || "[]");

      const filtered = orders.filter((o: Order) => o.id !== orderId);

      localStorage.setItem("orders", JSON.stringify(filtered));

      return filtered;
    },

    onSuccess: (data) => {
      queryClient.setQueryData(["orders"], data);
    },
  });
}

export function useCreateOrder() {
  return useMutation({
    mutationKey: ["create-order"],
    mutationFn: (payload: any) =>
      fetcher("/api/orders", {
        method: "POST",
        body: payload,
      }),
  });
}
