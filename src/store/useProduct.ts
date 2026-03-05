import { useQuery } from "@tanstack/react-query";
import { fetcher } from "@/lib/api";
import { Product } from "@/types/plan";

export function useProduct(slug: string) {
  return useQuery<Product>({
    queryKey: ["product", slug],
    queryFn: async () => {
      const data = await fetcher(`/api/products/${slug}`);
      console.log("product", data);
      return data;
    },
    enabled: Boolean(slug),
  });
}
