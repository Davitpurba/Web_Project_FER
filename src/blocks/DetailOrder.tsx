"use client";

import {
  Container,
  Title,
  Card,
  Stack,
  Text,
  Group,
  Badge,
  Box,
  Grid,
  Paper,
  ThemeIcon,
} from "@mantine/core";

import {
  IconUser,
  IconMapPin,
  IconPhone,
  IconCreditCard,
} from "@tabler/icons-react";

import ReactCountryFlag from "react-country-flag";
import { useOrders } from "@/store/useOrder";
import OrderDetailSkeleton from "@/components/skeleton/OrderDetailSkeleton";
import dayjs from "dayjs";

export default function OrderDetailPage({ orderId }: { orderId: string }) {
  const { data: orders = [], isLoading } = useOrders();

  if (isLoading) {
    return <OrderDetailSkeleton />;
  }

  const order: any = orders.find((o: any) => o.id === orderId);

  if (!order) {
    return (
      <Container py="xl">
        <Title order={2}>Order not found</Title>
      </Container>
    );
  }

  return (
    <Container size="lg" py="xl">
      <Stack gap="lg">
        <Card shadow="sm" radius="md" withBorder>
          <Group justify="space-between">
            <Box>
              <Text fw={700} size="lg">
                {order.invoice}
              </Text>
              <Text size="sm" c="dimmed">
                {new Date(order.createdAt).toLocaleString()}
              </Text>
            </Box>

            <Badge
              size="lg"
              color={order.status === "PENDING" ? "yellow" : "green"}
              variant="light"
            >
              {order.status}
            </Badge>
          </Group>
        </Card>

        <Card shadow="sm" radius="md" withBorder>
          <Stack>
            <Group>
              <ThemeIcon variant="light" size="lg">
                <IconUser size={18} />
              </ThemeIcon>
              <Title order={4}>Customer Information</Title>
            </Group>

            <Grid>
              <Grid.Col span={6}>
                <Text size="xs" c="dimmed">
                  Full Name
                </Text>
                <Text fw={500}>{order.customer.fullName}</Text>
              </Grid.Col>

              <Grid.Col span={6}>
                <Group gap={6}>
                  <IconPhone size={14} />
                  <Text>{order.customer.phone}</Text>
                </Group>
              </Grid.Col>

              <Grid.Col span={6}>
                <Text size="xs" c="dimmed">
                  Country
                </Text>
                <Text>{order.customer.country}</Text>
              </Grid.Col>

              <Grid.Col span={6}>
                <Text size="xs" c="dimmed">
                  City
                </Text>
                <Text>{order.customer.city}</Text>
              </Grid.Col>

              <Grid.Col span={12}>
                <Group gap={6}>
                  <IconMapPin size={14} />
                  <Text>{order.customer.address}</Text>
                </Group>
              </Grid.Col>
            </Grid>
          </Stack>
        </Card>

        <Card shadow="sm" radius="md" withBorder>
          <Group>
            <ThemeIcon variant="light" size="lg">
              <IconCreditCard size={18} />
            </ThemeIcon>

            <Box>
              <Text size="xs" c="dimmed">
                Payment Method
              </Text>
              <Text fw={500}>{order.paymentMethod.toUpperCase()}</Text>
            </Box>
          </Group>
        </Card>

        <Card shadow="sm" radius="md" withBorder>
          <Stack>
            <Title order={4}>Order Items</Title>

            {order.items.map((item: any) => (
              <Paper key={item.productId} withBorder p="md" radius="md">
                <Group justify="space-between">
                  <Group gap="sm">
                    <ReactCountryFlag
                      countryCode={item.countryCode}
                      svg
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                      }}
                    />

                    <Box>
                      <Text fw={600}>{item.productName}</Text>

                      <Text size="xs" c="dimmed">
                        Qty: {item.quantity}
                      </Text>
                      <Text size="xs" c="dimmed">
                        Travel:{" "}
                        {item.travelRange
                          ? `${dayjs(item.travelRange.start).format("DD MMM YYYY")} - 
       ${dayjs(item.travelRange.end).format("DD MMM YYYY")}`
                          : "-"}
                      </Text>
                      <Text size="xs" c="dimmed">
                        Activation:{" "}
                        {new Date(item.activationDate).toLocaleDateString()}
                      </Text>
                    </Box>
                  </Group>

                  <Text fw={700}>${item.totalPrice.toFixed(2)}</Text>
                </Group>
              </Paper>
            ))}
          </Stack>
        </Card>

        <Paper
          p="lg"
          radius="md"
          withBorder
          style={{
            background: "#f8f9fa",
          }}
        >
          <Group justify="space-between">
            <Text fw={600} size="lg">
              Total Payment
            </Text>

            <Text fw={800} size="xl">
              ${order.totalAmount.toFixed(2)}
            </Text>
          </Group>
        </Paper>
      </Stack>
    </Container>
  );
}
