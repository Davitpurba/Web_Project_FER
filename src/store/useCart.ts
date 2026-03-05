"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  countryCode: string;
  activationDate: string;
  travelRange?: {
    start: string;
    end: string;
    totalDays: number;
  };
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  totalAmount: number;
  currency: string;
  paymentStatus: "PENDING" | "PAID";
  orderStatus: "DRAFT" | "COMPLETED";
  createdAt: string;
}

const ORDER_KEY = ["order"];
const STORAGE_KEY = "esim_order";

function generateOrderNumber() {
  const date = new Date();
  const formatted = date.toISOString().slice(0, 10).replace(/-/g, "");
  return `INV-${formatted}-${Math.floor(Math.random() * 1000)}`;
}

function calculateTotals(items: OrderItem[]) {
  const subtotal = items.reduce((acc, item) => acc + item.totalPrice, 0);
  const tax = 0;
  const totalAmount = subtotal + tax;

  return { subtotal, tax, totalAmount };
}

function createEmptyOrder(): Order {
  return {
    id: crypto.randomUUID(),
    orderNumber: generateOrderNumber(),
    customerId: "cust_001",
    items: [],
    subtotal: 0,
    tax: 0,
    totalAmount: 0,
    currency: "USD",
    paymentStatus: "PENDING",
    orderStatus: "DRAFT",
    createdAt: new Date().toISOString(),
  };
}

function saveToStorage(order: Order) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  }
}

function getFromStorage(): Order {
  if (typeof window === "undefined") return createEmptyOrder();

  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : createEmptyOrder();
}

export function useOrder() {
  return useQuery<Order>({
    queryKey: ORDER_KEY,
    queryFn: async () => getFromStorage(),
    initialData: getFromStorage(),
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (item: OrderItem) => item,

    onSuccess: (newItem) => {
      queryClient.setQueryData<Order>(ORDER_KEY, (old) => {
        const order = old ?? createEmptyOrder();

        const existing = order.items.find(
          (i) => i.productId === newItem.productId,
        );

        let updatedItems: OrderItem[];

        if (existing) {
          updatedItems = order.items.map((i) =>
            i.productId === newItem.productId
              ? {
                  ...i,
                  quantity: i.quantity + newItem.quantity,
                  totalPrice: (i.quantity + newItem.quantity) * i.unitPrice,
                }
              : i,
          );
        } else {
          updatedItems = [...order.items, newItem];
        }

        const totals = calculateTotals(updatedItems);

        const updatedOrder = {
          ...order,
          items: updatedItems,
          ...totals,
        };

        saveToStorage(updatedOrder);
        return updatedOrder;
      });
    },
  });
}

export function useRemoveFromCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId: string) => productId,

    onSuccess: (productId) => {
      queryClient.setQueryData<Order>(ORDER_KEY, (old) => {
        if (!old) return old;

        const updatedItems = old.items.filter(
          (item) => item.productId !== productId,
        );

        const totals = calculateTotals(updatedItems);

        const updatedOrder = {
          ...old,
          items: updatedItems,
          ...totals,
        };

        saveToStorage(updatedOrder);
        return updatedOrder;
      });
    },
  });
}

export function useUpdateQuantity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      productId,
      quantity,
    }: {
      productId: string;
      quantity: number;
    }) => ({ productId, quantity }),

    onSuccess: ({ productId, quantity }) => {
      queryClient.setQueryData<Order>(ORDER_KEY, (old) => {
        if (!old) return old;

        if (quantity <= 0) {
          const filteredItems = old.items.filter(
            (item) => item.productId !== productId,
          );

          const totals = calculateTotals(filteredItems);

          const updatedOrder = {
            ...old,
            items: filteredItems,
            ...totals,
          };

          saveToStorage(updatedOrder);
          return updatedOrder;
        }

        const updatedItems = old.items.map((item) =>
          item.productId === productId
            ? {
                ...item,
                quantity,
                totalPrice: quantity * item.unitPrice,
              }
            : item,
        );

        const totals = calculateTotals(updatedItems);

        const updatedOrder = {
          ...old,
          items: updatedItems,
          ...totals,
        };

        saveToStorage(updatedOrder);
        return updatedOrder;
      });
    },
  });
}

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => true,

    onSuccess: () => {
      const empty = createEmptyOrder();
      saveToStorage(empty);
      queryClient.setQueryData(ORDER_KEY, empty);
    },
  });
}
