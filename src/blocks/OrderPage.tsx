"use client";

import {
  Container,
  Title,
  Card,
  Stack,
  Text,
  Group,
  Badge,
  Divider,
  Box,
  Button,
  Modal,
} from "@mantine/core";

import { useState } from "react";
import ReactCountryFlag from "react-country-flag";
import { useOrders, useDeleteOrder } from "@/store/useOrder";
import Link from "next/link";
import OrdersSkeleton from "@/components/skeleton/OrderSkeleton";

export default function OrdersPage() {
  const { data: orders = [], isLoading } = useOrders();
  const { mutate: deleteOrder } = useDeleteOrder();

  const [opened, setOpened] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const handleCancelClick = (order: any) => {
    setSelectedOrder(order);
    setOpened(true);
  };

  const confirmCancel = () => {
    if (!selectedOrder) return;

    deleteOrder(selectedOrder.id);

    setOpened(false);
    setSelectedOrder(null);
  };

  if (isLoading) {
    return <OrdersSkeleton />;
  }

  if (orders.length === 0) {
    return (
      <Container py="xl">
        <Title order={2}>My Orders</Title>
        <Text mt="md">No orders found</Text>
      </Container>
    );
  }

  return (
    <Container size="lg" py="xl">
      <Title order={2} mb="lg">
        My Orders
      </Title>

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Cancel Order"
        centered
      >
        <Text mb="lg">Are you sure you want to cancel this order?</Text>

        <Group justify="flex-end">
          <Button variant="default" onClick={() => setOpened(false)}>
            No
          </Button>

          <Button color="red" onClick={confirmCancel}>
            Yes, Cancel Order
          </Button>
        </Group>
      </Modal>

      <Stack>
        {orders.map((order: any) => (
          <Card key={order.id} shadow="sm" withBorder>
            <Stack>
              <Group justify="space-between">
                <Box>
                  <Text fw={600}>{order.invoice}</Text>
                  <Text size="xs" c="dimmed">
                    {new Date(order.createdAt).toLocaleString()}
                  </Text>
                </Box>

                <Badge color={order.status === "PENDING" ? "yellow" : "green"}>
                  {order.status}
                </Badge>
              </Group>

              <Divider />

              {order.items.map((item: any) => (
                <Box key={item.productId}>
                  <Group justify="space-between">
                    <Group gap={10}>
                      <ReactCountryFlag
                        countryCode={item.countryCode}
                        svg
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: "50%",
                        }}
                      />

                      <div>
                        <Text fw={500}>{item.productName}</Text>
                        <Text size="xs" c="dimmed">
                          Qty: {item.quantity}
                        </Text>
                      </div>
                    </Group>

                    <Text fw={500}>${item.totalPrice.toFixed(2)}</Text>
                  </Group>

                  <Divider my="sm" />
                </Box>
              ))}

              <Group justify="space-between" align="center">
                <div>
                  <Text fw={600}>Total</Text>
                  <Text fw={700}>${order.totalAmount.toFixed(2)}</Text>
                </div>

                <Group>
                  <Button
                    component={Link}
                    href={`/orders/${order.id}`}
                    variant="light"
                  >
                    View Details
                  </Button>

                  {order.status === "PENDING" && (
                    <Button
                      color="red"
                      variant="light"
                      onClick={() => handleCancelClick(order)}
                    >
                      Cancel Order
                    </Button>
                  )}
                </Group>
              </Group>
            </Stack>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}
